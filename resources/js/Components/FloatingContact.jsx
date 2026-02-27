import React, { useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function FloatingContact() {
    const [isOpen, setIsOpen] = useState(false);

    // Grab the global settings shared from your Inertia Middleware
    const { global_settings } = usePage().props;
    const settings = global_settings || {};

    // Fetch dynamic data using the correct database keys
    const whatsappNumber = settings.floating_whatsapp || "8801XXXXXXXXX"; 
    const phoneNumber = settings.floating_phone || "8801XXXXXXXXX";
    const messengerLink = settings.floating_messenger || "https://m.me/yourpage";

    const contactMethods = [
        {
            name: "WhatsApp",
            href: `https://wa.me/${whatsappNumber}`,
            target: "_blank",
            bgColor: "bg-[#25D366]",
            shadowColor: "shadow-[#25D366]/40",
            icon: (
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
            )
        },
        {
            name: "Messenger",
            href: messengerLink,
            target: "_blank",
            bgColor: "bg-[#0084FF]",
            shadowColor: "shadow-[#0084FF]/40",
            icon: (
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.923 1.503 5.514 3.821 7.218v3.524l3.482-1.928c.86.241 1.765.37 2.697.37 5.523 0 10-4.145 10-9.258C22 6.145 17.523 2 12 2zm1.066 12.316l-2.73-2.91-5.32 2.91 5.86-6.22 2.75 2.91 5.29-2.91-5.85 6.22z"/>
                </svg>
            )
        },
        {
            name: "Call Us",
            href: `tel:${phoneNumber}`,
            target: "_self",
            bgColor: "bg-orange-500",
            shadowColor: "shadow-orange-500/40",
            icon: (
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
            )
        }
    ];

    // Hide the whole widget if all three methods are completely empty/null
    if (!settings.floating_whatsapp && !settings.floating_phone && !settings.floating_messenger) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
            
            {/* Contact Options */}
            <div 
                className={`flex flex-col items-end gap-3 mb-4 transition-all duration-300 ease-out origin-bottom ${
                    isOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-50 pointer-events-none'
                }`}
            >
                {contactMethods.map((contact, index) => (
                    <div key={index} className="group relative flex items-center justify-end">
                        
                        {/* Tooltip */}
                        <span className="absolute right-[3.5rem] px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded-lg shadow-md whitespace-nowrap opacity-0 translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                            {contact.name}
                            <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-y-4 border-y-transparent border-l-4 border-l-gray-900"></span>
                        </span>

                        {/* Icon Button */}
                        <a 
                            href={contact.href} 
                            target={contact.target} 
                            rel="noreferrer" 
                            className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg ${contact.bgColor} ${contact.shadowColor} hover:shadow-2xl hover:-translate-y-1 hover:scale-110 transition-all duration-300`}
                        >
                            {contact.icon}
                        </a>
                    </div>
                ))}
            </div>

            {/* Main Toggle Button */}
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`group flex items-center justify-center w-14 h-14 rounded-full text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 ${
                    isOpen ? 'bg-[#1a3a1a] shadow-[#1a3a1a]/40 rotate-90' : 'bg-[#2d5a27] shadow-[#2d5a27]/40 rotate-0'
                }`}
            >
                {isOpen ? (
                    <svg className="w-6 h-6 transform transition-transform duration-300 group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg className="w-7 h-7 animate-[pulse_2s_ease-in-out_infinite]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                )}
            </button>
        </div>
    );
}