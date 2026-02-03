
import React, { useState } from 'react';
import { User, Post } from '../types';
import PostCard from './PostCard';
import { generatePostDraft } from '../services/geminiService';

interface FeedProps {
  user: User;
}

const Feed: React.FC<FeedProps> = ({ user }) => {
  const [postInput, setPostInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      author: {
        id: '2',
        name: 'Sarah Chen',
        headline: 'AI Research Lead at Tech Giants',
        profilePic: 'https://picsum.photos/seed/sarah/150/150',
        connections: 500
      },
      content: 'I am thrilled to announce that our new AI models are showing incredible reasoning capabilities! The future of software engineering is fundamentally changing. #AI #TechFuture',
      timestamp: '2h',
      likes: 124,
      comments: 18,
      shares: 5,
      image: 'https://picsum.photos/seed/tech/800/400'
    },
    {
      id: '2',
      author: {
        id: '3',
        name: 'Michael Scott',
        headline: 'Regional Manager at Dunder Mifflin',
        profilePic: 'https://picsum.photos/seed/michael/150/150',
        connections: 80
      },
      content: "Would I rather be feared or loved? Easy. Both. I want people to be afraid of how much they love me.",
      timestamp: '5h',
      likes: 54,
      comments: 3,
      shares: 0
    }
  ]);

  const handlePost = () => {
    if (!postInput.trim()) return;
    const newPost: Post = {
      id: Date.now().toString(),
      author: user,
      content: postInput,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      shares: 0
    };
    setPosts([newPost, ...posts]);
    setPostInput('');
  };

  const handleAiDraft = async () => {
    if (!postInput.trim()) {
      alert("Please enter a topic first!");
      return;
    }
    setIsGenerating(true);
    const draft = await generatePostDraft(postInput);
    setPostInput(draft);
    setIsGenerating(false);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="bg-white rounded-lg p-3 linkedin-shadow flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <img src={user.profilePic} className="w-12 h-12 rounded-full" />
          <button 
            onClick={() => {}} 
            className="flex-grow text-left border border-gray-300 rounded-full px-4 py-3 text-gray-500 font-semibold hover:bg-gray-100 transition-colors"
          >
            Start a post
          </button>
        </div>
        
        <div className="relative mt-2">
          <textarea
            value={postInput}
            onChange={(e) => setPostInput(e.target.value)}
            placeholder="What's on your mind? (Or type a topic and click 'AI Draft')"
            className="w-full border rounded-lg p-3 min-h-[100px] outline-none focus:ring-1 focus:ring-blue-600"
          />
          <div className="flex justify-between items-center mt-2">
            <div className="flex gap-4">
              <button className="text-blue-600 hover:bg-blue-50 p-2 rounded flex items-center gap-2 text-sm font-semibold">
                <i className="fas fa-image"></i> Media
              </button>
              <button className="text-orange-600 hover:bg-orange-50 p-2 rounded flex items-center gap-2 text-sm font-semibold">
                <i className="fas fa-calendar-day"></i> Event
              </button>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handleAiDraft}
                disabled={isGenerating}
                className={`px-4 py-1.5 rounded-full font-semibold flex items-center gap-2 ${
                  isGenerating ? 'bg-gray-100 text-gray-400' : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                }`}
              >
                <i className={`fas ${isGenerating ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'}`}></i>
                AI Draft
              </button>
              <button 
                onClick={handlePost}
                disabled={!postInput.trim()}
                className={`px-4 py-1.5 rounded-full font-semibold ${
                  !postInput.trim() ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <hr className="flex-grow border-gray-300" />
        <span className="text-xs text-gray-500">Sort by: <span className="text-black font-bold">Top <i className="fas fa-caret-down"></i></span></span>
      </div>

      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

export default Feed;
