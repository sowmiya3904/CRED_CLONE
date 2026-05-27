import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';

export default function SecurityRatings() {
  return (
    <section className="py-32 bg-credBlack px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Ratings Block */}
        <div className="grid grid-cols-2 gap-6 text-center">
          <div className="border border-white/10 p-8 bg-credDark/50">
            <h4 className="text-5xl font-black tracking-tight mb-2">4.8</h4>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">App Store Rating</p>
          </div>
          <div className="border border-white/10 p-8 bg-credDark/50">
            <h4 className="text-5xl font-black tracking-tight mb-2">4.7</h4>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Play Store Rating</p>
          </div>
          <div className="border border-white/10 p-8 bg-credDark/50 col-span-2">
            <h4 className="text-4xl font-black tracking-tight mb-2">30M+</h4>
            <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Active Credit Card Holders</p>
          </div>
        </div>

        {/* Security Messaging */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-red-950/20 to-transparent border border-red-900/30 p-10 relative overflow-hidden"
        >
          <ShieldAlert className="absolute top-4 right-4 w-32 h-32 text-red-500/5 pointer-events-none" />
          <h3 className="text-3xl font-extrabold mb-4 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block animate-pulse" />
            Ironclad Security Standards
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            CRED protects financial data with absolute multi-layered encryption protocols. Your bank logins, payment pipelines, and credentials are safe under continuous state-backed hardware security validation layers.
          </p>
          <div className="text-xs text-red-400 font-mono tracking-widest uppercase">
            ISO 27001 Certified Environment
          </div>
        </motion.div>

      </div>
    </section>
  );
}