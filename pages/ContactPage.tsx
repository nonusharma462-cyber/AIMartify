

import React, { useState } from 'react';
import { MailIcon, PhoneIcon, MapPinIcon } from '../components/icons';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        // Simulate API call
        setTimeout(() => {
            console.log('Form submitted:', formData);
            setStatus('sent');
            setFormData({ name: '', email: '', subject: '', message: '' });
            setTimeout(() => setStatus('idle'), 5000); // Reset form status after 5 seconds
        }, 1500);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            <div className="max-w-5xl mx-auto">
                <div className="text-center">
                    <h1 className="text-4xl font-extrabold text-accent font-poppins">Get in Touch</h1>
                    <p className="mt-4 text-lg text-text-light max-w-2xl mx-auto">
                        We'd love to hear from you! Whether you have a question about our products, need assistance, or just want to give feedback, please feel free to reach out.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-lg shadow-lg order-2 md:order-1">
                        <h2 className="text-2xl font-bold text-accent mb-6">Send Us a Message</h2>
                        {status === 'sent' ? (
                            <div className="text-center p-8 bg-green-50 rounded-lg">
                                <h3 className="text-xl font-semibold text-green-700">Message Sent!</h3>
                                <p className="text-green-600 mt-2">Thank you for contacting us. We will get back to you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                                    <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"/>
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={5} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"></textarea>
                                </div>
                                <div>
                                    <button
                                        type="submit"
                                        disabled={status === 'sending'}
                                        className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg text-lg transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    >
                                        {status === 'sending' ? 'Sending...' : 'Send Message'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-8 order-1 md:order-2">
                         <div className="flex items-start gap-4">
                            <div className="bg-primary/10 text-primary p-3 rounded-full flex-shrink-0">
                                <MapPinIcon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-accent">Our Office</h3>
                                <p className="text-text-light mt-1">123 AIMartify Lane, Health City, HC 45678</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <div className="bg-primary/10 text-primary p-3 rounded-full flex-shrink-0">
                                <PhoneIcon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-accent">Call Us</h3>
                                <p className="text-text-light mt-1">+91 8289043006</p>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <div className="bg-primary/10 text-primary p-3 rounded-full flex-shrink-0">
                                <MailIcon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-accent">Email Us</h3>
                                <p className="text-text-light mt-1">niziket@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;