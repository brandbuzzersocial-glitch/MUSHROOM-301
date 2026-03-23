import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/intro'), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex-center animate-fade-in" style={{
      minHeight: '100vh', backgroundColor: '#FFFFFF',
      flexDirection: 'column', gap: '32px'
    }}>
      <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#000000', letterSpacing: '-0.03em' }}>
        Mushroom
      </h1>
      <div style={{ fontSize: '72px' }}>🍄</div>
      <p style={{ fontSize: '18px', fontWeight: '500', color: '#000000' }}>
        So..what's the plan today?
      </p>
    </div>
  );
}
