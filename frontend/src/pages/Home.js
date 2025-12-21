import React, { useState } from 'react';
import ComposeTweet from '../components/ComposeTweet';
import TweetCard from '../components/TweetCard';
import { mockTweets } from '../mock';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const [tweets, setTweets] = useState(mockTweets);

  const handleNewTweet = (tweetData) => {
    const newTweet = {
      id: Date.now().toString(),
      userId: user.id,
      content: tweetData.content,
      image: tweetData.image,
      likes: 0,
      retweets: 0,
      comments: 0,
      timestamp: new Date().toISOString(),
      likedBy: [],
      retweetedBy: []
    };
    setTweets([newTweet, ...tweets]);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white bg-opacity-90 backdrop-blur-sm border-b border-gray-200">
        <div className="px-4 py-3">
          <h2 className="text-xl font-bold">Home</h2>
        </div>
      </div>

      {/* Compose Tweet */}
      <ComposeTweet onTweet={handleNewTweet} />

      {/* Tweets Feed */}
      <div>
        {tweets.map((tweet) => (
          <TweetCard key={tweet.id} tweet={tweet} />
        ))}
      </div>
    </div>
  );
};

export default Home;