import { motion } from 'framer-motion';

export default function Trust() {
  return (
    <section className="py-32 bg-credBlack px-6 flex items-center justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm uppercase tracking-widest text-blue-500 font-bold mb-4">exclusivity matters</p>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            An elite community of high trust individuals.
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Every member undergoes a rigorous background checking process ensuring that only credit-worthy profiles have access to premium rewards, financial tools, and high-tier products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative border-4 border-white/5 bg-credDark p-8 shadow-neopop-premium flex flex-col justify-between h-80"
        >
          <div className="absolute top-0 right-0 bg-white text-black font-black text-xs px-4 py-2 uppercase tracking-wide">
            Verified Member
          </div>
          <div className="mt-10">
            <p className="text-4xl font-black">830+</p>
            <p className="text-sm text-gray-400 uppercase tracking-wider mt-1">Average Experian Credit Score</p>
          </div>
          <div className="border-t border-white/10 pt-4 text-xs text-gray-500">
            🔒 Fully encrypted data stack pipeline.
          </div>
        </motion.div>

      </div>
    </section>
  );
}