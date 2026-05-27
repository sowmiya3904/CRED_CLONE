import Hero from './components/Hero';
import Trust from './components/Trust';
import Features from './components/Features';
import SecurityRatings from './components/SecurityRatings';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="bg-credDark selection:bg-white selection:text-black">
      {/* Premium Minimal Navigation Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <div className="text-xl font-black uppercase tracking-widest text-white">
          cred<span className="text-blue-500">.</span>
        </div>
        <div className="text-xs uppercase tracking-widest font-bold text-gray-400 hover:text-white cursor-pointer transition">
          Club Portal
        </div>
      </nav>

      <Hero />
      <Trust />
      <Features />
      <SecurityRatings />
      <Footer />
    </main>
  );
}