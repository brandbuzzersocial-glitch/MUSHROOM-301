import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Camera, Image, PenTool, ChevronRight, MapPin, Star, Grid, Bookmark, Heart } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Profile() {
  const navigate = useNavigate();
  const { currentUser, rooms } = useAppContext();
  const [view, setView] = useState('profile');
  const [postType, setPostType] = useState(null);
  const [tab, setTab] = useState('posts');

  const user = currentUser || {};
  const hostedRooms = rooms ? rooms.filter(r => r.hostId === user.id) : [];

  const mockPosts = [
    { id: 1, type: 'image', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=400&q=80', text: 'Mountain vibes ⛰️', likes: 24 },
    { id: 2, type: 'thought', text: '"The best memories are made spontaneously, not planned inside four walls."', likes: 42 },
    { id: 3, type: 'image', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400&q=80', text: 'Last night was magic ✨', likes: 58 },
  ];

  if (view === 'settings') {
    const settingsItems = [
      { label: 'Account Settings', icon: '👤' },
      { label: 'Notifications', icon: '🔔' },
      { label: 'Safety & Privacy', icon: '🛡️' },
      { label: 'App Preferences', icon: '⚙️' },
      { label: 'Mushroom Membership', icon: '🍄' },
      { label: 'Help & Support', icon: '❓' },
    ];
    return (
      <div className="animate-fade-in page-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
          <span onClick={() => setView('profile')} style={{ fontSize: '20px', cursor: 'pointer' }}>←</span>
          <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Settings</h1>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {settingsItems.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 4px', borderBottom: '1px solid var(--border-card)', cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ fontSize: '20px' }}>{item.icon}</span>
                <span style={{ fontWeight: '600', fontSize: '15px' }}>{item.label}</span>
              </div>
              <ChevronRight size={18} color="var(--text-placeholder)" />
            </div>
          ))}
        </div>
        <div style={{ marginTop: '40px', textAlign: 'center' }}>
          <span style={{ color: 'var(--status-error)', fontWeight: '600', cursor: 'pointer' }}>Log Out</span>
        </div>
      </div>
    );
  }

  if (view === 'edit') {
    return (
      <div className="animate-slide-up page-container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <span onClick={() => setView('profile')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
          <h2 style={{ fontWeight: '800', fontSize: '20px' }}>Edit Profile</h2>
          <span onClick={() => setView('profile')} style={{ color: 'var(--brand-red)', fontWeight: '700', cursor: 'pointer' }}>Save</span>
        </div>
        <div className="flex-center" style={{ marginBottom: '32px' }}>
          <div style={{ position: 'relative' }}>
            <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.username}`} className="mush-avatar-xl" alt="" />
            <div className="flex-center" style={{ position: 'absolute', bottom: 0, right: 0, width: '32px', height: '32px', borderRadius: '50%', background: 'var(--brand-red)', color: '#fff' }}>
              <Camera size={14} />
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="mush-input-container">
            <label className="mush-label">Name</label>
            <input className="mush-input" defaultValue={user.name} />
          </div>
          <div className="mush-input-container">
            <label className="mush-label">Username</label>
            <input className="mush-input" defaultValue={user.username} />
          </div>
          <div className="mush-input-container">
            <label className="mush-label">Bio</label>
            <textarea className="mush-input" rows={3} defaultValue={user.bio} />
          </div>
        </div>
      </div>
    );
  }

  if (postType) {
    return (
      <div className="animate-slide-up page-container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <span onClick={() => setPostType(null)} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
          <span onClick={() => setPostType(null)} style={{ color: 'var(--brand-red)', fontWeight: '700', cursor: 'pointer' }}>Post</span>
        </div>
        {postType === 'image' ? (
          <>
            <div className="flex-center" style={{ height: '200px', background: 'var(--bg-secondary)', borderRadius: '20px', marginBottom: '20px', cursor: 'pointer' }}>
              <div style={{ textAlign: 'center', color: 'var(--text-placeholder)' }}>
                <Image size={32} />
                <p style={{ marginTop: '8px', fontSize: '14px', fontWeight: '500' }}>Tap to upload</p>
              </div>
            </div>
            <textarea className="mush-input" rows={3} placeholder="Add a caption..." />
          </>
        ) : (
          <textarea className="mush-input" rows={8} placeholder="What's on your mind?" style={{ fontSize: '18px', lineHeight: '1.6' }} />
        )}
      </div>
    );
  }

  // Main profile view
  return (
    <div className="animate-fade-in page-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Profile</h1>
        <Settings size={22} onClick={() => setView('settings')} style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} />
      </div>

      {/* Profile Card */}
      <div style={{ textAlign: 'center', padding: '32px 0 24px', marginBottom: '8px' }}>
        <img src={user.avatar || `https://i.pravatar.cc/150?u=${user.username || 'default'}`} className="mush-avatar-xl" alt="" style={{ margin: '0 auto 16px' }} />
        <h2 style={{ fontSize: '22px', fontWeight: '800', marginBottom: '4px' }}>{user.name || 'Your Name'}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px', fontWeight: '500', marginBottom: '8px' }}>@{user.username || 'username'}</p>
        {user.city && (
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
            <MapPin size={13} /> {user.city}, {user.country}
          </p>
        )}
        {user.bio && <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5', marginTop: '12px', maxWidth: '280px', margin: '12px auto 0' }}>{user.bio}</p>}
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginBottom: '24px' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: '800' }}>{hostedRooms.length}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>Hosted</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: '800' }}>{user.roomsJoined || 0}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>Joined</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: '800' }}>{user.reputation || 100}</div>
          <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>Score</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <button onClick={() => setView('edit')} className="mush-btn-secondary" style={{ height: '44px', fontSize: '14px', borderRadius: '22px' }}>
          Edit Profile
        </button>
        <button onClick={() => setPostType('image')} className="mush-btn" style={{ height: '44px', fontSize: '14px', borderRadius: '22px' }}>
          New Post
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '2px solid var(--border-card)', marginBottom: '20px' }}>
        {['posts', 'saved'].map(t => (
          <div key={t} onClick={() => setTab(t)} style={{
            flex: 1, textAlign: 'center', padding: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '14px',
            color: tab === t ? 'var(--brand-red)' : 'var(--text-placeholder)',
            borderBottom: tab === t ? '2px solid var(--brand-red)' : '2px solid transparent',
            marginBottom: '-2px', transition: 'all 0.2s'
          }}>
            {t === 'posts' ? <Grid size={18} /> : <Bookmark size={18} />}
          </div>
        ))}
      </div>

      {/* Posts Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {mockPosts.map(post => (
          <div key={post.id} style={{ background: post.type === 'image' ? 'transparent' : 'var(--bg-secondary)', borderRadius: '20px', overflow: 'hidden' }}>
            {post.type === 'image' && post.image && (
              <img src={post.image} alt="" style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '20px' }} />
            )}
            <div style={{ padding: post.type === 'image' ? '12px 4px' : '24px 20px' }}>
              <p style={{ fontSize: post.type === 'thought' ? '16px' : '14px', lineHeight: '1.6', fontStyle: post.type === 'thought' ? 'italic' : 'normal', color: 'var(--text-primary)' }}>
                {post.text}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px', color: 'var(--text-placeholder)', fontSize: '13px' }}>
                <Heart size={14} /> {post.likes}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Post type pick */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
        <div onClick={() => setPostType('image')} className="mush-section" style={{ flex: 1, textAlign: 'center', cursor: 'pointer', padding: '20px' }}>
          <Image size={24} color="var(--brand-red)" />
          <p style={{ fontSize: '13px', fontWeight: '600', marginTop: '8px' }}>Post Image</p>
        </div>
        <div onClick={() => setPostType('thought')} className="mush-section" style={{ flex: 1, textAlign: 'center', cursor: 'pointer', padding: '20px' }}>
          <PenTool size={24} color="var(--brand-red)" />
          <p style={{ fontSize: '13px', fontWeight: '600', marginTop: '8px' }}>Post Thought</p>
        </div>
      </div>
    </div>
  );
}
