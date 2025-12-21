import React, { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { useAuth } from '../context/AuthContext';

const ComposeTweet = ({ onClose, onTweet }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (content.trim() || image) {
      onTweet({
        content,
        image: imagePreview
      });
      setContent('');
      setImage(null);
      setImagePreview(null);
      onClose?.();
    }
  };

  return (
    <div className="border-b border-gray-200 p-4">
      <div className="flex space-x-3">
        <img
          src={user?.avatar}
          alt={user?.displayName}
          className="w-12 h-12 rounded-full"
        />
        <div className="flex-1">
          <Textarea
            placeholder="What's happening?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full border-none text-xl resize-none focus:ring-0 focus:outline-none min-h-24"
          />

          {imagePreview && (
            <div className="relative mt-3">
              <img
                src={imagePreview}
                alt="Preview"
                className="rounded-2xl w-full max-h-96 object-cover border border-gray-200"
              />
              <button
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                }}
                className="absolute top-2 right-2 bg-gray-900 bg-opacity-75 text-white rounded-full p-2 hover:bg-opacity-90 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <label className="cursor-pointer text-blue-500 hover:bg-blue-50 rounded-full p-2 transition-colors">
                <ImageIcon className="w-5 h-5" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!content.trim() && !image}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Tweet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComposeTweet;