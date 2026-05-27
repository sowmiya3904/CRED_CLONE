export default function Footer() {
  return (
    <footer className="bg-credBlack py-20 px-6 border-t border-white/10 text-gray-500 text-sm">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
        <div>
          <h5 className="text-white font-bold uppercase tracking-wider mb-4">Products</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">Credit Card Bill Pay</a></li>
            <li><a href="#" className="hover:text-white transition">CRED Pay</a></li>
            <li><a href="#" className="hover:text-white transition">CRED Cash</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold uppercase tracking-wider mb-4">Company</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Careers (Hiring)</a></li>
            <li><a href="#" className="hover:text-white transition">Press Kits</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold uppercase tracking-wider mb-4">Resources</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">Articles & Guides</a></li>
            <li><a href="#" className="hover:text-white transition">Community Guidelines</a></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold uppercase tracking-wider mb-4">Policy</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition">Security Audit Log</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs border-t border-white/5 pt-8">
        <p>© 2026 CRED Clone Project. Built with premium React & Framer Motion workflows.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition">Twitter</a>
          <a href="#" className="hover:text-white transition">LinkedIn</a>
          <a href="#" className="hover:text-white transition">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
