import React from 'react';
import { Search } from 'lucide-react';
import { Input } from './ui/input';
import { mockTrending, mockUsers } from '../mock';

const TrendingPanel = () => {
  return (
    <div className="sticky top-0 space-y-4">
      {/* Search Box */}
      <div className="relative">
        <Search className="absolute left-4 top-3 w-5 h-5 text-gray-500" />
        <Input
          type="text"
          placeholder="Search Twitter"
          className="w-full pl-12 py-3 bg-gray-100 border-none rounded-full focus:bg-white focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Trends for you */}
      <div className="bg-gray-50 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Trends for you</h2>
        </div>
        <div>
          {mockTrending.map((trend) => (
            <div
              key={trend.id}
              className="p-4 hover:bg-gray-100 cursor-pointer transition-colors border-b border-gray-200 last:border-b-0"
            >
              <p className="text-xs text-gray-500">{trend.category} · Trending</p>
              <p className="font-bold text-sm mt-1">{trend.topic}</p>
              <p className="text-xs text-gray-500 mt-1">{trend.tweets} Tweets</p>
            </div>
          ))}
        </div>
      </div>

      {/* Who to follow */}
      <div className="bg-gray-50 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold">Who to follow</h2>
        </div>
        <div>
          {mockUsers.slice(1, 4).map((user) => (
            <div
              key={user.id}
              className="p-4 hover:bg-gray-100 transition-colors border-b border-gray-200 last:border-b-0 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <img
                  src={user.avatar}
                  alt={user.displayName}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-bold text-sm flex items-center">
                    {user.displayName}
                    {user.verified && (
                      <svg className="w-4 h-4 ml-1 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </p>
                  <p className="text-sm text-gray-500">@{user.username}</p>
                </div>
              </div>
              <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-800 transition-colors">
                Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingPanel;