import Navbar from './Navbar';
import Footer from './Footer';
import Toast from '@/Components/Toast';
import GlobalConfirmModal from '@/Components/ConfirmModal';
import FloatingContact from '@/Components/FloatingContact';
import FloatingSidebarCart from '@/Components/FloatingSidebarCart';
import { usePage, Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function FrontendLayout({ children }) {
    const { flash, global_settings } = usePage().props;
    const settings = global_settings || {};
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

    useEffect(() => {
        if (flash?.success) {
            setToast({ show: true, message: flash.success, type: 'success' });
        } else if (flash?.error) {
            setToast({ show: true, message: flash.error, type: 'error' });
        }
    }, [flash]);

    const closeToast = () => setToast({ ...toast, show: false });

    return (
        <div 
            className="flex min-h-screen flex-col bg-white text-gray-900 overflow-x-clip relative"
            style={{ fontFamily: "'DM Sans', 'Hind Siliguri', sans-serif" }}
        >
            {settings?.site_favicon && (
                <Head>
                    <link rel="icon" href={`/storage/${settings.site_favicon}`} />
                </Head>
            )}

            <Navbar />
            
            <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 md:pb-8">
                {children}
            </main>
            
            <Footer />

            {/* Floating Contact Widget */}
            <FloatingContact />

            {/* Dynamic Cart Widget (Sidebar opens on specific button clicks) */}
            <FloatingSidebarCart />

            <Toast 
                show={toast.show} 
                message={toast.message} 
                type={toast.type} 
                onClose={closeToast} 
            />

            <GlobalConfirmModal />
        </div>
    );
}