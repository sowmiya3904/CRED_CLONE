import { motion } from 'framer-motion';
import { CreditCard, Award, ShieldCheck, Zap } from 'lucide-react';

const features = [
  {
    icon: <CreditCard className="w-8 h-8 text-black" />,
    title: "Card Bill Payments",
    desc: "Pay all your credit card bills in one sleek portal with absolute instant settlement guarantees."
  },
  {
    icon: <Award className="w-8 h-8 text-white" />,
    title: "Premium Rewards",
    desc: "Earn high-value CRED coins on every transaction to unlock premium access and drops."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-white" />,
    title: "Credit Score Health",
    desc: "Get structural monthly updates, analysis logs, and track real-time changes instantly."
  },
  {
    icon: <Zap className="w-8 h-8 text-white" />,
    title: "CRED UPI Pay",
    desc: "Experience lightning fast grid payments directly via encrypted handles smoothly."
  }
];

export default function Features() {
  return (
    <section className="py-32 bg-credDark px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight">Features Built For Tomorrow</h2>
          <p className="text-blue-400 mt-4 max-w-lg mx-auto">NeoPOP UI components custom built for extreme fluid responsiveness.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="bg-black border border-white/10 p-8 flex flex-col justify-between transition-all group hover:border-white cursor-pointer"
              style={{ boxShadow: '4px 4px 0px 0px rgba(255,255,255,0.05)' }}
            >
              <div>
                <div className="p-4 bg-white/5 inline-block mb-6 border border-white/10 group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  {feat.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feat.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
              </div>
              <span className="text-xs uppercase tracking-widest mt-8 inline-block text-blue-400 font-bold group-hover:underline">Explore Log ↗</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}