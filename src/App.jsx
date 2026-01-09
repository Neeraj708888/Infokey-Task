import React from 'react';
import Navbar from './component/Navbar';
import Sidebar from './component/Sidebar';
import Layout from './component/Layout';


function App() {
  return (
    <div className="h-screen flex flex-col">
      {/* Navbar using flex */}
      <Navbar />

      {/* Main layout using flex */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar with full viewport height */}
        <Sidebar />

        {/* Content area expands automatically */}
        <Layout />
      </div>
    </div>
  );
}

export default App;