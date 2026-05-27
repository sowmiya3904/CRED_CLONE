import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-credBlack to-credDark px-6 overflow-hidden">
      {/* Premium Ambient Background Blur */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 max-w-4xl"
      >
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-6 leading-tight">
          rewards for clubs, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500">not crowds.</span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-10 font-medium">
          CRED is a members-only club that rewards individuals for their upright financial behavior.
        </p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white text-black font-bold px-10 py-5 rounded-none text-md uppercase tracking-wider shadow-neopop-flat border-2 border-black transition-transform hover:-translate-x-1 hover:-translate-y-1"
        >
          Download CRED
        </motion.button>
      </motion.div>

      {/* Floating UI Graphic */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mt-16 w-full max-w-2xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-6 rounded-xl shadow-2xl"
      >
        <div className="flex justify-between items-center text-left border-b border-white/10 pb-4 mb-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-widest">cc bill payment</p>
            <p className="text-xl font-bold mt-1">₹1,42,050.00 Due</p>
          </div>
          <span className="bg-green-500/20 text-green-400 text-xs px-3 py-1 font-bold rounded-full">Clear Now</span>
        </div>
        <p className="text-xs text-gray-400 text-left">⚡ Paid instantly via CRED UPI</p>
      </motion.div>
    </section>
  );
}