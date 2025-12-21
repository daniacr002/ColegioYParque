import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockUsers, mockTweets } from '../mock';
import TweetCard from '../components/TweetCard';
import { Button } from '../components/ui/button';
import { format } from 'date-fns';

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const user = mockUsers.find(u => u.username === username);
  const userTweets = mockTweets.filter(t => t.userId === user?.id);
  const [isFollowing, setIsFollowing] = useState(false);

  if (!user) {
    return <div className="p-4">User not found</div>;
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white bg-opacity-90 backdrop-blur-sm border-b border-gray-200">
        <div className="flex items-center space-x-8 px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="hover:bg-gray-100 rounded-full p-2 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-xl font-bold">{user.displayName}</h2>
            <p className="text-sm text-gray-500">{userTweets.length} Tweets</p>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      <div className="relative">
        <div className="h-48 bg-gray-300 overflow-hidden">
          <img
            src={user.coverImage}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Profile Picture */}
        <div className="absolute left-4 -bottom-16 border-4 border-white rounded-full">
          <img
            src={user.avatar}
            alt={user.displayName}
            className="w-32 h-32 rounded-full"
          />
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 mt-20">
        <div className="flex justify-end mb-4">
          <Button
            onClick={() => setIsFollowing(!isFollowing)}
            className={`rounded-full font-semibold px-6 ${
              isFollowing
                ? 'bg-white text-black border-2 border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-600'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        </div>

        <div>
          <h2 className="text-2xl font-bold flex items-center">
            {user.displayName}
            {user.verified && (
              <svg className="w-5 h-5 ml-1 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            )}
          </h2>
          <p className="text-gray-500">@{user.username}</p>
        </div>

        <p className="mt-3 text-gray-900">{user.bio}</p>

        <div className="flex items-center space-x-4 mt-3 text-gray-500">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">Joined {format(new Date(user.joinedDate), 'MMMM yyyy')}</span>
          </div>
        </div>

        <div className="flex items-center space-x-6 mt-3">
          <div>
            <span className="font-bold text-gray-900">{user.following}</span>
            <span className="text-gray-500 ml-1">Following</span>
          </div>
          <div>
            <span className="font-bold text-gray-900">{user.followers}</span>
            <span className="text-gray-500 ml-1">Followers</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mt-6">
        <div className="flex">
          <button className="flex-1 py-4 font-semibold border-b-4 border-blue-500 hover:bg-gray-50 transition-colors">
            Tweets
          </button>
          <button className="flex-1 py-4 text-gray-500 hover:bg-gray-50 transition-colors">
            Tweets & replies
          </button>
          <button className="flex-1 py-4 text-gray-500 hover:bg-gray-50 transition-colors">
            Media
          </button>
          <button className="flex-1 py-4 text-gray-500 hover:bg-gray-50 transition-colors">
            Likes
          </button>
        </div>
      </div>

      {/* User's Tweets */}
      <div>
        {userTweets.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} />
        ))}
      </div>
    </div>
  );
};

export default Profile;