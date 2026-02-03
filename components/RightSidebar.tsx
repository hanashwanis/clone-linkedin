
import React from 'react';

const RightSidebar: React.FC = () => {
  return (
    <div className="flex flex-col gap-2">
      <div className="bg-white rounded-lg p-3 linkedin-shadow">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-gray-700">LinkedIn News</h2>
          <i className="fas fa-circle-info text-xs"></i>
        </div>
        <ul className="flex flex-col gap-3">
          {[
            { title: 'The state of remote work', time: '1d ago', readers: '14,321' },
            { title: 'AI skills in high demand', time: '4h ago', readers: '5,021' },
            { title: 'New trends in Fintech', time: '12h ago', readers: '2,932' },
            { title: 'Hiring heats up in Tech', time: '2d ago', readers: '8,421' }
          ].map((news, idx) => (
            <li key={idx} className="cursor-pointer group">
              <div className="flex items-start gap-2">
                <i className="fas fa-circle text-[6px] mt-2 text-gray-400"></i>
                <div>
                  <h4 className="text-xs font-bold group-hover:underline leading-tight">{news.title}</h4>
                  <p className="text-[10px] text-gray-500">{news.time} • {news.readers} readers</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <button className="text-gray-500 font-bold text-xs mt-3 flex items-center gap-1 hover:bg-gray-100 p-1 rounded">
          Show more <i className="fas fa-chevron-down text-[10px]"></i>
        </button>
      </div>

      <div className="sticky top-20 flex flex-col gap-2">
        <div className="bg-white rounded-lg p-3 linkedin-shadow flex flex-col items-center">
            <span className="text-[10px] text-gray-500 self-end">Ad <i className="fas fa-ellipsis"></i></span>
            <p className="text-xs text-center text-gray-500 mt-1">Unlock your full potential with Premium</p>
            <div className="flex items-center gap-4 mt-4 mb-4">
              <img src="https://picsum.photos/seed/alex/64/64" className="w-16 h-16 rounded-full" />
              <img src="https://picsum.photos/seed/premium/64/64" className="w-16 h-16 rounded" />
            </div>
            <p className="text-sm font-semibold text-center px-4">See who's viewed your profile in the last 90 days</p>
            <button className="mt-4 px-6 py-1.5 border border-blue-600 text-blue-600 rounded-full font-bold hover:bg-blue-50 transition-colors">Try for free</button>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 p-2 mt-2">
          {['About', 'Accessibility', 'Help Center', 'Privacy & Terms', 'Ad Choices', 'Advertising', 'Business Services', 'Get the LinkedIn app', 'More'].map(link => (
            <span key={link} className="text-[11px] text-gray-500 hover:text-blue-600 hover:underline cursor-pointer">{link}</span>
          ))}
          <div className="w-full flex justify-center items-center gap-1 mt-2 text-[11px] font-bold">
            <span className="text-blue-600">LinkedIn</span>
            <span className="text-gray-500">Corporation © 2024</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
