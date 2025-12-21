import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { mockTweets, mockTrending } from '../mock';
import TweetCard from '../components/TweetCard';

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('forYou');

  const tabs = [
    { id: 'forYou', label: 'For you' },
    { id: 'trending', label: 'Trending' },
    { id: 'news', label: 'News' },
    { id: 'sports', label: 'Sports' },
    { id: 'entertainment', label: 'Entertainment' }
  ];

  return (
    <div className="min-h-screen">
      {/* Header with Search */}
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200">
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-4 top-3 w-5 h-5 text-gray-500" />
            <Input
              type="text"
              placeholder="Search Twitter"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 py-3 bg-gray-100 border-none rounded-full focus:bg-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-6 py-4 font-semibold hover:bg-gray-50 transition-colors relative ${
                activeTab === tab.id ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div>
        {activeTab === 'trending' ? (
          <div className="divide-y divide-gray-200">
            {mockTrending.map((trend) => (
              <div
                key={trend.id}
                className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <p className="text-xs text-gray-500">{trend.category} · Trending</p>
                <p className="font-bold mt-1">{trend.topic}</p>
                <p className="text-sm text-gray-500 mt-1">{trend.tweets} Tweets</p>
              </div>
            ))}
          </div>
        ) : (
          <div>
            {mockTweets.map((tweet) => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;