'use client';

import { useState } from 'react';
import {
    Bell,
    Menu,
    X,
    User,
    Settings,
    LogOut,
    ChevronDown,
    MessageCircle,
    // Shield
} from 'lucide-react';
import Image from 'next/image';
import Logo from '../../../public/assets/images/logo.png';


const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const toggleProfileDropdown = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    const toggleNotificationDropdown = () => {
        setIsNotificationDropdownOpen(!isNotificationDropdownOpen);
    };

    const notifications = [
        { id: 1, title: "New user registered", time: "2 min ago", type: "user" },
        { id: 2, title: "Server maintenance scheduled", time: "1 hour ago", type: "system" },
        { id: 3, title: "Security alert detected", time: "3 hours ago", type: "security" }
    ];

    return (
        <header className="inset-0 bg-gradient-to-r from-slate-900 via-[#1D2B88] to-slate-900 shadow-lg border-b border-transparent sticky top-0 z-50">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">

                    {/* Left Section - Logo and Mobile Menu */}
                    <div className="flex items-center">
                        <button
                            onClick={toggleMobileMenu}
                            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>

                        <div className="flex items-center ml-2 lg:ml-0">
                            <div className="flex-shrink-0 flex items-center">
                                {/* <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center"> */}
                                    {/* <Shield className="h-5 w-5 text-white" /> */}
                                    <Image src={Logo} alt="Kondre Admin Logo" width={120} height={120} />
                                {/* </div> */}
                            </div>
                        </div>
                    </div>

                    {/* Right Section - Notifications, Messages, Profile */}
                    <div className="flex items-center space-x-4">
                        {/* Messages */}
                        <button className="p-3 rounded-2xl text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-cyan-700 transition-all duration-300 transform hover:scale-110 active:scale-95 relative">
                            <MessageCircle className="h-6 w-6" />
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                                <span className="text-xs font-bold text-white">3</span>
                            </div>
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full animate-ping opacity-75"></div>
                        </button>

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                type='button'
                                onClick={toggleNotificationDropdown}
                                className="p-3 rounded-2xl text-white/80 hover:text-white hover:bg-white/10 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-cyan-700 transition-all duration-300 transform hover:scale-110 active:scale-95 relative group"
                            >
                                <Bell className={`h-6 w-6 transition-all duration-300 ${isNotificationDropdownOpen ? 'rotate-12' : ''}`} />
                                <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                                    <span className="text-xs font-bold text-white">{notifications.length}</span>
                                </div>
                                <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-400 rounded-full animate-pulse opacity-75"></div>
                            </button>

                            {/* Notifications Dropdown */}
                            {isNotificationDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg ring-1 transform transition-all">
                                    <div className="p-4 border-b border-gray-200">
                                        <h3 className="text-lg font-medium text-gray-900">Notifications</h3>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto">
                                        {notifications.map((notification) => (
                                            <div key={notification.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                                                <div className="flex items-start">
                                                    <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${notification.type === 'security' ? 'bg-red-500' :
                                                        notification.type === 'system' ? 'bg-yellow-500' :
                                                            'bg-blue-500'
                                                        }`}></div>
                                                    <div className="ml-3 flex-1">
                                                        <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                                                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-3 border-t border-gray-200">
                                        <button className="w-full text-center text-sm text-blue-600 hover:text-blue-500 font-medium">
                                            View all notifications
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={toggleProfileDropdown}
                                className="flex items-center space-x-3 p-2 rounded-md hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                            >
                                <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-sky-600 rounded-full flex items-center justify-center">
                                    <User className="h-4 w-4 text-white" />
                                </div>
                                <div className="hidden sm:block text-left">
                                    <p className="text-sm font-medium ">John Admin</p>
                                    <p className="text-xs">Super Admin</p>
                                </div>
                                <ChevronDown className="h-4 w-4 text-gray-400" />
                            </button>

                            {/* Profile Dropdown Menu */}
                            {isProfileDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg ring-1 transform transition-all">
                                    <div className="py-1">
                                        <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                            <User className="h-4 w-4 mr-3" />
                                            Profile
                                        </a>
                                        <a href="#" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                                            <Settings className="h-4 w-4 mr-3" />
                                            Settings
                                        </a>
                                        <div className="border-t border-gray-100"></div>
                                        <a href="#" className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                                            <LogOut className="h-4 w-4 mr-3" />
                                            Sign out
                                        </a>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;