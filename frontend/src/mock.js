// Mock data for Twitter/X clone

export const mockUsers = [
  {
    id: '1',
    username: 'emmabright',
    displayName: 'Emma Bright',
    email: 'emma@schoolpark.com',
    bio: '🌈 Art lover | Rainbow chaser | Making friends every day! ✨',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma&hair=long01&hairColor=pastelRed&eyes=happy&mouth=smile&skinColor=light',
    coverImage: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&h=400&fit=crop',
    followers: 456,
    following: 289,
    joinedDate: '2023-03-15',
    verified: true
  },
  {
    id: '2',
    username: 'sophiapark',
    displayName: 'Sophia Park',
    email: 'sophia@schoolpark.com',
    bio: '🎨 Creative soul | Love drawing & painting | Spreading joy! 💖',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia&hair=long02&hairColor=auburn&eyes=happy&mouth=smile&skinColor=light',
    coverImage: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&h=400&fit=crop',
    followers: 823,
    following: 412,
    joinedDate: '2023-05-20',
    verified: false
  },
  {
    id: '3',
    username: 'techguru',
    displayName: 'Tech Guru',
    email: 'tech@example.com',
    bio: 'Tech news & reviews | AI enthusiast | Building the future 🚀',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tech',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=400&fit=crop',
    followers: 12340,
    following: 890,
    joinedDate: '2018-03-10',
    verified: true
  },
  {
    id: '4',
    username: 'foodlover',
    displayName: 'Foodie Adventures',
    email: 'food@example.com',
    bio: '🍕 Food blogger | Recipe creator | Eat, Cook, Repeat',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Food',
    coverImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop',
    followers: 8901,
    following: 456,
    joinedDate: '2020-06-25',
    verified: false
  }
];

export const mockTweets = [
  {
    id: '1',
    userId: '1',
    content: 'Just launched my new project! Check it out and let me know what you think. Excited to share this with everyone! 🚀',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
    likes: 245,
    retweets: 34,
    comments: 12,
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likedBy: [],
    retweetedBy: []
  },
  {
    id: '2',
    userId: '2',
    content: 'Beautiful sunset today! Nature never fails to amaze me 🌅',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    likes: 567,
    retweets: 89,
    comments: 23,
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    likedBy: [],
    retweetedBy: []
  },
  {
    id: '3',
    userId: '3',
    content: 'AI is revolutionizing the way we work. Here are 5 tools that will change your productivity game in 2025... 🧵',
    likes: 1234,
    retweets: 234,
    comments: 56,
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    likedBy: [],
    retweetedBy: []
  },
  {
    id: '4',
    userId: '4',
    content: 'Made the most delicious pasta tonight! Recipe coming soon on my blog 🍝',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop',
    likes: 432,
    retweets: 56,
    comments: 34,
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    likedBy: [],
    retweetedBy: []
  },
  {
    id: '5',
    userId: '1',
    content: 'Coffee + Code = Perfect morning ☕💻',
    likes: 178,
    retweets: 23,
    comments: 8,
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    likedBy: [],
    retweetedBy: []
  },
  {
    id: '6',
    userId: '3',
    content: 'Breaking: Major breakthrough in quantum computing announced today. This changes everything! 🔬',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop',
    likes: 2345,
    retweets: 456,
    comments: 123,
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    likedBy: [],
    retweetedBy: []
  }
];

export const mockTrending = [
  { id: '1', category: 'Technology', topic: 'AI Revolution', tweets: '45.2K' },
  { id: '2', category: 'Sports', topic: 'World Cup Finals', tweets: '123K' },
  { id: '3', category: 'Entertainment', topic: 'New Movie Release', tweets: '67.8K' },
  { id: '4', category: 'News', topic: 'Climate Summit', tweets: '34.5K' },
  { id: '5', category: 'Technology', topic: 'SpaceX Launch', tweets: '89.3K' }
];

export const mockNotifications = [
  {
    id: '1',
    type: 'like',
    userId: '2',
    tweetId: '1',
    content: 'liked your tweet',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: '2',
    type: 'follow',
    userId: '3',
    content: 'started following you',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: '3',
    type: 'retweet',
    userId: '4',
    tweetId: '5',
    content: 'retweeted your tweet',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    read: true
  },
  {
    id: '4',
    type: 'comment',
    userId: '2',
    tweetId: '1',
    content: 'replied to your tweet',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    read: true
  }
];

export const mockMessages = [
  {
    id: '1',
    conversationId: 'conv-1',
    participants: ['1', '2'],
    lastMessage: 'Thanks for sharing that!',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    unread: true
  },
  {
    id: '2',
    conversationId: 'conv-2',
    participants: ['1', '3'],
    lastMessage: 'Looking forward to it!',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    unread: false
  }
];

export const mockConversations = {
  'conv-1': [
    {
      id: 'msg-1',
      senderId: '2',
      content: 'Hey! How are you?',
      timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString()
    },
    {
      id: 'msg-2',
      senderId: '1',
      content: 'Hi Sarah! I\'m doing great, thanks for asking!',
      timestamp: new Date(Date.now() - 50 * 60 * 1000).toISOString()
    },
    {
      id: 'msg-3',
      senderId: '2',
      content: 'Thanks for sharing that!',
      timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
    }
  ],
  'conv-2': [
    {
      id: 'msg-4',
      senderId: '3',
      content: 'Want to collaborate on a project?',
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
    },
    {
      id: 'msg-5',
      senderId: '1',
      content: 'Looking forward to it!',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    }
  ]
};

// Current logged in user for mock
export const currentUser = mockUsers[0];