import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-text-light">
          <Link to="#" className="hover:text-primary transition-colors">About</Link>
          <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          <Link to="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-primary transition-colors">Terms</Link>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;