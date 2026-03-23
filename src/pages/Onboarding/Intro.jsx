import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Section A — Value Prop (black bg) */}
      <div style={{ backgroundColor: '#000000', padding: '60px 32px 40px' }}>
        <p style={{ fontSize: '28px', fontWeight: '800', color: '#900D09', lineHeight: '1.3', marginBottom: '12px' }}>
          You don't need more people.
        </p>
        <p style={{ fontSize: '28px', fontWeight: '800', color: '#900D09', lineHeight: '1.3' }}>
          You just need your kind of people.
        </p>
        <div style={{ width: '60px', height: '3px', backgroundColor: '#900D09', marginTop: '32px' }} />
      </div>

      {/* Section B — Red Banner */}
      <div style={{ backgroundColor: '#900D09', padding: '32px 32px' }}>
        <p style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: '600', lineHeight: '2' }}>
          Yappers find yappers.<br />
          Founders find founders.<br />
          Caffeine addicts find caffeine addicts.<br />
          Runners find runners.
        </p>
      </div>

      {/* Section C — Use Cases (black bg) */}
      <div style={{ backgroundColor: '#000000', padding: '40px 32px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <p style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
          No more: "What do you do?"
        </p>
        <p style={{ color: '#FFFFFF', fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>
          Here, it's more:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '48px' }}>
          <p style={{ color: '#FFFFFF', fontSize: '16px', fontWeight: '500' }}>☕ Coffee and rant at 3 pm?</p>
          <p style={{ color: '#FFFFFF', fontSize: '16px', fontWeight: '500' }}>🎉 House party at 9 pm?</p>
          <p style={{ color: '#FFFFFF', fontSize: '16px', fontWeight: '500' }}>🌅 Sunset walks at 6 pm?</p>
        </div>

        <div style={{ marginTop: 'auto', paddingBottom: '32px' }}>
          <Button onClick={() => navigate('/login')}>Let's go! 🍄</Button>
        </div>
      </div>
    </div>
  );
}
