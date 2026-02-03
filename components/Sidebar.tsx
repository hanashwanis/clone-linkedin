
import React from 'react';
import { User } from '../types';

interface SidebarProps {
  user: User;
}

const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  return (
    <div className="flex flex-col gap-2">
      <div className="bg-white rounded-lg overflow-hidden linkedin-shadow">
        <div className="h-14 bg-gray-400 relative">
          <img src={user.coverPhoto} className="w-full h-full object-cover" />
        </div>
        <div className="flex flex-col items-center -mt-8 pb-4 border-b border-gray-200">
          <img src={user.profilePic} className="w-16 h-16 rounded-full border-2 border-white bg-white mb-4" />
          <h1 className="font-bold text-lg hover:underline cursor-pointer">{user.name}</h1>
          <p className="text-xs text-gray-500 text-center px-4 mt-1">{user.headline}</p>
        </div>
        <div className="p-3 border-b border-gray-200 hover:bg-gray-100 cursor-pointer">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-gray-500">Connections</span>
            <span className="text-blue-600">{user.connections}</span>
          </div>
          <span className="text-xs font-bold text-gray-800">Grow your network</span>
        </div>
        <div className="p-3 hover:bg-gray-100 cursor-pointer rounded-b-lg">
          <p className="text-xs text-gray-500">Access exclusive tools & insights</p>
          <div className="flex items-center gap-1 mt-1">
            <i className="fas fa-square text-yellow-500 text-[10px]"></i>
            <span className="text-xs font-bold underline">Try Premium for $0</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-3 linkedin-shadow sticky top-20">
        <h3 className="text-xs font-semibold mb-3">Recent</h3>
        <div className="flex flex-col gap-2">
          {['#reactjs', '#generativeai', 'Full Stack Meetup'].map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:bg-gray-100 p-1 rounded cursor-pointer">
              <span>{item.startsWith('#') ? '#' : <i className="fas fa-users"></i>}</span>
              <span>{item.replace('#', '')}</span>
            </div>
          ))}
        </div>
        <button className="w-full text-center text-blue-600 font-bold text-xs mt-4 hover:underline">Discover more</button>
      </div>
    </div>
  );
};

export default Sidebar;
