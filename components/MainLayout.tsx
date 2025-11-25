import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ChatWidget from './ChatWidget';
import { ChatBubbleIcon } from './icons';
import AnimatedBackground from './AnimatedBackground';
import FreeDeliveryModal from './FreeDeliveryModal';
import { useAppContext } from '../context/AppContext';

interface MainLayoutProps {
    allowFullWidth?: boolean;
    // Fix: Add `children` to props to resolve a TypeScript error in App.tsx when wrapping the LoginPage component.
    children?: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ allowFullWidth = false, children }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { isFreeDeliveryModalOpen, closeFreeDeliveryModal, freeDeliveryReason } = useAppContext();

  return (
    <div className={`font-sans text-text-dark min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8 relative ${!allowFullWidth ? 'bg-gradient-to-br from-[#c7f0f7] to-[#e0f8fa]' : ''}`}>
       {!allowFullWidth && <AnimatedBackground />}
       <FreeDeliveryModal 
            isOpen={isFreeDeliveryModalOpen} 
            onClose={closeFreeDeliveryModal} 
            reason={freeDeliveryReason}
        />

      {allowFullWidth ? (
          <div className="w-full h-full min-h-screen">
            {/* Fix: Render children directly for the full-width layout, which is used by LoginPage. */}
            {children}
          </div>
      ) : (
        <div className="w-full max-w-7xl bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden flex flex-col flex-grow z-10">
          <Header />
          <main className="flex-grow bg-white/60">
            <Outlet />
          </main>
          <Footer />
        </div>
      )}

      {/* Chat Widget and FAB */}
      {!allowFullWidth && (
        <>
          {isChatOpen && <ChatWidget onClose={() => setIsChatOpen(false)} />}
          {!isChatOpen && (
            <button
                onClick={() => setIsChatOpen(true)}
                className="fixed bottom-6 right-4 sm:right-6 lg:right-8 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-opacity-90 transition-transform transform hover:scale-110 z-40 animate-fadeIn"
                aria-label="Open support chat"
            >
                <ChatBubbleIcon className="w-8 h-8" />
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default MainLayout;