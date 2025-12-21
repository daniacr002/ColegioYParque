import React, { useState } from 'react';
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockUsers } from '../mock';
import { formatDistanceToNow } from 'date-fns';

const TweetCard = ({ tweet, onLike, onRetweet, onComment }) => {
  const navigate = useNavigate();
  const user = mockUsers.find(u => u.id === tweet.userId);
  const [isLiked, setIsLiked] = useState(false);
  const [isRetweeted, setIsRetweeted] = useState(false);
  const [likes, setLikes] = useState(tweet.likes);
  const [retweets, setRetweets] = useState(tweet.retweets);

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
    onLike?.(tweet.id);
  };

  const handleRetweet = (e) => {
    e.stopPropagation();
    setIsRetweeted(!isRetweeted);
    setRetweets(isRetweeted ? retweets - 1 : retweets + 1);
    onRetweet?.(tweet.id);
  };

  const handleComment = (e) => {
    e.stopPropagation();
    onComment?.(tweet.id);
  };

  const handleUserClick = (e) => {
    e.stopPropagation();
    navigate(`/profile/${user.username}`);
  };

  return (
    <div className="border-b border-gray-200 p-4 hover:bg-gray-50 cursor-pointer transition-colors">
      <div className="flex space-x-3">
        <img
          src={user?.avatar}
          alt={user?.displayName}
          className="w-12 h-12 rounded-full cursor-pointer hover:opacity-90 transition-opacity"
          onClick={handleUserClick}
        />
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-1">
              <span
                className="font-bold hover:underline cursor-pointer"
                onClick={handleUserClick}
              >
                {user?.displayName}
              </span>
              {user?.verified && (
                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
              <span className="text-gray-500">@{user?.username}</span>
              <span className="text-gray-500">·</span>
              <span className="text-gray-500 text-sm">
                {formatDistanceToNow(new Date(tweet.timestamp), { addSuffix: true })}
              </span>
            </div>
            <button className="text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-full p-1 transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          <p className="mt-2 text-gray-900 whitespace-pre-wrap">{tweet.content}</p>

          {tweet.image && (
            <img
              src={tweet.image}
              alt="Tweet content"
              className="mt-3 rounded-2xl w-full max-h-96 object-cover border border-gray-200"
            />
          )}

          <div className="flex items-center justify-between mt-3 max-w-md">
            <button
              onClick={handleComment}
              className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-full px-3 py-2 transition-colors group"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="text-sm">{tweet.comments}</span>
            </button>

            <button
              onClick={handleRetweet}
              className={`flex items-center space-x-2 hover:bg-green-50 rounded-full px-3 py-2 transition-colors group ${
                isRetweeted ? 'text-green-500' : 'text-gray-500 hover:text-green-500'
              }`}
            >
              <Repeat2 className="w-5 h-5" />
              <span className="text-sm">{retweets}</span>
            </button>

            <button
              onClick={handleLike}
              className={`flex items-center space-x-2 hover:bg-red-50 rounded-full px-3 py-2 transition-colors group ${
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm">{likes}</span>
            </button>

            <button className="text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-full p-2 transition-colors">
              <Share className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TweetCard;