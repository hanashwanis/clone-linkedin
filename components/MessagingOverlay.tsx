
import React, { useState } from 'react';

const MessagingOverlay: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`fixed bottom-0 right-1/4 translate-x-1/2 w-72 bg-white rounded-t-lg shadow-2xl z-50 transition-all duration-300 ${isOpen ? 'h-96' : 'h-12'}`}>
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="h-12 flex items-center justify-between px-3 cursor-pointer border-b hover:bg-gray-50"
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <img src="https://picsum.photos/seed/alex/32/32" className="w-8 h-8 rounded-full" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <span className="font-bold text-sm">Messaging</span>
        </div>
        <div className="flex items-center gap-3 text-gray-500">
          <i className="fas fa-ellipsis"></i>
          <i className="fas fa-pen-to-square"></i>
          <i className={`fas ${isOpen ? 'fa-chevron-down' : 'fa-chevron-up'}`}></i>
        </div>
      </div>

      {isOpen && (
        <div className="flex flex-col h-full bg-white">
          <div className="p-2 border-b">
            <div className="relative">
              <i className="fas fa-search absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
              <input 
                type="text" 
                placeholder="Search messages" 
                className="w-full bg-blue-50 rounded pl-7 pr-2 py-1 text-xs outline-none focus:ring-1 focus:ring-blue-600"
              />
            </div>
          </div>
          <div className="flex-grow overflow-y-auto">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="flex items-center gap-2 p-3 hover:bg-gray-100 cursor-pointer transition-colors border-b border-gray-50">
                <img src={`https://picsum.photos/seed/p${i}/40/40`} className="w-10 h-10 rounded-full" />
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between">
                    <h4 className="font-semibold text-sm truncate">User {i}</h4>
                    <span className="text-[10px] text-gray-500">Dec {i+10}</span>
                  </div>
                  <p className="text-xs text-gray-500 truncate">Hey, I saw your recent post about AI...</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MessagingOverlay;
