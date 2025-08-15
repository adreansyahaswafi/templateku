'use client';

import { useState, useEffect } from 'react';
import {
    Home,
    User,
    Settings,
    FileText,
    BarChart3,
    Mail,
    Calendar,
    HelpCircle,
    // ChevronLeft,
    ChevronRight,
    // LogOut,
    Menu,
    X,
    ChevronLeft,
    KeyboardIcon,
    TableCellsMerge
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SidebarComponentProps {
    onMenuItemClick?: (item: string) => void;
    setbgCollapse?: any;
    bgCollapse: boolean;
}

const SidebarComponent: React.FC<SidebarComponentProps> = ({ onMenuItemClick, setbgCollapse, bgCollapse }) => {
    const [collapsed, setCollapsed] = useState(true);
    const [activeItem, setActiveItem] = useState('dashboard');
    const [documentsOpen, setDocumentsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const router = useRouter();

    // Check if mobile view
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
            if (window.innerWidth < 768) {
                setCollapsed(true);
            }
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleMenuItemClick = (item: string) => {
        router.push(item)
        setActiveItem(item);
        onMenuItemClick?.(item);
        if (isMobile) {
            setMobileMenuOpen(false);
        }
    };

    const menuItems = [
        { key: 'dashboard', label: 'Dashboard', icon: Home },
        { key: 'analytics', label: 'Analytics', icon: BarChart3 },
        { key: 'forms', label: 'Forms', icon: KeyboardIcon },
        { key: 'table', label: 'Table', icon: TableCellsMerge },
        { key: 'calendar', label: 'Calendar', icon: Calendar },
        { key: 'messages', label: 'Messages', icon: Mail },
    ];

    const documentItems = [
        { key: 'invoices', label: 'Invoices' },
        { key: 'reports', label: 'Reports' },
        { key: 'contracts', label: 'Contracts' },
    ];

    const accountItems = [
        { key: 'profile', label: 'Profile', icon: User },
        { key: 'settings', label: 'Settings', icon: Settings },
        { key: 'help', label: 'Help', icon: HelpCircle },
    ];

    const MenuItem = ({ item, onClick, isActive, isSubItem = false }: any) => {
        const IconComponent = item.icon;
        return (
            <button
                onClick={() => onClick(item.key)}
                className={`
                    w-full flex items-center rounded-xl transition-all duration-200 group
                    ${isActive
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25'
                        : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                    }
                    ${isSubItem ? 'ml-3 py-2 px-3 text-sm gap-2' : 'py-2.5 px-3 gap-2'}
                    ${collapsed && !isMobile ? 'justify-center px-2' : ''}
                `}
            >
                {IconComponent && (
                    <IconComponent className={`
                        ${isSubItem ? 'w-4 h-4' : 'w-5 h-5'} 
                        ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}
                        transition-colors duration-200 flex-shrink-0
                    `} />
                )}
                {(!collapsed || isMobile) && (
                    <span className={`font-medium ${isSubItem ? 'text-sm' : 'text-sm'} truncate`}>
                        {item.label}
                    </span>
                )}
                {isActive && (!collapsed || isMobile) && (
                    <div className="ml-auto w-2 h-2 bg-white rounded-full opacity-75 flex-shrink-0"></div>
                )}
            </button>
        );
    };

    const SidebarContent = () => (
        <div className="h-auto w-full relative flex flex-col bg-gradient-to-b rounded-2xl from-gray-900 to-gray-800 text-white">
            {/* Header */}
            <div className="absolute right-[-14px] p-1 top-[-28px] bg-gradient-to-r from-sky-900 via-cyan-500 to-slate-900 border rounded-full">
                <div className="flex items-center justify-between">
                    {!isMobile && (
                        <button
                            onClick={() => {
                                setCollapsed(!collapsed)
                                setbgCollapse(!bgCollapse)
                            }}
                            className="p-2 rounded-lg cursor-pointer hover:bg-transparent transition-colors duration-200"
                        >
                            {collapsed ? (
                                <ChevronRight className="w-5 h-5 text-white font-bold" />
                            ) : (
                                <ChevronLeft className="w-5 h-5 text-white font-bold" />
                            )}
                        </button>
                    )}
                    {isMobile && (
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            className="p-2 rounded-lg cursor-pointer hover:bg-gray-700/50 transition-colors duration-200 md:hidden"
                        >
                            <X className="w-5 h-5 text-gray-400" />
                        </button>
                    )}
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2 rounded-2xl">
                {/* Main Navigation */}
                <div className="space-y-1">
                    {(!collapsed || isMobile) && (
                        <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Main Navigation
                        </h3>
                    )}
                    {menuItems.map((item) => (
                        <MenuItem
                            key={item.key}
                            item={item}
                            onClick={handleMenuItemClick}
                            isActive={activeItem === item.key}
                        />
                    ))}
                </div>

                {/* Documents Section */}
                <div className="space-y-1 pt-4">
                    <button
                        onClick={() => setDocumentsOpen(!documentsOpen)}
                        className={`
                            w-full flex items-center rounded-xl transition-all duration-200 group
                            text-gray-300 hover:bg-gray-700/50 hover:text-white py-2.5 px-3 gap-2
                            ${collapsed && !isMobile ? 'justify-center px-2' : ''}
                        `}
                    >
                        <FileText className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-200 flex-shrink-0" />
                        {(!collapsed || isMobile) && (
                            <>
                                <span className="font-medium text-sm truncate">Documents</span>
                                <ChevronRight className={`
                                    w-4 h-4 ml-auto transition-transform duration-200 flex-shrink-0
                                    ${documentsOpen ? 'rotate-90' : ''}
                                `} />
                            </>
                        )}
                    </button>

                    {documentsOpen && (!collapsed || isMobile) && (
                        <div className="space-y-1 ml-2 animate-in slide-in-from-top-1 duration-200">
                            {documentItems.map((item) => (
                                <MenuItem
                                    key={item.key}
                                    item={item}
                                    onClick={handleMenuItemClick}
                                    isActive={activeItem === item.key}
                                    isSubItem={true}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Account Section */}
                <div className="space-y-1 pt-6">
                    {(!collapsed || isMobile) && (
                        <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Account
                        </h3>
                    )}
                    {accountItems.map((item) => (
                        <MenuItem
                            key={item.key}
                            item={item}
                            onClick={handleMenuItemClick}
                            isActive={activeItem === item.key}
                        />
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Menu Button */}
            {isMobile && (
                <button
                    onClick={() => setMobileMenuOpen(true)}
                    className="md:hidden fixed top-4 left-4 z-50 p-3 bg-gray-900 text-white rounded-xl shadow-lg hover:bg-gray-800 transition-colors duration-200"
                >
                    <Menu className="w-6 h-6" />
                </button>
            )}

            {/* Mobile Overlay */}
            {isMobile && mobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`relative rounded-2xl
                ${isMobile
                    ? `fixed left-0 top-0 h-auto w-64 z-50 transform transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                    }`
                    : `relative h-auto transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'
                    }`
                }
                shadow-2xl
            `}>
                <SidebarContent />
            </div>
        </>
    );
};

export default SidebarComponent;