import { usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export default function AdminLayout({ children }) {
    const user = usePage().props.auth?.user || {};
    const [showingSidebar, setShowingSidebar] = useState(false);

    // Prevent body scrolling when the mobile sidebar is open
    useEffect(() => {
        if (showingSidebar) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [showingSidebar]);

    return (
        <div className="flex h-screen w-full bg-gray-50 overflow-hidden relative">
            
            {/* Mobile Overlay */}
            {showingSidebar && (
                <div
                    className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm lg:hidden transition-opacity duration-300"
                    onClick={() => setShowingSidebar(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar Wrapper (Handles Mobile Sliding & Desktop Fixing) */}
            <div className={`fixed inset-y-0 left-0 z-50 flex transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${showingSidebar ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:shadow-none'}`}>
                <Sidebar />
            </div>

            {/* Main Content Area */}
            <div className="flex min-w-0 flex-1 flex-col transition-all duration-300 h-screen overflow-hidden">
                <Navbar
                    user={user}
                    toggleSidebar={() => setShowingSidebar(!showingSidebar)}
                />

                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}