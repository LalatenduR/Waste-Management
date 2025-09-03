const Footer = () => (
  <footer className="bg-white text-neutral-500 py-6 mt-8 shadow-inner border-t border-neutral-200">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <p className="text-lg">&copy; {new Date().getFullYear()} Waste Management. All rights reserved.</p>
      <p className="text-base mt-2">Made with <span className="text-red-500">♥</span> for a cleaner planet.</p>
    </div>
  </footer>
);

export default Footer;
