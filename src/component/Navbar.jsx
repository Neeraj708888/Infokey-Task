import React from 'react';

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white shadow-md">
            {/* Left section */}
            <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold">Infokey</h1>
                <div className="hidden md:flex space-x-4">
                    <a href="#" className="hover:text-blue-200">Home</a>
                    <a href="#" className="hover:text-blue-200">Dashboard</a>
                    <a href="#" className="hover:text-blue-200">Projects</a>
                </div>
            </div>

            {/* Right section */}
            {/* <div className="flex items-center space-x-4">
                <button className="hover:bg-blue-700 px-3 py-1 rounded">Notifications</button>
                <div className="w-8 h-8 bg-blue-400 rounded-full"></div>
            </div> */}
        </nav>
    );
};

export default Navbar;