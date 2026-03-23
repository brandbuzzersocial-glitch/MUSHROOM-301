import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';

const INTERESTS = [
  { id: 1, label: 'Travel', icon: '✈️' },
  { id: 2, label: 'Fitness', icon: '🏃‍♀️' },
  { id: 3, label: 'Gaming', icon: '🎮' },
  { id: 4, label: 'Anime / K-dramas', icon: '🍿' },
  { id: 5, label: 'Music Festivals & Concerts', icon: '🎵' },
  { id: 6, label: 'Cafe Hopping', icon: '☕' },
  { id: 7, label: 'Board Games', icon: '🎲' },
  { id: 8, label: 'Clubbing / House Parties', icon: '🪩' },
  { id: 9, label: 'Attending Workshops', icon: '🎨' },
];

export default function Interests() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState([]);

  const toggleInterest = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  return (
    <div className="animate-fade-in page-container" style={{ paddingBottom: '120px' }}>
      <h1 style={{ fontSize: '26px', fontWeight: '800', lineHeight: '1.2', marginBottom: '8px' }}>
        What makes you go<br />'OMG same'?
      </h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '32px' }}>Pick all that apply</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {INTERESTS.map(interest => {
          const isSelected = selected.includes(interest.id);
          return (
            <div
              key={interest.id}
              onClick={() => toggleInterest(interest.id)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                padding: '24px 12px', borderRadius: '16px', cursor: 'pointer', textAlign: 'center',
                transition: 'all 0.15s', gap: '10px',
                border: `2px solid ${isSelected ? '#900D09' : '#EFEFEF'}`,
                backgroundColor: isSelected ? '#900D09' : '#FFFFFF',
                color: isSelected ? '#FFFFFF' : '#000000'
              }}
            >
              <div style={{ fontSize: '28px' }}>{interest.icon}</div>
              <span style={{ fontSize: '13px', fontWeight: '600', lineHeight: '1.3' }}>{interest.label}</span>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '24px', backgroundColor: '#FFFFFF', borderTop: '1px solid #EFEFEF', zIndex: 100 }}>
        <Button onClick={() => navigate('/app')} className="w-full" disabled={selected.length === 0}>
          Continue
        </Button>
      </div>
    </div>
  );
}
