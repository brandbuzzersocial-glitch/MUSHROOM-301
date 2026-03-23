import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';

export default function Rules() {
  const navigate = useNavigate();

  const rules = [
    { title: 'Keep it offline focused', body: "We're here to meet people in real life that actually gets us." },
    { title: 'Show up', body: "If you join a Mush-room. Don't ghost. Because people are planning around you." },
    { title: 'Be yourself', body: "No fake profiles. No catfishing. This isn't a game. This is real life." },
    { title: 'Be respectful', body: "Else, we'll ban you. And Yes. We're serious.", accent: true },
  ];

  return (
    <div className="animate-slide-up page-container" style={{ display: 'flex', flexDirection: 'column', paddingTop: '60px' }}>
      <h1 style={{ fontSize: '26px', fontWeight: '800', marginBottom: '40px' }}>
        Please follow the <span style={{ color: 'var(--brand-red)' }}>MUSHrules</span>
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', flex: 1 }}>
        {rules.map((rule, i) => (
          <div key={i}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '6px', color: rule.accent ? 'var(--brand-red)' : 'var(--text-primary)' }}>
              {i + 1}. {rule.title}
            </h3>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {rule.body}
            </p>
          </div>
        ))}
      </div>

      <div style={{ paddingTop: '40px', paddingBottom: '32px' }}>
        <Button onClick={() => navigate('/setup')}>I Accept the MUSHrules</Button>
      </div>
    </div>
  );
}
