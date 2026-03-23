import React, { useState } from 'react';
import { Search, Bell, Heart, MessageCircle, Share, User } from 'lucide-react';

export default function Explore() {
  const [tab, setTab] = useState('feed');

  const sponsored = [
    { id: 1, title: 'Jaipur Music Fest', image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=400&q=80', tag: 'Music' },
    { id: 2, title: 'Startup Mixer', image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80', tag: 'Networking' },
    { id: 3, title: 'Art Walk Delhi', image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=400&q=80', tag: 'Art' },
  ];

  const feed = [
    { id: 1, user: 'Ananya', username: 'ananya_22', avatar: 'https://i.pravatar.cc/150?u=ananya', type: 'image', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80', text: 'Best sunset from the rooftop 🌅', likes: 89, comments: 12, time: '2h ago' },
    { id: 2, user: 'Rahul', username: 'rahul_dev', avatar: 'https://i.pravatar.cc/150?u=rahul', type: 'thought', text: '"The best memories are made at 2 AM with people who just get you. No agenda, no drama, just vibes."', likes: 156, comments: 8, time: '4h ago' },
    { id: 3, user: 'Priya', username: 'priya_m', avatar: 'https://i.pravatar.cc/150?u=priya', type: 'image', image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=600&q=80', text: 'House party was insane last night 🪩', likes: 234, comments: 24, time: '6h ago' },
  ];

  const notifications = [
    { id: 1, icon: '🍄', title: "You're in!", body: 'Coffee and rant — Tap to join the chat', time: '5m ago' },
    { id: 2, icon: '👤', title: 'New follower', body: '@rahul_dev started following you', time: '1h ago' },
    { id: 3, icon: '❤️', title: 'Post liked', body: 'ananya_22 and 12 others liked your post', time: '3h ago' },
    { id: 4, icon: '💬', title: 'New comment', body: '@priya_m: "This is amazing!"', time: '5h ago' },
  ];

  return (
    <div className="animate-fade-in page-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Explore</h1>
        <Bell size={22} style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} onClick={() => setTab(tab === 'notifs' ? 'feed' : 'notifs')} />
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[{ key: 'feed', label: 'Feed' }, { key: 'notifs', label: 'Notifications' }].map(t => (
          <div key={t.key} onClick={() => setTab(t.key)} style={{
            padding: '8px 20px', borderRadius: '20px', cursor: 'pointer', fontSize: '14px', fontWeight: '600',
            background: tab === t.key ? 'var(--brand-red)' : 'var(--bg-secondary)',
            color: tab === t.key ? '#fff' : 'var(--text-secondary)',
            transition: 'all 0.2s'
          }}>
            {t.label}
          </div>
        ))}
      </div>

      {tab === 'feed' ? (
        <>
          {/* Search */}
          <div style={{ position: 'relative', marginBottom: '24px' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-placeholder)' }} />
            <input className="mush-input" placeholder="Search people, rooms..." style={{ paddingLeft: '44px', borderRadius: '24px', height: '48px' }} />
          </div>

          {/* Sponsored horizontal scroller */}
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '12px' }}>Trending Events</h3>
          <div className="mush-hscroll" style={{ marginBottom: '28px' }}>
            {sponsored.map(s => (
              <div key={s.id} style={{ width: '200px', borderRadius: '20px', overflow: 'hidden', background: '#fff', border: '1px solid var(--border-card)' }}>
                <img src={s.image} alt="" style={{ width: '200px', height: '120px', objectFit: 'cover' }} />
                <div style={{ padding: '12px' }}>
                  <span className="mush-pill" style={{ marginBottom: '6px', display: 'inline-block' }}>{s.tag}</span>
                  <p style={{ fontWeight: '700', fontSize: '14px' }}>{s.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Feed */}
          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Feed</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {feed.map(post => (
              <div key={post.id} style={{ borderRadius: '20px', overflow: 'hidden', background: '#fff', border: '1px solid var(--border-card)' }}>
                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 16px 12px' }}>
                  <img src={post.avatar} className="mush-avatar" style={{ width: '40px', height: '40px' }} alt="" />
                  <div>
                    <p style={{ fontWeight: '700', fontSize: '14px' }}>{post.user}</p>
                    <p style={{ color: 'var(--text-placeholder)', fontSize: '12px' }}>@{post.username} · {post.time}</p>
                  </div>
                </div>
                {/* Content */}
                {post.type === 'image' && post.image && (
                  <img src={post.image} alt="" style={{ width: '100%', height: '260px', objectFit: 'cover' }} />
                )}
                <div style={{ padding: '14px 16px' }}>
                  <p style={{ fontSize: post.type === 'thought' ? '16px' : '14px', lineHeight: '1.6', fontStyle: post.type === 'thought' ? 'italic' : 'normal' }}>
                    {post.text}
                  </p>
                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '20px', marginTop: '12px', color: 'var(--text-placeholder)', fontSize: '13px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}><Heart size={16} /> {post.likes}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}><MessageCircle size={16} /> {post.comments}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}><Share size={16} /></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        /* Notifications */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {notifications.map(n => (
            <div key={n.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', padding: '16px 4px', borderBottom: '1px solid var(--border-card)', cursor: 'pointer' }}>
              <span style={{ fontSize: '24px', flexShrink: 0 }}>{n.icon}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: '700', fontSize: '14px', marginBottom: '2px' }}>{n.title}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: '1.4' }}>{n.body}</p>
              </div>
              <span style={{ color: 'var(--text-placeholder)', fontSize: '12px', flexShrink: 0, whiteSpace: 'nowrap' }}>{n.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
