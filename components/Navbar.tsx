
import React from 'react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: 'fa-house' },
    { id: 'network', label: 'My Network', icon: 'fa-user-group' },
    { id: 'jobs', label: 'Jobs', icon: 'fa-briefcase' },
    { id: 'messaging', label: 'Messaging', icon: 'fa-comment-dots' },
    { id: 'notifications', label: 'Notifications', icon: 'fa-bell' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white z-40 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2 flex-grow sm:flex-grow-0">
          <i className="fab fa-linkedin text-blue-600 text-4xl cursor-pointer"></i>
          <div className="relative flex-grow sm:w-64 max-w-xs">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"></i>
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-blue-50 border-none rounded py-1.5 pl-10 pr-4 focus:ring-2 focus:ring-blue-600 outline-none text-sm"
            />
          </div>
        </div>

        <div className="flex items-center h-full">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center px-4 h-full border-b-2 transition-colors ${
                activeTab === item.id 
                  ? 'border-black text-black' 
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              <i className={`fas ${item.icon} text-lg mb-1`}></i>
              <span className="text-[10px] hidden md:block">{item.label}</span>
            </button>
          ))}
          <div className="hidden sm:flex flex-col items-center px-4 border-l border-gray-200 ml-2">
            <img src="https://picsum.photos/seed/alex/32/32" className="rounded-full w-6 h-6 mb-1" />
            <span className="text-[10px] text-gray-500">Me <i className="fas fa-caret-down"></i></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
