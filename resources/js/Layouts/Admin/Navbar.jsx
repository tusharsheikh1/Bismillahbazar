import Dropdown from '@/Components/Dropdown';
import { Link } from '@inertiajs/react';

export default function Navbar({ user, toggleSidebar }) {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6 lg:px-8 z-30">
            
            {/* Left Side: Toggle & Title */}
            <div className="flex items-center flex-1 min-w-0">
                <button
                    onClick={toggleSidebar}
                    className="mr-3 p-2 -ml-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 rounded-lg focus:outline-none lg:hidden flex-shrink-0 transition-colors"
                    aria-label="Toggle Sidebar"
                >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
                <h2 className="text-lg sm:text-xl font-bold leading-tight text-gray-800 truncate">
                    Admin Console
                </h2>
            </div>

            {/* Right Side: Links & Profile */}
            <div className="flex items-center gap-1 sm:gap-3 flex-shrink-0">
                <Link
                    href={route('home')}
                    className="inline-flex items-center justify-center rounded-lg border border-transparent p-2 sm:px-3 sm:py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none"
                    title="Go to Storefront"
                >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7m-9 2v8m4-8v8m-4 0h4m5-6v6a1 1 0 01-1 1H6a1 1 0 01-1-1v-6" />
                    </svg>
                    <span className="ml-2 hidden sm:inline-block">Store</span>
                </Link>

                <div className="relative ml-1">
                    <Dropdown>
                        <Dropdown.Trigger>
                            <span className="inline-flex rounded-md">
                                <button
                                    type="button"
                                    className="inline-flex items-center rounded-lg border border-gray-100 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                >
                                    {/* Truncate name on mobile to prevent layout breaking */}
                                    <span className="truncate max-w-[80px] sm:max-w-[150px]">
                                        {user?.name || 'Admin'}
                                    </span>
                                    <svg className="-me-0.5 ms-2 h-4 w-4 text-gray-400 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </span>
                        </Dropdown.Trigger>

                        <Dropdown.Content align="right" width="48">
                            <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                            <Dropdown.Link href={route('logout')} method="post" as="button">Log Out</Dropdown.Link>
                        </Dropdown.Content>
                    </Dropdown>
                </div>
            </div>
        </header>
    );
}