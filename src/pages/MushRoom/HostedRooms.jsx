import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import { Check, X, MessageCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function HostedRooms() {
  const navigate = useNavigate();
  const { rooms, requests, currentUser, updateRequestStatus } = useAppContext();

  // Get rooms hosted by current user
  const hostedRooms = rooms.filter(r => r.hostId === currentUser?.id);

  // Fallback mock if user hasn't created any rooms yet
  const displayRooms = hostedRooms.length > 0 ? hostedRooms : [
    { id: 'demo', title: 'Coffee and rant ☕', time: 'Today, 5 PM', spots: 5 }
  ];

  // Get requests for these rooms
  const getRequestsForRoom = (roomId) => {
    return requests.filter(req => req.roomId === roomId);
  };

  return (
    <div className="animate-fade-in page-container" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '120px' }}>
      <div style={{ paddingBottom: '24px', display: 'flex', alignItems: 'center' }}>
        <span onClick={() => navigate(-1)} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
      </div>
      <h1 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '32px', letterSpacing: '-0.02em' }}>Hosted Rooms</h1>

      {displayRooms.map(room => {
        const roomRequests = getRequestsForRoom(room.id);
        const pendingCount = roomRequests.filter(r => r.status === 'pending').length;
        const acceptedCount = roomRequests.filter(r => r.status === 'accepted').length;

        return (
          <div key={room.id} style={{ border: '1px solid var(--card-border)', borderRadius: '20px', padding: '24px', boxShadow: 'var(--shadow-sm)', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '4px' }}>{room.title}</h2>
            <p className="text-secondary" style={{ fontSize: '14px', fontWeight: '500', marginBottom: '16px' }}>
              {room.time || 'Upcoming'} • {acceptedCount}/{room.spots || '?'} Spots filled
            </p>

            <Button variant="secondary" onClick={() => navigate('/app/dm')} className="w-full" style={{ marginBottom: '24px' }}>
              <MessageCircle size={18} /> View Chat
            </Button>

            <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>
              Pending Requests ({pendingCount})
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {roomRequests.length === 0 ? (
                <p className="text-secondary" style={{ fontSize: '14px' }}>No requests yet. Share your room link!</p>
              ) : (
                roomRequests.map(req => (
                  <div key={req.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <img src={req.userImage || 'https://i.pravatar.cc/100?u=' + req.id} alt={req.userName} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                      <span style={{ fontWeight: '700', fontSize: '15px' }}>{req.userName}</span>
                    </div>

                    {req.status === 'pending' ? (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <div onClick={() => updateRequestStatus(req.id, 'rejected')} className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#fff', color: 'var(--status-error)', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}><X size={18} /></div>
                        <div onClick={() => updateRequestStatus(req.id, 'accepted')} className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--brand-gradient)', color: '#fff', cursor: 'pointer', boxShadow: 'var(--shadow-sm)' }}><Check size={18} /></div>
                      </div>
                    ) : (
                      <span style={{ fontSize: '13px', fontWeight: '700', color: req.status === 'accepted' ? 'var(--status-success)' : 'var(--text-placeholder)', textTransform: 'capitalize' }}>
                        {req.status}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
