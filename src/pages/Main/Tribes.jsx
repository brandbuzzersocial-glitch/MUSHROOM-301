import React from 'react';
import { Users, Search } from 'lucide-react';
import Button from '../../components/Button';

const MOCK_TRIBES = [
  { id: 1, name: 'Coffee Hangouts', members: 1240, image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&q=80' },
  { id: 2, name: 'Weekend Hikers', members: 856, image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80' },
  { id: 3, name: 'Indie Artists', members: 432, image: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f11075?w=600&q=80' },
  { id: 4, name: 'Tech Talk', members: 2100, image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80' }
];

export default function Tribes() {
  return (
    <div className="animate-fade-in" style={{ padding: '24px', paddingTop: '40px' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '28px', marginBottom: '8px' }}>Find Your <span className="text-brand">Tribe</span></h1>
        <p className="text-secondary" style={{ fontSize: '16px' }}>Join offline communities that share your vibe.</p>
      </header>
      
      <div style={{ 
        display: 'flex', alignItems: 'center', backgroundColor: 'var(--input-bg)', 
        borderRadius: '16px', padding: '12px 16px', marginBottom: '32px', border: '1px solid var(--input-border)'
      }}>
        <Search size={20} color="var(--text-placeholder)" style={{ marginRight: '12px' }} />
        <input 
          type="text" 
          placeholder="Search for interests..." 
          style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '16px', color: 'var(--text-primary)' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {MOCK_TRIBES.map(tribe => (
          <div key={tribe.id} style={{
            display: 'flex', flexDirection: 'column', overflow: 'hidden', 
            borderRadius: '16px', border: '1px solid var(--card-border)', backgroundColor: 'var(--bg-primary)'
          }}>
            <div style={{ height: '100px', backgroundImage: `url(${tribe.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h3 style={{ fontSize: '16px', margin: 0 }}>{tribe.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '12px' }}>
                <Users size={14} className="text-brand" />
                <span>{tribe.members} Members</span>
              </div>
              <Button style={{ padding: '8px', fontSize: '12px', marginTop: '4px' }}>Join Tribe</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
