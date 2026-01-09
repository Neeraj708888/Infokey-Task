import React from 'react';

const Layout = () => {

    // Let Suppose we have Backend Response
    const cards = [
        { id: 1, title: 'Revenue', value: '$54,234', change: '+12.5%' },
        { id: 2, title: 'Users', value: '8,549', change: '+5.2%' },
        { id: 3, title: 'Conversion', value: '3.42%', change: '-0.7%' },
        { id: 4, title: 'Sessions', value: '24,891', change: '+18.3%' },
    ];

    return (
        <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
                <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

                {/* Here We can Show the Card details using Backend Data */}
                {cards.map((card) => (
                    <div key={card.id} className="bg-white p-6 rounded-xl shadow-sm border">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-500 text-sm">{card.title}</p>
                                <p className="text-2xl font-bold mt-2">{card.value}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm ${card.change.startsWith('+')
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                                }`}>
                                {card.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Content Area */}
            <div className="bg-white p-6 rounded-xl shadow-sm border">
                <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
                <div className="space-y-4">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <span className="text-blue-600">📊</span>
                                </div>
                                <div>
                                    <p className="font-medium">Project {item} updated</p>
                                    <p className="text-gray-500 text-sm">
                                        {new Date().toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <button className="text-blue-600 hover:text-blue-800">View</button>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default Layout;