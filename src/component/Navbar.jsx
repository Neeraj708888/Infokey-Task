import React from 'react';

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white shadow-md">
            {/* Left section */}
            <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold">Infokey</h1>

                {/* Here we can show Navbar Links */}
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