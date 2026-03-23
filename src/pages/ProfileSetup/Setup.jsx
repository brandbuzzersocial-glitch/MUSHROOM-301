import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { Camera, Check } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Setup() {
  const navigate = useNavigate();
  const { login } = useAppContext();
  const [formData, setFormData] = useState({
    username: '', name: '', dob: '', gender: 'Male', country: '', city: '', intro: ''
  });

  const COUNTRIES = ['India', 'USA', 'UK'];
  const CITIES = {
    'India': ['Mumbai', 'Delhi', 'Bangalore', 'Pune', 'Jaipur'],
    'USA': ['New York', 'SF', 'Chicago'], 'UK': ['London', 'Manchester']
  };

  const handleContinue = () => {
    login({
      name: formData.name,
      username: formData.username,
      bio: formData.intro,
      gender: formData.gender,
      country: formData.country,
      city: formData.city,
      dob: formData.dob,
      avatar: 'https://i.pravatar.cc/150?u=' + formData.username,
      image: 'https://i.pravatar.cc/150?u=' + formData.username,
      reputation: 100,
      roomsJoined: 0,
      roomsHosted: 0
    });
    navigate('/interests');
  };

  return (
    <div className="animate-fade-in page-container" style={{ backgroundColor: 'var(--bg-primary)', paddingBottom: '120px', paddingTop: '40px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '900', marginBottom: '8px', letterSpacing: '-0.02em' }}>Let's set up your vibe</h1>
      <p className="text-secondary" style={{ fontSize: '16px', marginBottom: '40px', lineHeight: '1.5' }}>Upload a real photo and tell us a bit about yourself. No catfishing allowed.</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{ position: 'relative' }}>
            <div className="flex-center" style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'var(--bg-secondary)', border: '2px dashed #D1D5DB', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <Camera size={32} color="#9CA3AF" />
            </div>
            <div className="flex-center" style={{ position: 'absolute', bottom: '0', right: '0', backgroundColor: 'var(--brand-red)', width: '36px', height: '36px', borderRadius: '50%', color: '#fff', border: '3px solid #fff', boxShadow: '0 2px 8px rgba(144,13,9,0.3)', cursor: 'pointer' }}>
              <span style={{ fontSize: '20px', fontWeight: '600', lineHeight: '1', marginTop: '-2px' }}>+</span>
            </div>
          </div>
        </div>

        <div>
          <Input label="Username" placeholder="@your_handle" value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} />
          {formData.username.length > 3 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: 'var(--status-success)', marginTop: '8px', fontWeight: '600' }}>
              <Check size={14} /> Username available
            </div>
          )}
        </div>

        <Input label="Display Name" placeholder="What should we call you?" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <Input label="Birthdate" type="date" value={formData.dob} onChange={(e) => setFormData({...formData, dob: e.target.value})} />
          </div>
          <div style={{ flex: 1 }} className="mush-input-container">
            <label className="mush-label">Gender</label>
            <select className="mush-input" value={formData.gender} onChange={(e) => setFormData({...formData, gender: e.target.value})}>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }} className="mush-input-container">
            <label className="mush-label">Country</label>
            <select className="mush-input" value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value, city: ''})}>
              <option value="">Select...</option>
              {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ flex: 1 }} className="mush-input-container">
            <label className="mush-label">City</label>
            <select className="mush-input" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} disabled={!formData.country}>
              <option value="">Select...</option>
              {formData.country && CITIES[formData.country].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <div className="mush-input-container">
          <label className="mush-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Your bio or intro</span>
            <span style={{ color: '#A0A0A0', fontWeight: '500' }}>Optional</span>
          </label>
          <textarea className="mush-input" placeholder="Tell us what makes you interesting..." rows={4} value={formData.intro} onChange={(e) => setFormData({...formData, intro: e.target.value})} style={{ resize: 'vertical', lineHeight: '1.5' }} />
        </div>

        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '24px', backgroundColor: 'var(--glass-bg)', backdropFilter: 'blur(12px)', borderTop: '1px solid var(--glass-border)', zIndex: 100 }}>
          <Button onClick={handleContinue} className="w-full" disabled={!formData.username || !formData.name || !formData.dob || !formData.city}>
            Looking good! Let's go
          </Button>
        </div>
      </div>
    </div>
  );
}
