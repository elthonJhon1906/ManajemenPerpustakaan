import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* SIDEBAR */}
            <aside className={`bg-white border-r border-gray-200 ${sidebarOpen ? 'w-64' : 'w-20'} flex flex-col transition-all`}>
                <div className="flex items-center justify-center h-16 font-extrabold uppercase border-b">
                    admin
                </div>

                <nav className="flex-1 mt-4">
                    <NavLink
                        href={route('dashboard')}
                        active={route().current('dashboard')}
                        className={({ isActive }) =>
                            `block px-4 py-3 w-full text-sm font-medium transition ${
                                isActive
                                    ? 'bg-blue-50 1 text-[#19183B] border-[#708993]'
                                    : 'text-gray-700 hover:bg-[#E7F2EF] hover:text-gray-900'
                            }`
                        }
                    >
                        Dashboard
                    </NavLink>

                </nav>
            </aside>

            {/* MAIN AREA */}
            <div className="flex flex-col flex-1">
                {/* NAVBAR ATAS */}
                <nav className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200">
                    <div></div> {/* Kosong, bisa diisi tombol menu nanti */}
                    <div className="relative">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button
                                    type="button"
                                    className="inline-flex items-center px-3 py-2 text-sm font-medium leading-4 text-gray-600 bg-white border border-transparent rounded-md hover:text-gray-800 focus:outline-none"
                                >
                                    {user.name}
                                    <svg
                                        className="w-4 h-4 ml-2"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            </Dropdown.Trigger>

                            <Dropdown.Content align="right" width="48">
                                <Dropdown.Link href={route('profile.edit')}>
                                    Profile
                                </Dropdown.Link>
                                <Dropdown.Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                >
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </nav>

                {/* HEADER */}


                {/* CONTENT */}
                <main className="flex-1 p-6">{children}</main>
            </div>
        </div>
    );
}
