
import React, { useState } from 'react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white rounded-lg linkedin-shadow overflow-hidden">
      <div className="p-3 flex items-start gap-2">
        <img src={post.author.profilePic} className="w-12 h-12 rounded-full cursor-pointer" />
        <div className="flex-grow">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-sm hover:text-blue-600 hover:underline cursor-pointer">{post.author.name}</h3>
              <p className="text-[10px] text-gray-500 leading-tight">{post.author.headline}</p>
              <p className="text-[10px] text-gray-500">{post.timestamp} • <i className="fas fa-earth-americas"></i></p>
            </div>
            <button className="text-gray-500 hover:bg-gray-100 w-8 h-8 rounded-full"><i className="fas fa-ellipsis"></i></button>
          </div>
        </div>
      </div>

      <div className="px-3 pb-3 text-sm text-gray-800 whitespace-pre-wrap">
        {post.content}
      </div>

      {post.image && (
        <img src={post.image} className="w-full h-auto" />
      )}

      <div className="px-3 py-1.5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <div className="flex -space-x-1">
             <span className="bg-blue-100 text-blue-600 w-4 h-4 rounded-full flex items-center justify-center text-[8px]"><i className="fas fa-thumbs-up"></i></span>
             <span className="bg-red-100 text-red-600 w-4 h-4 rounded-full flex items-center justify-center text-[8px]"><i className="fas fa-heart"></i></span>
          </div>
          <span className="text-[10px] text-gray-500">{post.likes + (liked ? 1 : 0)}</span>
        </div>
        <div className="flex gap-2 text-[10px] text-gray-500">
          <span>{post.comments} comments</span>
          <span>{post.shares} shares</span>
        </div>
      </div>

      <div className="flex items-center justify-around py-1">
        <button 
          onClick={() => setLiked(!liked)}
          className={`flex items-center gap-2 py-2 px-3 rounded hover:bg-gray-100 transition-colors font-semibold text-sm ${liked ? 'text-blue-600' : 'text-gray-500'}`}
        >
          <i className={`${liked ? 'fas' : 'far'} fa-thumbs-up`}></i> <span>Like</span>
        </button>
        <button className="flex items-center gap-2 py-2 px-3 rounded hover:bg-gray-100 text-gray-500 transition-colors font-semibold text-sm">
          <i className="far fa-comment-dots"></i> <span>Comment</span>
        </button>
        <button className="flex items-center gap-2 py-2 px-3 rounded hover:bg-gray-100 text-gray-500 transition-colors font-semibold text-sm">
          <i className="fas fa-repeat"></i> <span>Repost</span>
        </button>
        <button className="flex items-center gap-2 py-2 px-3 rounded hover:bg-gray-100 text-gray-500 transition-colors font-semibold text-sm">
          <i className="fas fa-paper-plane"></i> <span>Send</span>
        </button>
      </div>
    </div>
  );
};

export default PostCard;
