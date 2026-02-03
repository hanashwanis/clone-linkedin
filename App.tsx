
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import RightSidebar from './components/RightSidebar';
import MessagingOverlay from './components/MessagingOverlay';
import CareerAIPanel from './components/CareerAIPanel';
import { User } from './types';

const currentUser: User = {
  id: 'me',
  name: 'Alex Rivera',
  headline: 'Senior Full Stack Engineer | React & AI Enthusiast',
  profilePic: 'https://picsum.photos/seed/alex/150/150',
  coverPhoto: 'https://picsum.photos/seed/cover/800/200',
  connections: 1248
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isAiPanelOpen, setIsAiPanelOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-6xl mx-auto pt-20 px-4 flex flex-col md:flex-row gap-6">
        {/* Left Sidebar */}
        <div className="w-full md:w-1/4 hidden md:block">
          <Sidebar user={currentUser} />
        </div>

        {/* Main Content Area */}
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          {activeTab === 'home' && <Feed user={currentUser} />}
          {activeTab === 'jobs' && (
             <div className="bg-white p-4 rounded-lg linkedin-shadow">
                <h2 className="text-xl font-bold mb-4">Recommended for you</h2>
                <p className="text-gray-500 italic">Job recommendations based on your profile...</p>
                <div className="mt-4 flex items-center justify-center p-20 border-2 border-dashed rounded-lg">
                  <span className="text-gray-400">Loading Career Opportunities...</span>
                </div>
             </div>
          )}
          {activeTab === 'network' && (
            <div className="bg-white p-4 rounded-lg linkedin-shadow">
               <h2 className="text-xl font-bold mb-4">Manage my network</h2>
               <div className="grid grid-cols-2 gap-4">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="border rounded-lg p-4 flex flex-col items-center">
                     <img src={`https://picsum.photos/seed/person${i}/80/80`} className="rounded-full mb-2" />
                     <span className="font-semibold">Professional {i}</span>
                     <span className="text-xs text-gray-500 text-center">Software Engineer at Tech Corp</span>
                     <button className="mt-4 px-4 py-1 border border-blue-600 text-blue-600 rounded-full font-semibold hover:bg-blue-50">Connect</button>
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="w-full md:w-1/4 hidden md:block">
          <RightSidebar />
        </div>
      </main>

      {/* Career AI Floating Button */}
      <button 
        onClick={() => setIsAiPanelOpen(true)}
        className="fixed bottom-6 right-6 bg-blue-700 text-white p-4 rounded-full shadow-2xl hover:bg-blue-800 transition-all transform hover:scale-110 flex items-center gap-2 z-50"
      >
        <i className="fas fa-robot text-xl"></i>
        <span className="font-semibold hidden sm:inline">Career AI</span>
      </button>

      {isAiPanelOpen && <CareerAIPanel onClose={() => setIsAiPanelOpen(false)} />}
      <MessagingOverlay />
    </div>
  );
};

export default App;
