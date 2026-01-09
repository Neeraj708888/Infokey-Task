import React from 'react';

const Sidebar = () => {
    const menuItems = [
        { id: 1, label: 'Dashboard', icon: '📊' },
        { id: 2, label: 'Analytics', icon: '📈' },
        { id: 3, label: 'Users', icon: '👥' },
        { id: 4, label: 'Settings', icon: '⚙️' },
        { id: 5, label: 'Messages', icon: '💬' },
        { id: 6, label: 'Files', icon: '📁' },
    ];

    return (
        <aside className="w-64 bg-gray-800 text-white flex flex-col min-h-screen">
            <div className="p-6">
                <h2 className="text-lg font-semibold">Main Menu</h2>
            </div>

            <nav className="flex-1 px-4">
                <ul className="space-y-2">
                    {menuItems.map((item) => (
                        <li key={item.id}>
                            <a
                                href="#"
                                className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span>{item.label}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-4 border-t border-gray-700">
                <div className="flex items-center space-x-3 px-4 py-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full"></div>
                    <div>
                        <p className="font-medium">John Doe</p>
                        <p className="text-sm text-gray-400">Admin</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;