import React, { useState } from 'react';
import Layout from '@/Layouts/Admin/Layout';
import { Head, useForm } from '@inertiajs/react';
import TextInput from '@/Components/TextInput';
import InputLabel from '@/Components/InputLabel';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Index({ settings }) {
    const [activeTab, setActiveTab] = useState('general');

    const { data, setData, post, processing, errors } = useForm({
        // General
        site_name: settings.site_name || '',
        site_email: settings.site_email || '',
        site_phone: settings.site_phone || '',
        site_address: settings.site_address || '',
        site_logo: null,
        site_favicon: null,

        // Navbar Settings
        top_banner_text: settings.top_banner_text || '',
        top_banner_link_text: settings.top_banner_link_text || '',
        search_placeholder: settings.search_placeholder || '',

        // Footer Settings
        newsletter_title: settings.newsletter_title || '',
        newsletter_subtitle: settings.newsletter_subtitle || '',
        site_description: settings.site_description || '',
        copyright_text: settings.copyright_text || '',
        
        // SEO
        seo_meta_title: settings.seo_meta_title || '',
        seo_meta_description: settings.seo_meta_description || '',
        seo_meta_keywords: settings.seo_meta_keywords || '',
        
        // Mail (SMTP)
        mail_mailer: settings.mail_mailer || 'smtp',
        mail_host: settings.mail_host || '',
        mail_port: settings.mail_port || '',
        mail_username: settings.mail_username || '',
        mail_password: settings.mail_password || '',
        mail_encryption: settings.mail_encryption || 'tls',
        mail_from_address: settings.mail_from_address || '',
        mail_from_name: settings.mail_from_name || '',

        // Social Links
        social_facebook: settings.social_facebook || '',
        social_twitter: settings.social_twitter || '',
        social_instagram: settings.social_instagram || '',
        social_linkedin: settings.social_linkedin || '',

        // Floating Contact Widget
        floating_whatsapp: settings.floating_whatsapp || '',
        floating_messenger: settings.floating_messenger || '',
        floating_phone: settings.floating_phone || '',

        // Scripts & Tracking
        script_gtm_head: settings.script_gtm_head || '',
        script_gtm_body: settings.script_gtm_body || '',
        script_google_analytics: settings.script_google_analytics || '',
        script_meta_pixel: settings.script_meta_pixel || '',
        script_tiktok_pixel: settings.script_tiktok_pixel || '',
        script_custom_head: settings.script_custom_head || '',
        script_custom_body: settings.script_custom_body || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.settings.update'), {
            preserveScroll: true,
        });
    };

    const tabs = [
        { id: 'general', name: 'General Information' },
        { id: 'navbar', name: 'Navbar Settings' },
        { id: 'footer', name: 'Footer Settings' },
        { id: 'seo', name: 'SEO Settings' },
        { id: 'mail', name: 'Mail Configuration' },
        { id: 'social', name: 'Social Links' },
        { id: 'floating', name: 'Floating Contact' },
        { id: 'scripts', name: 'Tracking & Scripts' },
    ];

    return (
        <Layout>
            <Head title="System Settings" />

            <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 py-8">
                <div className="bg-white shadow-sm sm:rounded-lg">
                    {/* Tabs */}
                    <div className="border-b border-gray-200 overflow-x-auto">
                        <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`${
                                        activeTab === tab.id
                                            ? 'border-indigo-500 text-indigo-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
                                >
                                    {tab.name}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <form onSubmit={submit} className="p-6">
                        {/* GENERAL TAB */}
                        {activeTab === 'general' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="site_name" value="Site Name" />
                                    <TextInput id="site_name" className="mt-1 block w-full" value={data.site_name} onChange={(e) => setData('site_name', e.target.value)} />
                                    <InputError className="mt-2" message={errors.site_name} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="site_email" value="Contact Email" />
                                    <TextInput id="site_email" type="email" className="mt-1 block w-full" value={data.site_email} onChange={(e) => setData('site_email', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="site_phone" value="Contact Phone" />
                                    <TextInput id="site_phone" className="mt-1 block w-full" value={data.site_phone} onChange={(e) => setData('site_phone', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="site_address" value="Physical Address" />
                                    <TextInput id="site_address" className="mt-1 block w-full" value={data.site_address} onChange={(e) => setData('site_address', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="site_logo" value="Site Logo" />
                                    {settings.site_logo && (
                                        <img src={`/storage/${settings.site_logo}`} alt="Logo" className="h-12 mb-2 object-contain" />
                                    )}
                                    <input type="file" id="site_logo" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" onChange={(e) => setData('site_logo', e.target.files[0])} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="site_favicon" value="Site Favicon" />
                                    {settings.site_favicon && (
                                        <img src={`/storage/${settings.site_favicon}`} alt="Favicon" className="h-8 mb-2 object-contain" />
                                    )}
                                    <input type="file" id="site_favicon" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" onChange={(e) => setData('site_favicon', e.target.files[0])} />
                                </div>
                            </div>
                        )}

                        {/* NAVBAR TAB */}
                        {activeTab === 'navbar' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="top_banner_text" value="Top Banner Notification Text" />
                                    <TextInput id="top_banner_text" className="mt-1 block w-full" value={data.top_banner_text} onChange={(e) => setData('top_banner_text', e.target.value)} placeholder="e.g., Free delivery over ৳4000" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="top_banner_link_text" value="Top Banner Link Text" />
                                    <TextInput id="top_banner_link_text" className="mt-1 block w-full" value={data.top_banner_link_text} onChange={(e) => setData('top_banner_link_text', e.target.value)} placeholder="e.g., Shop Now" />
                                </div>
                                <div className="md:col-span-2">
                                    <InputLabel htmlFor="search_placeholder" value="Search Bar Placeholder" />
                                    <TextInput id="search_placeholder" className="mt-1 block w-full md:w-1/2" value={data.search_placeholder} onChange={(e) => setData('search_placeholder', e.target.value)} placeholder="e.g., Search dates, ghee, honey..." />
                                </div>
                            </div>
                        )}

                        {/* FOOTER TAB */}
                        {activeTab === 'footer' && (
                            <div className="grid grid-cols-1 gap-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <InputLabel htmlFor="newsletter_title" value="Newsletter Title" />
                                        <TextInput id="newsletter_title" className="mt-1 block w-full" value={data.newsletter_title} onChange={(e) => setData('newsletter_title', e.target.value)} placeholder="e.g., Stay in the loop" />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="copyright_text" value="Bottom Copyright Text" />
                                        <TextInput id="copyright_text" className="mt-1 block w-full" value={data.copyright_text} onChange={(e) => setData('copyright_text', e.target.value)} placeholder="e.g., All Rights Reserved" />
                                    </div>
                                </div>
                                <div>
                                    <InputLabel htmlFor="newsletter_subtitle" value="Newsletter Subtitle" />
                                    <textarea 
                                        id="newsletter_subtitle" 
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm" 
                                        rows="2"
                                        value={data.newsletter_subtitle} 
                                        onChange={(e) => setData('newsletter_subtitle', e.target.value)} 
                                        placeholder="e.g., Get updates on new authentic arrivals..."
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="site_description" value="Footer Site Description (Below Logo)" />
                                    <textarea 
                                        id="site_description" 
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm" 
                                        rows="3"
                                        value={data.site_description} 
                                        onChange={(e) => setData('site_description', e.target.value)} 
                                        placeholder="e.g., 100% authentic dates, premium ghee..."
                                    />
                                </div>
                            </div>
                        )}

                        {/* SEO TAB */}
                        {activeTab === 'seo' && (
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <InputLabel htmlFor="seo_meta_title" value="Default Meta Title" />
                                    <TextInput id="seo_meta_title" className="mt-1 block w-full" value={data.seo_meta_title} onChange={(e) => setData('seo_meta_title', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="seo_meta_description" value="Default Meta Description" />
                                    <textarea 
                                        id="seo_meta_description" 
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm" 
                                        rows="3"
                                        value={data.seo_meta_description} 
                                        onChange={(e) => setData('seo_meta_description', e.target.value)} 
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="seo_meta_keywords" value="Meta Keywords (Comma Separated)" />
                                    <TextInput id="seo_meta_keywords" className="mt-1 block w-full" value={data.seo_meta_keywords} onChange={(e) => setData('seo_meta_keywords', e.target.value)} />
                                </div>
                            </div>
                        )}

                        {/* MAIL TAB */}
                        {activeTab === 'mail' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2 bg-blue-50 text-blue-800 p-4 rounded-md">
                                    Note: Updating these settings overrides the mail settings in your .env file.
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_mailer" value="Mail Mailer (e.g., smtp)" />
                                    <TextInput id="mail_mailer" className="mt-1 block w-full" value={data.mail_mailer} onChange={(e) => setData('mail_mailer', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_host" value="Mail Host" />
                                    <TextInput id="mail_host" className="mt-1 block w-full" value={data.mail_host} onChange={(e) => setData('mail_host', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_port" value="Mail Port" />
                                    <TextInput id="mail_port" className="mt-1 block w-full" value={data.mail_port} onChange={(e) => setData('mail_port', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_encryption" value="Mail Encryption (tls/ssl)" />
                                    <TextInput id="mail_encryption" className="mt-1 block w-full" value={data.mail_encryption} onChange={(e) => setData('mail_encryption', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_username" value="Mail Username" />
                                    <TextInput id="mail_username" className="mt-1 block w-full" value={data.mail_username} onChange={(e) => setData('mail_username', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_password" value="Mail Password" />
                                    <TextInput id="mail_password" type="password" className="mt-1 block w-full" value={data.mail_password} onChange={(e) => setData('mail_password', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_from_address" value="Mail From Address" />
                                    <TextInput id="mail_from_address" className="mt-1 block w-full" value={data.mail_from_address} onChange={(e) => setData('mail_from_address', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="mail_from_name" value="Mail From Name" />
                                    <TextInput id="mail_from_name" className="mt-1 block w-full" value={data.mail_from_name} onChange={(e) => setData('mail_from_name', e.target.value)} />
                                </div>
                            </div>
                        )}

                        {/* SOCIAL TAB */}
                        {activeTab === 'social' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="social_facebook" value="Facebook URL" />
                                    <TextInput id="social_facebook" className="mt-1 block w-full" value={data.social_facebook} onChange={(e) => setData('social_facebook', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="social_twitter" value="Twitter URL" />
                                    <TextInput id="social_twitter" className="mt-1 block w-full" value={data.social_twitter} onChange={(e) => setData('social_twitter', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="social_instagram" value="Instagram URL" />
                                    <TextInput id="social_instagram" className="mt-1 block w-full" value={data.social_instagram} onChange={(e) => setData('social_instagram', e.target.value)} />
                                </div>
                                <div>
                                    <InputLabel htmlFor="social_linkedin" value="LinkedIn URL" />
                                    <TextInput id="social_linkedin" className="mt-1 block w-full" value={data.social_linkedin} onChange={(e) => setData('social_linkedin', e.target.value)} />
                                </div>
                            </div>
                        )}

                        {/* FLOATING CONTACT TAB */}
                        {activeTab === 'floating' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2 bg-green-50 text-green-800 p-4 rounded-md">
                                    Configure the floating contact widget options for your website. Leave a field blank to disable that specific option.
                                </div>
                                <div>
                                    <InputLabel htmlFor="floating_whatsapp" value="WhatsApp Number (include country code)" />
                                    <TextInput 
                                        id="floating_whatsapp" 
                                        className="mt-1 block w-full" 
                                        placeholder="e.g., 8801XXXXXXXXX" 
                                        value={data.floating_whatsapp} 
                                        onChange={(e) => setData('floating_whatsapp', e.target.value)} 
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Do not include + or spaces.</p>
                                </div>
                                <div>
                                    <InputLabel htmlFor="floating_messenger" value="Messenger Link" />
                                    <TextInput 
                                        id="floating_messenger" 
                                        className="mt-1 block w-full" 
                                        placeholder="e.g., https://m.me/yourpage" 
                                        value={data.floating_messenger} 
                                        onChange={(e) => setData('floating_messenger', e.target.value)} 
                                    />
                                </div>
                                <div>
                                    <InputLabel htmlFor="floating_phone" value="Phone Number (for direct calling)" />
                                    <TextInput 
                                        id="floating_phone" 
                                        className="mt-1 block w-full" 
                                        placeholder="e.g., +8801XXXXXXXXX" 
                                        value={data.floating_phone} 
                                        onChange={(e) => setData('floating_phone', e.target.value)} 
                                    />
                                </div>
                            </div>
                        )}

                        {/* SCRIPTS TAB */}
                        {activeTab === 'scripts' && (
                            <div className="grid grid-cols-1 gap-6">
                                <div className="bg-blue-50 text-blue-800 p-4 rounded-md">
                                    Paste your third-party tracking codes here. Ensure you include the full <code>&lt;script&gt;</code> tags when required by the provider.
                                </div>

                                <div>
                                    <InputLabel htmlFor="script_gtm_head" value="Google Tag Manager (Head)" />
                                    <textarea
                                        id="script_gtm_head"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm font-mono text-sm"
                                        rows="4"
                                        value={data.script_gtm_head}
                                        onChange={(e) => setData('script_gtm_head', e.target.value)}
                                        placeholder="..."
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="script_gtm_body" value="Google Tag Manager (Body)" />
                                    <textarea
                                        id="script_gtm_body"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm font-mono text-sm"
                                        rows="4"
                                        value={data.script_gtm_body}
                                        onChange={(e) => setData('script_gtm_body', e.target.value)}
                                        placeholder="..."
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="script_google_analytics" value="Google Analytics (GA4)" />
                                    <textarea
                                        id="script_google_analytics"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm font-mono text-sm"
                                        rows="4"
                                        value={data.script_google_analytics}
                                        onChange={(e) => setData('script_google_analytics', e.target.value)}
                                        placeholder="..."
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="script_meta_pixel" value="Meta (Facebook) Pixel" />
                                    <textarea
                                        id="script_meta_pixel"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm font-mono text-sm"
                                        rows="4"
                                        value={data.script_meta_pixel}
                                        onChange={(e) => setData('script_meta_pixel', e.target.value)}
                                        placeholder="..."
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="script_tiktok_pixel" value="TikTok Pixel" />
                                    <textarea
                                        id="script_tiktok_pixel"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm font-mono text-sm"
                                        rows="4"
                                        value={data.script_tiktok_pixel}
                                        onChange={(e) => setData('script_tiktok_pixel', e.target.value)}
                                        placeholder="..."
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="script_custom_head" value="Other Custom Scripts (Head)" />
                                    <textarea
                                        id="script_custom_head"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm font-mono text-sm"
                                        rows="4"
                                        value={data.script_custom_head}
                                        onChange={(e) => setData('script_custom_head', e.target.value)}
                                        placeholder="Any additional tags, scripts, or meta verifications to load in the <head>"
                                    />
                                </div>

                                <div>
                                    <InputLabel htmlFor="script_custom_body" value="Other Custom Scripts (Body)" />
                                    <textarea
                                        id="script_custom_body"
                                        className="mt-1 block w-full border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm font-mono text-sm"
                                        rows="4"
                                        value={data.script_custom_body}
                                        onChange={(e) => setData('script_custom_body', e.target.value)}
                                        placeholder="Any additional scripts to load before the closing </body> tag"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="mt-8 flex items-center justify-end">
                            <PrimaryButton className="ml-4" disabled={processing}>
                                Save Settings
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}