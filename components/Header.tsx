import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ShoppingCartIcon, MenuIcon, XIcon, LogoIcon } from './icons';

const Header: React.FC = () => {
  const { cart } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-base font-medium transition-colors duration-300 ${
      isActive ? 'text-primary' : 'text-text-dark hover:text-primary'
    }`;
  
  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 px-4 text-base font-medium ${
        isActive ? 'bg-primary text-white' : 'text-text-dark'
    }`;

  const navLinks = (
      <>
          <NavLink to="/home" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/ai-search" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>AI Assistant</NavLink>
          <NavLink to="/orders" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>My Orders</NavLink>
          <NavLink to="/contact" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
      </>
  )

  return (
    <header className="bg-transparent sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/home" className="flex items-center gap-3 text-2xl font-poppins font-bold text-accent">
            <LogoIcon />
            <span>AIMartify</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks}
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/login" className="hidden sm:block bg-primary hover:bg-opacity-90 text-white font-bold py-2 px-5 rounded-lg transition-colors">
              Log In
            </Link>
            <Link to="/cart" className="relative text-text-dark hover:text-primary transition-colors">
              <ShoppingCartIcon className="w-7 h-7" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-accent text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-text-dark">
                {isMenuOpen ? <XIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-lg animate-fadeIn">
              <nav className="flex flex-col p-4 space-y-2">
                 <NavLink to="/home" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Home</NavLink>
                  {/* Fix: Corrected typo in function call from setIsMenuopen to setIsMenuOpen. */}
                  <NavLink to="/shop" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Shop</NavLink>
                  <NavLink to="/ai-search" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>AI Assistant</NavLink>
                  <NavLink to="/orders" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>My Orders</NavLink>
                   <NavLink to="/contact" className={mobileNavLinkClass} onClick={() => setIsMenuOpen(false)}>Contact</NavLink>
              </nav>
          </div>
      )}
    </header>
  );
};

export default Header;