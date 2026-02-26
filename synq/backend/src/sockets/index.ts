import type { Server as HttpServer } from 'http';
import { Server } from 'socket.io';
import { Message } from '../models/Message';
import { verifyJwt, type JwtUserPayload } from '../utils/jwt';

type ClientToServerEvents = {
  join_room: (payload: { roomId: string }) => void;
  leave_room: (payload: { roomId: string }) => void;
  send_message: (payload: { roomId: string; text: string }) => void;
  typing_start: (payload: { roomId: string }) => void;
  typing_stop: (payload: { roomId: string }) => void;
};

type ServerToClientEvents = {
  receive_message: (payload: {
    id: string;
    roomId: string;
    text: string;
    sender: { id: string; name: string };
    createdAt: string;
  }) => void;
  presence_update: (payload: { userId: string; status: 'online' | 'offline' }) => void;
  typing_start: (payload: { roomId: string; userId: string; name: string }) => void;
  typing_stop: (payload: { roomId: string; userId: string; name: string }) => void;
  error_event: (payload: { message: string }) => void;
};

type SocketData = {
  user: JwtUserPayload;
  roomsJoined: Set<string>;
};

const onlineConnections = new Map<string, number>();
const roomPresence = new Map<string, Map<string, number>>();

function normalizeRoomId(roomId: string): string | null {
  const normalized = roomId.trim();
  if (!normalized || normalized.length > 100) {
    return null;
  }
  return normalized;
}

function incrementPresence(userId: string): boolean {
  const current = onlineConnections.get(userId) ?? 0;
  onlineConnections.set(userId, current + 1);
  return current === 0;
}

function decrementPresence(userId: string): boolean {
  const current = onlineConnections.get(userId) ?? 0;
  if (current <= 1) {
    onlineConnections.delete(userId);
    return true;
  }
  onlineConnections.set(userId, current - 1);
  return false;
}

function incrementRoomPresence(roomId: string, userId: string): boolean {
  const roomMap = roomPresence.get(roomId) ?? new Map<string, number>();
  const current = roomMap.get(userId) ?? 0;
  roomMap.set(userId, current + 1);
  roomPresence.set(roomId, roomMap);
  return current === 0;
}

function decrementRoomPresence(roomId: string, userId: string): boolean {
  const roomMap = roomPresence.get(roomId);
  if (!roomMap) {
    return false;
  }

  const current = roomMap.get(userId) ?? 0;
  if (current <= 1) {
    roomMap.delete(userId);
    if (roomMap.size === 0) {
      roomPresence.delete(roomId);
    }
    return true;
  }

  roomMap.set(userId, current - 1);
  return false;
}

export function registerSocketServer(httpServer: HttpServer) {
  const io = new Server<ClientToServerEvents, ServerToClientEvents, object, SocketData>(
    httpServer,
    {
      cors: {
        origin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173',
        credentials: true,
      },
    },
  );

  io.use((socket, next) => {
    try {
      const authToken =
        typeof socket.handshake.auth.token === 'string'
          ? socket.handshake.auth.token
          : undefined;

      const bearerHeader = socket.handshake.headers.authorization;
      const headerToken =
        typeof bearerHeader === 'string' && bearerHeader.startsWith('Bearer ')
          ? bearerHeader.slice('Bearer '.length)
          : undefined;

      const token = authToken ?? headerToken;

      if (!token) {
        return next(new Error('Unauthorized: token missing'));
      }

      socket.data.user = verifyJwt(token);
      socket.data.roomsJoined = new Set<string>();
      return next();
    } catch {
      return next(new Error('Unauthorized: invalid token'));
    }
  });

  io.on('connection', (socket) => {
    const { user } = socket.data;
    incrementPresence(user.userId);

    socket.on('join_room', ({ roomId }) => {
      const normalizedRoomId = normalizeRoomId(roomId);

      if (!normalizedRoomId) {
        socket.emit('error_event', { message: 'Invalid roomId' });
        return;
      }

      if (socket.data.roomsJoined.has(normalizedRoomId)) {
        return;
      }

      socket.join(normalizedRoomId);
      socket.data.roomsJoined.add(normalizedRoomId);
      const becameVisibleInRoom = incrementRoomPresence(normalizedRoomId, user.userId);

      if (becameVisibleInRoom) {
        io.to(normalizedRoomId).emit('presence_update', {
          userId: user.userId,
          status: 'online',
        });
      }
    });

    socket.on('leave_room', ({ roomId }) => {
      const normalizedRoomId = normalizeRoomId(roomId);

      if (!normalizedRoomId) {
        socket.emit('error_event', { message: 'Invalid roomId' });
        return;
      }

      if (!socket.data.roomsJoined.has(normalizedRoomId)) {
        return;
      }

      socket.leave(normalizedRoomId);
      socket.data.roomsJoined.delete(normalizedRoomId);
      const becameHiddenInRoom = decrementRoomPresence(normalizedRoomId, user.userId);

      if (becameHiddenInRoom) {
        socket.to(normalizedRoomId).emit('presence_update', {
          userId: user.userId,
          status: 'offline',
        });
      }
    });

    socket.on('send_message', async ({ roomId, text }) => {
      const normalizedRoomId = normalizeRoomId(roomId);
      const normalizedText = text.trim();

      if (!normalizedRoomId) {
        socket.emit('error_event', { message: 'Invalid roomId' });
        return;
      }

      if (!normalizedText || normalizedText.length > 2000) {
        socket.emit('error_event', { message: 'Message text must be 1-2000 characters' });
        return;
      }

      if (!socket.data.roomsJoined.has(normalizedRoomId)) {
        socket.emit('error_event', { message: 'Join the room before sending messages' });
        return;
      }

      try {
        const savedMessage = await Message.create({
          roomId: normalizedRoomId,
          senderId: user.userId,
          text: normalizedText,
        });

        io.to(normalizedRoomId).emit('receive_message', {
          id: savedMessage._id.toString(),
          roomId: savedMessage.roomId,
          text: savedMessage.text,
          sender: {
            id: user.userId,
            name: user.name,
          },
          createdAt: savedMessage.createdAt.toISOString(),
        });
      } catch (error) {
        console.error('send_message error', error);
        socket.emit('error_event', { message: 'Failed to persist message' });
      }
    });

    socket.on('typing_start', ({ roomId }) => {
      const normalizedRoomId = normalizeRoomId(roomId);
      if (!normalizedRoomId) return;

      socket.to(normalizedRoomId).emit('typing_start', {
        roomId: normalizedRoomId,
        userId: user.userId,
        name: user.name,
      });
    });

    socket.on('typing_stop', ({ roomId }) => {
      const normalizedRoomId = normalizeRoomId(roomId);
      if (!normalizedRoomId) return;

      socket.to(normalizedRoomId).emit('typing_stop', {
        roomId: normalizedRoomId,
        userId: user.userId,
        name: user.name,
      });
    });

    socket.on('disconnect', () => {
      const becameOffline = decrementPresence(user.userId);

      if (!becameOffline) {
        return;
      }

      for (const roomId of socket.data.roomsJoined) {
        const becameHiddenInRoom = decrementRoomPresence(roomId, user.userId);

        if (becameHiddenInRoom) {
          socket.to(roomId).emit('presence_update', {
            userId: user.userId,
            status: 'offline',
          });
        }
      }
    });
  });

  return io;
}
