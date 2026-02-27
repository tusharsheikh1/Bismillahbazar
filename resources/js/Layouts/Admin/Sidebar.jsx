import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';

// --- Icon Components ---
const Icon = ({ d, className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
);

const icons = {
    dashboard: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    orders: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
    catalog: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
    attributes: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z",
    system: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
    product: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
    category: "M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z",
    brand: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
    author: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    publication: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
    color: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
    size: "M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4",
    shipping: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4",
    slider: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
    users: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    settings: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
    chevron: "M19 9l-7 7-7-7",
};

// --- Reusable Sub-components ---

const NavIcon = ({ name }) => (
    <span className="sidebar-icon flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200">
        <Icon d={icons[name]} className="w-4 h-4" />
    </span>
);

const ChevronIcon = ({ isOpen }) => (
    <svg
        className={`w-3.5 h-3.5 flex-shrink-0 transition-transform duration-300 ease-in-out opacity-50 ${isOpen ? 'rotate-180 !opacity-80' : ''}`}
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d={icons.chevron} />
    </svg>
);

const Badge = ({ count }) => count > 0 ? (
    <span className="ml-auto flex-shrink-0 bg-blue-100 text-blue-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
        {count}
    </span>
) : null;

export default function Sidebar() {
    const { url, props } = usePage();
    const user = props.auth?.user;

    // Settings are shared globally via Inertia (e.g. HandleInertiaRequests middleware)
    const settings = props.global_settings || props.settings || {};
    const siteName = settings.site_name || 'Admin Panel';
    const logoPath = settings.site_logo
        ? `/storage/${settings.site_logo}`
        : null;

    const isActive = (path) => url.startsWith(path);

    const isCatalogActive = ['/admin/products', '/admin/categories', '/admin/brands', '/admin/authors', '/admin/publications'].some(isActive);
    const isAttributesActive = ['/admin/colors', '/admin/sizes'].some(isActive);
    const isSystemActive = ['/admin/shipping-methods', '/admin/sliders', '/admin/users', '/admin/settings'].some(isActive);

    const [openMenus, setOpenMenus] = useState({
        catalog: isCatalogActive,
        attributes: isAttributesActive,
        system: isSystemActive,
    });

    const toggleMenu = (menu) => {
        setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
    };

    // --- Top-level link ---
    const NavLink = ({ href, iconName, label, path, badge }) => {
        const active = isActive(path);
        return (
            <Link href={href} className={`nav-link group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${active ? 'nav-link-active' : 'nav-link-inactive'}`}>
                <NavIcon name={iconName} />
                <span className="flex-1 leading-none">{label}</span>
                {badge && <Badge count={badge} />}
            </Link>
        );
    };

    // --- Dropdown trigger ---
    const DropdownTrigger = ({ menuKey, iconName, label, isAnyChildActive }) => (
        <button
            onClick={() => toggleMenu(menuKey)}
            className={`nav-link group flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isAnyChildActive ? 'nav-link-active' : 'nav-link-inactive'}`}
        >
            <NavIcon name={iconName} />
            <span className="flex-1 text-left leading-none">{label}</span>
            <ChevronIcon isOpen={openMenus[menuKey]} />
        </button>
    );

    // --- Child link inside dropdown ---
    const ChildLink = ({ href, iconName, label, path }) => {
        const active = isActive(path);
        return (
            <Link href={href} className={`child-link group flex items-center gap-2.5 pl-3 pr-3 py-2 rounded-lg text-sm transition-all duration-200 ${active ? 'child-link-active' : 'child-link-inactive'}`}>
                <Icon d={icons[iconName]} className="w-3.5 h-3.5 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                <span>{label}</span>
                {active && <span className="ml-auto w-1 h-1 rounded-full bg-blue-500" />}
            </Link>
        );
    };

    // --- Collapsible dropdown ---
    const Dropdown = ({ menuKey, iconName, label, isAnyChildActive, children }) => (
        <div>
            <DropdownTrigger menuKey={menuKey} iconName={iconName} label={label} isAnyChildActive={isAnyChildActive} />
            <div
                className="overflow-hidden transition-all duration-300 ease-in-out"
                style={{ maxHeight: openMenus[menuKey] ? '500px' : '0', opacity: openMenus[menuKey] ? 1 : 0 }}
            >
                <div className="ml-4 mt-1 mb-1 pl-3 border-l border-gray-100 space-y-0.5">
                    {children}
                </div>
            </div>
        </div>
    );

    return (
        <>
            <style>{`
                :root {
                    --sidebar-bg: #ffffff;
                    --sidebar-border: #f0f0f0;
                    --accent: #3b6ef5;
                    --accent-light: #eff4ff;
                    --text-primary: #1a1d23;
                    --text-secondary: #64748b;
                    --hover-bg: #f7f8fc;
                }

                .nav-link-active {
                    background: var(--accent-light);
                    color: var(--accent);
                }
                .nav-link-active .sidebar-icon {
                    background: rgba(59, 110, 245, 0.12);
                    color: var(--accent);
                }

                .nav-link-inactive {
                    color: var(--text-secondary);
                }
                .nav-link-inactive:hover {
                    background: var(--hover-bg);
                    color: var(--text-primary);
                }
                .nav-link-inactive:hover .sidebar-icon {
                    background: #f0f1f5;
                    color: var(--text-primary);
                }

                .child-link-active {
                    color: var(--accent);
                    font-weight: 600;
                    background: var(--accent-light);
                }
                .child-link-inactive {
                    color: var(--text-secondary);
                }
                .child-link-inactive:hover {
                    color: var(--text-primary);
                    background: var(--hover-bg);
                }

                .nav-section-label {
                    font-size: 10px;
                    font-weight: 700;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    color: #b0b8c8;
                    padding: 0 12px;
                    margin-bottom: 4px;
                    margin-top: 16px;
                }

                .sidebar-scrollbar::-webkit-scrollbar { width: 4px; }
                .sidebar-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .sidebar-scrollbar::-webkit-scrollbar-thumb { background: #e2e6ef; border-radius: 99px; }
                .sidebar-scrollbar::-webkit-scrollbar-thumb:hover { background: #c8cfe0; }
            `}</style>

            <aside
                style={{ background: 'var(--sidebar-bg)', borderRight: '1px solid var(--sidebar-border)' }}
                className="w-64 min-h-screen flex flex-col"
            >
                {/* Brand */}
                <div className="flex items-center gap-3 h-16 px-5 border-b" style={{ borderColor: 'var(--sidebar-border)' }}>
                    {logoPath ? (
                        <img
                            src={logoPath}
                            alt={siteName}
                            className="h-8 w-auto max-w-[140px] object-contain flex-shrink-0"
                        />
                    ) : (
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--accent)' }}>
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                    )}
                    {/* Only show text name when there's no logo image */}
                    {!logoPath && (
                        <div>
                            <div className="text-sm font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>{siteName}</div>
                            <div className="text-[10px] font-medium" style={{ color: 'var(--text-secondary)' }}>Management Console</div>
                        </div>
                    )}
                </div>

                {/* Nav */}
                <nav className="flex-1 px-3 py-4 overflow-y-auto sidebar-scrollbar space-y-0.5">

                    {/* Main */}
                    <p className="nav-section-label">Main</p>
                    <NavLink href={route('admin.dashboard')} iconName="dashboard" label="Dashboard" path="/admin/dashboard" />
                    <NavLink href={route('admin.orders.index')} iconName="orders" label="Orders" path="/admin/orders" />

                    {/* Catalog */}
                    <p className="nav-section-label">Store</p>
                    <Dropdown menuKey="catalog" iconName="catalog" label="Catalog" isAnyChildActive={isCatalogActive}>
                        <ChildLink href={route('admin.products.index')} iconName="product" label="Products" path="/admin/products" />
                        <ChildLink href={route('admin.categories.index')} iconName="category" label="Categories" path="/admin/categories" />
                        <ChildLink href={route('admin.brands.index')} iconName="brand" label="Brands" path="/admin/brands" />
                        <ChildLink href={route('admin.authors.index')} iconName="author" label="Authors" path="/admin/authors" />
                        <ChildLink href={route('admin.publications.index')} iconName="publication" label="Publications" path="/admin/publications" />
                    </Dropdown>

                    <Dropdown menuKey="attributes" iconName="attributes" label="Attributes" isAnyChildActive={isAttributesActive}>
                        <ChildLink href={route('admin.colors.index')} iconName="color" label="Colors" path="/admin/colors" />
                        <ChildLink href={route('admin.sizes.index')} iconName="size" label="Sizes" path="/admin/sizes" />
                    </Dropdown>

                    {/* System */}
                    <p className="nav-section-label">Configuration</p>
                    <Dropdown menuKey="system" iconName="system" label="System" isAnyChildActive={isSystemActive}>
                        <ChildLink href={route('admin.shipping-methods.index')} iconName="shipping" label="Shipping Methods" path="/admin/shipping-methods" />
                        <ChildLink href={route('admin.sliders.index')} iconName="slider" label="Sliders" path="/admin/sliders" />
                        {user?.role === 'admin' && (
                            <ChildLink href={route('admin.users.index')} iconName="users" label="Staff & Users" path="/admin/users" />
                        )}
                        <ChildLink href={route('admin.settings.index')} iconName="settings" label="Settings" path="/admin/settings" />
                    </Dropdown>
                </nav>

                {/* User footer */}
                {user && (
                    <div className="px-3 py-3 border-t" style={{ borderColor: 'var(--sidebar-border)' }}>
                        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
                            <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                                style={{ background: 'var(--accent)' }}
                            >
                                {user.name?.charAt(0).toUpperCase() || 'A'}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{user.name}</p>
                                <p className="text-[10px] capitalize truncate" style={{ color: 'var(--text-secondary)' }}>{user.role || 'Admin'}</p>
                            </div>
                            <Icon d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" className="w-3.5 h-3.5 opacity-30 group-hover:opacity-60 transition-opacity flex-shrink-0" />
                        </div>
                    </div>
                )}
            </aside>
        </>
    );
}