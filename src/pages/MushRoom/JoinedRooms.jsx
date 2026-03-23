import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import { MessageCircle, Clock } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function JoinedRooms() {
  const navigate = useNavigate();
  const { rooms, requests, currentUser } = useAppContext();

  // Find join requests made by the current user
  const myRequests = requests.filter(req => req.userId === currentUser?.id);
  const joinedRoomData = myRequests.map(req => {
    const room = rooms.find(r => r.id === req.roomId);
    return room ? { ...room, requestStatus: req.status } : null;
  }).filter(Boolean);

  // Fallback mocks if no activity yet
  const displayRooms = joinedRoomData.length > 0 ? joinedRoomData : [
    { id: 'demo1', title: 'Comedy Night Standup', hostName: 'Riya', time: 'Oct 14, 8 PM', requestStatus: 'accepted' },
    { id: 'demo2', title: 'Sunday Run', hostName: 'Kabir', time: 'Oct 15, 6 AM', requestStatus: 'pending' }
  ];

  return (
    <div className="animate-fade-in page-container" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '120px' }}>
      <div style={{ paddingBottom: '24px', display: 'flex', alignItems: 'center' }}>
        <span onClick={() => navigate(-1)} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
      </div>
      <h1 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '32px', letterSpacing: '-0.02em' }}>Joined Rooms</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {displayRooms.map(room => (
          <div key={room.id} style={{ border: '1px solid var(--card-border)', borderRadius: '20px', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: '800', marginBottom: '4px' }}>{room.title}</h2>
                <p className="text-secondary" style={{ fontSize: '14px', fontWeight: '500' }}>By {room.hostName} • {room.time}</p>
              </div>
              <div style={{
                padding: '4px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase',
                backgroundColor: room.requestStatus === 'accepted' ? '#DCFCE7' : '#F3F4F6',
                color: room.requestStatus === 'accepted' ? '#166534' : '#6B7280'
              }}>
                {room.requestStatus}
              </div>
            </div>

            {room.requestStatus === 'accepted' ? (
              <Button className="w-full" onClick={() => navigate('/app/dm')} style={{ marginTop: '16px' }}>
                <MessageCircle size={18} /> Enter Chat
              </Button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', padding: '12px', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', color: 'var(--text-secondary)' }}>
                <Clock size={16} /> <span style={{ fontSize: '13px', fontWeight: '600' }}>Waiting for host to accept...</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
