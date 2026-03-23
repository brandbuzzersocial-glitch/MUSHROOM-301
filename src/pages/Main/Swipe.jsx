import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, X, MapPin, Clock, User, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Swipe() {
  const navigate = useNavigate();
  const { rooms, currentUser, requestJoinRoom } = useAppContext();
  const [view, setView] = useState('picker');
  const [cardIndex, setCardIndex] = useState(0);
  const [popup, setPopup] = useState(null);

  const swipeRooms = rooms ? rooms.filter(r => r.hostId !== (currentUser?.id || 'user1')) : [];

  const handleLike = () => {
    if (swipeRooms[cardIndex]) {
      requestJoinRoom(swipeRooms[cardIndex].id);
      setPopup('sent');
      setTimeout(() => { setPopup(null); setCardIndex(prev => prev + 1); }, 1200);
    }
  };

  const handlePass = () => setCardIndex(prev => prev + 1);

  if (view === 'swipe') {
    const room = swipeRooms[cardIndex];
    return (
      <div className="animate-fade-in page-container" style={{ paddingBottom: '100px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
          <ArrowLeft size={20} onClick={() => setView('picker')} style={{ cursor: 'pointer' }} />
          <h1 style={{ fontSize: '20px', fontWeight: '800' }}>Swipe Rooms</h1>
        </div>

        {room ? (
          <div style={{ position: 'relative' }}>
            {/* Card */}
            <div style={{ borderRadius: '24px', overflow: 'hidden', background: '#000' }}>
              <img src={room.image} alt="" style={{ width: '100%', height: '420px', objectFit: 'cover', opacity: 0.85 }} />
              <div style={{ position: 'absolute', bottom: '80px', left: '24px', right: '24px', color: '#fff' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                  {room.title} {room.title.includes('Coffee') ? '☕' : '🎯'}
                </h2>
                <p style={{ fontSize: '14px', opacity: 0.9, marginBottom: '6px' }}>{room.about}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', opacity: 0.85 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={13} /> {room.location}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={13} /> {room.time}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '10px', fontSize: '13px' }}>
                  <User size={13} /> <span>Hosted by <strong>{room.host}</strong></span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '20px' }}>
              <button onClick={handlePass} style={{
                width: '64px', height: '64px', borderRadius: '50%', border: '2px solid var(--border-input)',
                background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.15s'
              }}>
                <X size={28} color="var(--text-placeholder)" />
              </button>
              <button onClick={handleLike} style={{
                width: '64px', height: '64px', borderRadius: '50%', border: 'none',
                background: 'var(--brand-red)', color: '#fff', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(144,13,9,0.3)', transition: 'transform 0.15s'
              }}>
                <Heart size={28} fill="#fff" />
              </button>
            </div>

            {/* Spots pill */}
            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <span className="mush-pill-red mush-pill">{room.spots - (room.spotsFilledCount || 0)} spots left</span>
            </div>

            {/* Popup */}
            {popup === 'sent' && (
              <div className="animate-scale-in" style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50,
                background: 'rgba(0,0,0,0.4)'
              }}>
                <div style={{ background: '#fff', borderRadius: '24px', padding: '40px', textAlign: 'center' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🍄</div>
                  <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>Request Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>The host will review your request</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-center" style={{ flexDirection: 'column', height: '60vh', gap: '16px' }}>
            <div style={{ fontSize: '48px' }}>🍄</div>
            <h3 style={{ fontWeight: '800', fontSize: '18px' }}>No more rooms near you</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Why not start your own?</p>
            <button className="mush-btn" style={{ width: 'auto', height: '48px', borderRadius: '24px', padding: '0 32px' }} onClick={() => navigate('/room/create')}>
              Create a MushRoom
            </button>
          </div>
        )}
      </div>
    );
  }

  // Picker view (Screen 9)
  return (
    <div className="animate-fade-in page-container">
      <h1 style={{ fontSize: '26px', fontWeight: '800', marginBottom: '8px' }}>Ready to vibe?</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '28px' }}>Find your people or create a plan</p>

      {/* Join Card */}
      <div onClick={() => setView('swipe')} style={{
        borderRadius: '24px', overflow: 'hidden', marginBottom: '16px', cursor: 'pointer',
        background: 'linear-gradient(135deg, #900D09, #c41410)', padding: '28px',
        color: '#fff', position: 'relative', transition: 'transform 0.15s'
      }}>
        <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>SWIPE TO JOIN</h2>
        <p style={{ fontSize: '14px', opacity: 0.85 }}>Discover rooms near you</p>
        <div style={{ position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)', fontSize: '40px', opacity: 0.3 }}>🍄</div>
      </div>

      {/* Create Card */}
      <div onClick={() => navigate('/room/create')} style={{
        borderRadius: '24px', overflow: 'hidden', marginBottom: '32px', cursor: 'pointer',
        background: '#111', padding: '28px', color: '#fff', position: 'relative',
        transition: 'transform 0.15s'
      }}>
        <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '6px' }}>CREATE A ROOM</h2>
        <p style={{ fontSize: '14px', opacity: 0.7 }}>Host your own plan</p>
        <div style={{ position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)', fontSize: '24px', opacity: 0.4 }}>›</div>
      </div>

      {/* Activity */}
      <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: 'var(--text-secondary)' }}>Your Activity</h3>

      <div onClick={() => navigate('/room/hosted')} className="mush-card" style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontWeight: '700', fontSize: '15px' }}>View your hosted rooms</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Manage requests and edits</p>
        </div>
        <span style={{ color: 'var(--text-placeholder)', fontSize: '20px' }}>›</span>
      </div>

      <div onClick={() => navigate('/room/joined')} className="mush-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <p style={{ fontWeight: '700', fontSize: '15px' }}>View your joined rooms</p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Chats and event details</p>
        </div>
        <span style={{ color: 'var(--text-placeholder)', fontSize: '20px' }}>›</span>
      </div>
    </div>
  );
}
