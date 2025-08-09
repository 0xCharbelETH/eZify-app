'use client';

import { useState, useRef, useEffect } from 'react';
import { configure, identity } from 'deso-protocol';

// Configure DeSo protocol
configure({
  spendingLimitOptions: {
    GlobalDESOLimit: 1 * 1e9, // 1 DESO in nanos
    TransactionCountLimitMap: {
      BASIC_TRANSFER: 'UNLIMITED',
      SUBMIT_POST: 'UNLIMITED',
    },
  },
});

interface UserProfile {
  Username: string;
  PublicKeyBase58Check: string;
  ProfilePic?: string;
}

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [postText, setPostText] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const connectWallet = async () => {
    try {
      const response = await identity.login();
      if (response?.key) {
        setIsConnected(true);
        // Fetch user profile
        const profileResponse = await fetch('https://node.deso.org/api/v0/get-single-profile', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            PublicKeyBase58Check: response.key,
          }),
        });
        
        const profileData = await profileResponse.json();
        setUserProfile({
          Username: profileData.Profile?.Username || '',
          PublicKeyBase58Check: response.key,
          ProfilePic: profileData.Profile?.ProfilePic || null,
        });
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  const addHashtag = () => {
    const hashtag = '#ezify_P2E';
    if (!postText.includes(hashtag)) {
      setPostText(prev => prev ? `${prev} ${hashtag}` : hashtag);
    }
  };

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const publishPost = async () => {
    if (!postText.trim() && !selectedImage) return;
    
    setIsPublishing(true);
    try {
      let imageBase64 = '';
      
      // Convert image to base64 if present
      if (selectedImage) {
        const reader = new FileReader();
        imageBase64 = await new Promise((resolve) => {
          reader.onload = () => {
            const result = reader.result as string;
            // Remove data:image/...;base64, prefix
            resolve(result.split(',')[1]);
          };
          reader.readAsDataURL(selectedImage);
        });
      }

      // Submit post to DeSo blockchain
      const postData = {
        UpdaterPublicKeyBase58Check: userProfile?.PublicKeyBase58Check,
        BodyObj: {
          Body: postText,
          ImageURLs: imageBase64 ? [`data:image/jpeg;base64,${imageBase64}`] : [],
        },
        MinFeeRateNanosPerKB: 1000,
      };

      const response = await fetch('https://node.deso.org/api/v0/submit-post', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit post');
      }

      const result = await response.json();
      console.log('Post submitted successfully:', result);
      
      // Reset form after successful publish
      setPostText('');
      setSelectedImage(null);
      setImagePreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Failed to publish post:', error);
      alert('Failed to publish post. Please try again.');
    } finally {
      setIsPublishing(false);
    }
  };

  const copyPublicKey = () => {
    if (userProfile?.PublicKeyBase58Check) {
      navigator.clipboard.writeText(userProfile.PublicKeyBase58Check);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black relative overflow-hidden">
      {/* Space background with stars */}
      <div className="absolute inset-0 bg-[url('/stars.png')] opacity-30"></div>
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex justify-between items-center p-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-4xl font-bold text-white">ezify</h1>
          </div>
          
          {!isConnected ? (
            <button
              onClick={connectWallet}
              className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition-colors"
            >
              Connect Wallet
            </button>
          ) : (
            <div className="flex items-center space-x-4 text-white">
              {userProfile?.ProfilePic && (
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-600">
                  <img 
                    src={userProfile.ProfilePic} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="text-right">
                {userProfile?.Username && (
                  <div className="font-medium">{userProfile.Username}</div>
                )}
                <div className="flex items-center space-x-2 text-sm text-gray-300">
                  <span className="font-mono">
                    {userProfile?.PublicKeyBase58Check?.slice(0, 8)}...
                    {userProfile?.PublicKeyBase58Check?.slice(-8)}
                  </span>
                  <button
                    onClick={copyPublicKey}
                    className="hover:text-white transition-colors"
                    title="Copy public key"
                  >
                    📋
                  </button>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl text-white mb-4">
              Imagine world where every thought you publish is monetizable
              <br />
              and impossible to censor.
            </h2>
            <p className="text-purple-300 text-lg">#ezify_post2earn</p>
          </div>

          {/* Post Creation Area */}
          <div className="w-full max-w-2xl bg-black/30 backdrop-blur-md rounded-3xl border border-white/20 p-8">
            {/* Image Preview */}
            {imagePreview && (
              <div className="mb-4">
                <div className="relative inline-block">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="max-w-full max-h-64 rounded-lg"
                  />
                  <button
                    onClick={() => {
                      setSelectedImage(null);
                      setImagePreview(null);
                      if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                      }
                    }}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              </div>
            )}

            {/* Text Input */}
            <textarea
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full bg-transparent text-white placeholder-gray-400 border-none outline-none resize-none text-lg mb-4"
              rows={4}
              disabled={!isConnected}
            />

            {/* Bottom Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Hashtag Button */}
                <button
                  onClick={addHashtag}
                  className="flex items-center justify-center w-10 h-10 bg-blue-500 rounded-full text-white text-xl hover:bg-blue-600 transition-colors disabled:opacity-50"
                  disabled={!isConnected}
                  title="Add #ezify_P2E hashtag"
                >
                  #
                </button>

                {/* Image Upload Button */}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center w-10 h-10 bg-green-500 rounded-full text-white text-xl hover:bg-green-600 transition-colors disabled:opacity-50"
                  disabled={!isConnected}
                  title="Add image"
                >
                  🖼
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
              </div>

              {/* Publish Button */}
              <button
                onClick={publishPost}
                disabled={!isConnected || (!postText.trim() && !selectedImage) || isPublishing}
                className="flex items-center justify-center w-12 h-12 bg-purple-500 rounded-full text-white text-xl hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                title="Publish post"
              >
                {isPublishing ? '⏳' : '⬆️'}
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center">
            <p className="text-white/70">Built on DeSo blockchain</p>
          </div>
        </main>
      </div>
    </div>
  );
}
