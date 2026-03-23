import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function DMs() {
  const navigate = useNavigate();
  const { rooms, requests, currentUser } = useAppContext();
  const [tab, setTab] = useState('rooms');
  const [activeChat, setActiveChat] = useState(null);
  const [message, setMessage] = useState('');

  const userId = currentUser?.id || 'user1';
  const acceptedRequests = requests ? requests.filter(r => r.userId === userId && r.status === 'accepted') : [];
  const hostedRooms = rooms ? rooms.filter(r => r.hostId === userId) : [];
  const roomChats = rooms ? rooms.filter(r => hostedRooms.find(h => h.id === r.id) || acceptedRequests.find(a => a.roomId === r.id)) : [];

  const personalChats = [
    { id: 'p1', name: 'Ananya', avatar: 'https://i.pravatar.cc/150?u=ananya', lastMsg: 'See you tomorrow!', time: '2m ago', unread: 2 },
    { id: 'p2', name: 'Rahul', avatar: 'https://i.pravatar.cc/150?u=rahul', lastMsg: 'That was so fun', time: '1h ago', unread: 0 },
    { id: 'p3', name: 'Priya', avatar: 'https://i.pravatar.cc/150?u=priya', lastMsg: 'When is the next one?', time: '3h ago', unread: 1 },
  ];

  if (activeChat) {
    const chat = activeChat.type === 'room'
      ? rooms?.find(r => r.id === activeChat.id)
      : personalChats.find(c => c.id === activeChat.id);
    const chatName = activeChat.type === 'room' ? (chat?.title || 'Room') : (chat?.name || 'Chat');

    return (
      <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', height: '100vh', maxWidth: '480px', margin: '0 auto', background: 'var(--bg-primary)' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 20px', borderBottom: '1px solid var(--border-card)' }}>
          <span onClick={() => setActiveChat(null)} style={{ cursor: 'pointer', fontSize: '18px' }}>←</span>
          <div>
            <p style={{ fontWeight: '700', fontSize: '16px' }}>{chatName}</p>
            <p style={{ color: 'var(--text-placeholder)', fontSize: '12px' }}>{activeChat.type === 'room' ? 'Room Chat' : 'Online'}</p>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ alignSelf: 'center', padding: '8px 16px', background: 'var(--bg-secondary)', borderRadius: '20px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            You're in 🍄 Say hi
          </div>
          <div style={{ maxWidth: '75%', padding: '12px 16px', background: 'var(--bg-secondary)', borderRadius: '18px 18px 18px 4px', fontSize: '14px', lineHeight: '1.5' }}>
            Hey! Can't wait for this 🎉
          </div>
          <div style={{ maxWidth: '75%', padding: '12px 16px', background: 'var(--brand-red)', color: '#fff', borderRadius: '18px 18px 4px 18px', fontSize: '14px', lineHeight: '1.5', alignSelf: 'flex-end' }}>
            Same! See you there 🙌
          </div>
        </div>

        {/* Attendance + Input */}
        <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border-card)' }}>
          {activeChat.type === 'room' && (
            <button className="mush-btn" style={{ height: '44px', borderRadius: '22px', marginBottom: '12px', fontSize: '14px', background: 'var(--status-success)' }}>
              I'm coming ✅
            </button>
          )}
          <div style={{ display: 'flex', gap: '10px' }}>
            <input className="mush-input" style={{ borderRadius: '24px', height: '44px' }} placeholder="Type a message..." value={message} onChange={e => setMessage(e.target.value)} />
            <button className="flex-center" style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'var(--brand-red)', border: 'none', color: '#fff', cursor: 'pointer', flexShrink: 0 }}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in page-container">
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '20px' }}>Messages</h1>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {[{ key: 'rooms', label: 'Room Chats' }, { key: 'personal', label: 'Personal' }].map(t => (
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

      {tab === 'rooms' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {roomChats.length > 0 ? roomChats.map(room => (
            <div key={room.id} onClick={() => setActiveChat({ id: room.id, type: 'room' })} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 4px', borderBottom: '1px solid var(--border-card)', cursor: 'pointer' }}>
              <img src={room.image} alt="" style={{ width: '52px', height: '52px', borderRadius: '16px', objectFit: 'cover', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: '700', fontSize: '15px' }}>{room.title}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{room.about || room.location}</p>
              </div>
              <span className="mush-pill" style={{ fontSize: '11px' }}>{room.time}</span>
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-placeholder)' }}>
              <p style={{ fontSize: '32px', marginBottom: '12px' }}>💬</p>
              <p style={{ fontWeight: '600', fontSize: '15px' }}>No room chats yet</p>
              <p style={{ fontSize: '13px', marginTop: '4px' }}>Join or create a MushRoom to start chatting</p>
            </div>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {personalChats.map(chat => (
            <div key={chat.id} onClick={() => setActiveChat({ id: chat.id, type: 'personal' })} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 4px', borderBottom: '1px solid var(--border-card)', cursor: 'pointer' }}>
              <div style={{ position: 'relative' }}>
                <img src={chat.avatar} className="mush-avatar" alt="" />
                {chat.unread > 0 && (
                  <div style={{ position: 'absolute', top: '-2px', right: '-2px', width: '18px', height: '18px', borderRadius: '50%', background: 'var(--brand-red)', color: '#fff', fontSize: '11px', fontWeight: '700', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fff' }}>
                    {chat.unread}
                  </div>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <p style={{ fontWeight: '700', fontSize: '15px' }}>{chat.name}</p>
                  <span style={{ color: 'var(--text-placeholder)', fontSize: '12px' }}>{chat.time}</span>
                </div>
                <p style={{ color: chat.unread > 0 ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '13px', fontWeight: chat.unread > 0 ? '600' : '400' }}>{chat.lastMsg}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
