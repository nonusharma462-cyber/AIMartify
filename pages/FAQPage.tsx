
import React, { useState } from 'react';
import { ChevronDownIcon } from '../components/icons';

const faqData = [
  {
    question: "How to use the products?",
    answer: "Each product comes with detailed instructions on the packaging and on its dedicated product page on our website. For supplements, it's best to consult with a healthcare professional before use. For skincare, perform a patch test before applying to your entire face."
  },
  {
    question: "Delivery Info",
    answer: "We offer free standard shipping on all orders, which typically takes 3-5 business days. Express shipping is available for an additional fee and takes 1-2 business days. You will receive a tracking number via email once your order has been shipped."
  },
  {
    question: "Refund Policy",
    answer: "We have a 30-day money-back guarantee. If you are not satisfied with your purchase, you can return it within 30 days for a full refund. The product must be in its original packaging. Please contact our customer support to initiate a return."
  }
];

const FAQItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left py-4 px-2 focus:outline-none"
        aria-expanded={isOpen}
      >
        <h3 className="text-lg font-semibold text-accent">{question}</h3>
        <ChevronDownIcon className={`w-6 h-6 text-primary transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <p className="p-4 text-text-light bg-gray-50">{answer}</p>
      </div>
    </div>
  );
};

const FAQPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-accent mb-4 font-poppins">Frequently Asked Questions</h1>
        <p className="text-center text-lg text-text-light mb-12">
          Find answers to common questions about our products, shipping, and policies.
        </p>
        <div className="bg-white rounded-lg shadow-md">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
