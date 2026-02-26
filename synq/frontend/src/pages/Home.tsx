import AnimatedBackground from '../components/AnimatedBackground';
import ArchitecturePreview from '../components/ArchitecturePreview';
import FeatureGrid from '../components/FeatureGrid';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <div className="relative overflow-x-clip">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <FeatureGrid />
        <HowItWorks />
        <ArchitecturePreview />
      </main>
      <Footer />
    </div>
  );
}
