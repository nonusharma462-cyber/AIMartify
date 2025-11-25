import React, { useState, useEffect, useRef } from 'react';
import { XIcon, PaperAirplaneIcon } from './icons';

interface Message {
    text: string;
    sender: 'user' | 'bot';
}

interface ChatWidgetProps {
    onClose: () => void;
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ onClose }) => {
    const [messages, setMessages] = useState<Message[]>([
        { text: "Hello! How can I help you today?", sender: 'bot' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const getBotResponse = (userMessage: string): string => {
        const lowerCaseMessage = userMessage.toLowerCase();
        if (lowerCaseMessage.includes('hello') || lowerCaseMessage.includes('hi')) {
            return "Hello! How can I assist you with our medical and wellness products today?";
        }
        if (lowerCaseMessage.includes('shipping') || lowerCaseMessage.includes('delivery')) {
            return "We offer free standard shipping (3-5 business days) on all orders. You can find more details on our FAQ page!";
        }
        if (lowerCaseMessage.includes('product') || lowerCaseMessage.includes('recommend')) {
            return "I can help with that! You might also want to try our AI Assistant for personalized recommendations. What kind of product are you looking for?";
        }
        if (lowerCaseMessage.includes('refund') || lowerCaseMessage.includes('return')) {
            return "We have a 30-day money-back guarantee. If you are not satisfied, you can return your purchase within 30 days for a full refund. Please contact support to start the process.";
        }
        return "Thank you for reaching out. A support agent will be with you shortly.";
    };
    
    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage: Message = { text: inputValue, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');

        setTimeout(() => {
            const botResponse: Message = { text: getBotResponse(inputValue), sender: 'bot' };
            setMessages(prev => [...prev, botResponse]);
        }, 1200);
    };

    return (
        <div className="fixed bottom-24 right-4 sm:right-6 lg:right-8 w-[90vw] max-w-sm h-[60vh] max-h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 animate-fadeIn">
            {/* Header */}
            <div className="flex justify-between items-center p-4 bg-primary text-white rounded-t-2xl">
                <h3 className="font-bold text-lg">AIMartify Support</h3>
                <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full">
                    <XIcon className="w-6 h-6" />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
                <div className="space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'bot' && (
                                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold text-sm">AI</div>
                            )}
                            <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-secondary text-accent rounded-br-none' : 'bg-white text-text-dark rounded-bl-none shadow-sm'}`}>
                                <p>{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-white rounded-b-2xl">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 p-2 border rounded-full focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                    <button type="submit" className="bg-primary text-white p-3 rounded-full hover:bg-opacity-90 transition-colors disabled:bg-gray-400" disabled={!inputValue.trim()}>
                        <PaperAirplaneIcon className="w-5 h-5" />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatWidget;