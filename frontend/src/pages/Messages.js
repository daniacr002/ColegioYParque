import React, { useState } from 'react';
import { Send, Image as ImageIcon, Smile } from 'lucide-react';
import { mockMessages, mockConversations, mockUsers } from '../mock';
import { Input } from '../components/ui/input';
import { formatDistanceToNow } from 'date-fns';

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messageText, setMessageText] = useState('');
  const [conversations, setConversations] = useState(mockMessages);
  const [messages, setMessages] = useState(mockConversations);

  const getOtherUser = (participants) => {
    const otherUserId = participants.find(id => id !== '1'); // Assuming current user is '1'
    return mockUsers.find(u => u.id === otherUserId);
  };

  const handleSendMessage = () => {
    if (messageText.trim() && selectedConversation) {
      const newMessage = {
        id: `msg-${Date.now()}`,
        senderId: '1',
        content: messageText,
        timestamp: new Date().toISOString()
      };
      
      setMessages({
        ...messages,
        [selectedConversation]: [...(messages[selectedConversation] || []), newMessage]
      });
      setMessageText('');
    }
  };

  const selectedMessages = selectedConversation ? messages[selectedConversation] || [] : [];
  const selectedUser = selectedConversation
    ? getOtherUser(conversations.find(c => c.conversationId === selectedConversation)?.participants || [])
    : null;

  return (
    <div className="h-screen flex">
      {/* Conversations List */}
      <div className="w-full md:w-96 border-r border-gray-200 flex flex-col">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
          <h2 className="text-xl font-bold">Messages</h2>
        </div>

        <div className="flex-1 overflow-y-auto">
          {conversations.map((conversation) => {
            const otherUser = getOtherUser(conversation.participants);
            return (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation.conversationId)}
                className={`p-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors ${
                  selectedConversation === conversation.conversationId ? 'bg-gray-100' : ''
                }`}
              >
                <div className="flex space-x-3">
                  <img
                    src={otherUser?.avatar}
                    alt={otherUser?.displayName}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-bold truncate">{otherUser?.displayName}</p>
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(conversation.timestamp), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 truncate">
                      {conversation.unread && <span className="text-blue-500 mr-1">•</span>}
                      {conversation.lastMessage}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
              <div className="flex items-center space-x-3">
                <img
                  src={selectedUser?.avatar}
                  alt={selectedUser?.displayName}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-bold">{selectedUser?.displayName}</p>
                  <p className="text-sm text-gray-500">@{selectedUser?.username}</p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {selectedMessages.map((message) => {
                const isCurrentUser = message.senderId === '1';
                return (
                  <div
                    key={message.id}
                    className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-md px-4 py-2 rounded-2xl ${
                        isCurrentUser
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-900'
                      }`}
                    >
                      <p>{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          isCurrentUser ? 'text-blue-100' : 'text-gray-500'
                        }`}
                      >
                        {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Message Input */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex items-center space-x-2">
                <button className="text-blue-500 hover:bg-blue-50 rounded-full p-2 transition-colors">
                  <ImageIcon className="w-5 h-5" />
                </button>
                <button className="text-blue-500 hover:bg-blue-50 rounded-full p-2 transition-colors">
                  <Smile className="w-5 h-5" />
                </button>
                <Input
                  type="text"
                  placeholder="Start a new message"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 rounded-full border-gray-300"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!messageText.trim()}
                  className="text-blue-500 hover:bg-blue-50 rounded-full p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Select a message</h3>
              <p>Choose from your existing conversations or start a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;