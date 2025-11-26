    import React, { useState } from 'react';
    import { Mail, Send, Phone, MapPin, CheckCircle } from 'lucide-react';

    const ContactApp = () => {
    const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('sending');
        setTimeout(() => {
            setFormState('sent');
            setTimeout(() => setFormState('idle'), 3000);
        }, 1500);
    };

    return (
        <div className="p-6 h-full flex flex-col md:flex-row gap-6">
        {/* Contact Info Side */}
        <div className="md:w-1/3 space-y-6">
            <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Get in touch</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    I'm currently available for freelance work or full-time opportunities.
                </p>
            </div>
            
            <div className="space-y-4">
                <InfoItem icon={Mail} text="maheedharbaratam3@gmail.com" />
                <InfoItem icon={Phone} text="+91 63012 27343" />
                <InfoItem icon={MapPin} text="Andhra Pradesh, India" />
            </div>
        </div>

        {/* Form Side */}
        <div className="flex-1 bg-gray-50 dark:bg-gray-900/50 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
            {formState === 'sent' ? (
                <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-300">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                        <CheckCircle size={32} />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">Message Sent!</h4>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">I'll get back to you as soon as possible.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-1">Name</label>
                        <input required type="text" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-1">Email</label>
                        <input required type="email" className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-1">Message</label>
                        <textarea required rows={4} className="w-full px-4 py-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button 
                        disabled={formState === 'sending'}
                        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {formState === 'sending' ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                Send Message <Send size={16} />
                            </>
                        )}
                    </button>
                </form>
            )}
        </div>
        </div>
    );
    };

    const InfoItem = ({ icon: Icon, text }: { icon: any, text: string }) => (
        <div className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Icon size={16} />
            </div>
            <span className="text-sm font-medium">{text}</span>
        </div>
    )

    export default ContactApp;
