import { Schema, model, type InferSchemaType, Types } from 'mongoose';

const messageSchema = new Schema(
  {
    roomId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    senderId: {
      type: Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 2000,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
    versionKey: false,
  },
);

messageSchema.index({ roomId: 1, createdAt: -1 });

export type MessageDocument = InferSchemaType<typeof messageSchema>;

export const Message = model('Message', messageSchema);
