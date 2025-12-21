import React, { useState } from 'react';
import { Heart, Repeat2, MessageCircle, UserPlus } from 'lucide-react';
import { mockNotifications, mockUsers } from '../mock';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications);
  const navigate = useNavigate();

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart className="w-6 h-6 text-red-500 fill-current" />;
      case 'retweet':
        return <Repeat2 className="w-6 h-6 text-green-500" />;
      case 'comment':
        return <MessageCircle className="w-6 h-6 text-blue-500" />;
      case 'follow':
        return <UserPlus className="w-6 h-6 text-blue-500" />;
      default:
        return null;
    }
  };

  const getNotificationText = (notification) => {
    const user = mockUsers.find(u => u.id === notification.userId);
    return (
      <div className="flex-1">
        <div className="flex items-center space-x-1">
          <span className="font-bold">{user?.displayName}</span>
          <span className="text-gray-900">{notification.content}</span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white bg-opacity-90 backdrop-blur-sm border-b border-gray-200">
        <div className="px-4 py-3">
          <h2 className="text-xl font-bold">Notifications</h2>
        </div>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button className="flex-1 py-4 font-semibold border-b-4 border-blue-500 hover:bg-gray-50 transition-colors">
            All
          </button>
          <button className="flex-1 py-4 text-gray-500 hover:bg-gray-50 transition-colors">
            Mentions
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="divide-y divide-gray-200">
        {notifications.map((notification) => {
          const user = mockUsers.find(u => u.id === notification.userId);
          return (
            <div
              key={notification.id}
              className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                !notification.read ? 'bg-blue-50 bg-opacity-30' : ''
              }`}
            >
              <div className="flex space-x-3">
                <div className="flex-shrink-0 w-8">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <img
                    src={user?.avatar}
                    alt={user?.displayName}
                    className="w-8 h-8 rounded-full mb-2"
                  />
                  {getNotificationText(notification)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Notifications;