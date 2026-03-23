import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { Camera, MapPin } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function CreateRoom() {
  const navigate = useNavigate();
  const { createRoom } = useAppContext();
  const [step, setStep] = useState('form');
  const [formData, setFormData] = useState({
    activity: '', location: '', date: '', time: '', with: 'Both', spots: 5
  });

  const handleCreate = () => {
    createRoom({
      title: formData.activity,
      location: formData.location,
      time: `${formData.date} at ${formData.time}`,
      spots: Number(formData.spots),
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80',
      about: `${formData.with} welcome • ${formData.spots} spots`,
      type: 'free'
    });
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="animate-fade-in page-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, paddingTop: '60px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: '900', lineHeight: '1.2', marginBottom: '32px' }}>Your MushRoom is live 🍄</h1>
          <div style={{ backgroundColor: '#fff', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--card-border)', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '8px' }}>{formData.activity}</h3>
              <p className="text-secondary" style={{ marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14} /> {formData.location}</p>
              <p className="text-secondary" style={{ marginBottom: '16px' }}>{formData.date} at {formData.time}</p>
              <div style={{ display: 'inline-flex', padding: '6px 16px', backgroundColor: 'var(--brand-red-light)', color: 'var(--brand-red)', borderRadius: '20px', fontSize: '14px', fontWeight: '700' }}>
                0/{formData.spots} filled
              </div>
            </div>
          </div>
        </div>
        <div style={{ paddingBottom: '24px' }}>
          <p className="text-secondary" style={{ textAlign: 'center', marginBottom: '16px', fontSize: '14px' }}>
            Don't forget the MUSHrules: No ghosting, and be respectful!
          </p>
          <Button onClick={() => navigate('/app/swipe')} className="w-full">Done</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-slide-up page-container" style={{ paddingTop: '40px' }}>
      <div style={{ marginBottom: '24px' }}>
        <span onClick={() => navigate(-1)} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
      </div>
      <h1 style={{ fontSize: '28px', fontWeight: '900', marginBottom: '32px' }}>Create a MushRoom</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Input label="What do you wanna do?" placeholder="e.g. Coffee and rant" value={formData.activity} onChange={(e) => setFormData({...formData, activity: e.target.value})} />

        <div className="mush-input-container" style={{ marginBottom: '24px' }}>
          <label className="mush-label">Upload image of the activity</label>
          <div className="flex-center" style={{ width: '100%', height: '120px', border: '2px dashed var(--input-border)', borderRadius: '16px', backgroundColor: 'var(--bg-secondary)', cursor: 'pointer', flexDirection: 'column', gap: '8px', transition: 'all 0.2s' }}>
            <Camera size={24} color="#9CA3AF" />
            <span style={{ fontSize: '14px', color: '#9CA3AF', fontWeight: '500' }}>Upload from gallery</span>
          </div>
        </div>

        <Input label="Where?" placeholder="Location (Map integration)" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />

        <div style={{ display: 'flex', gap: '12px' }}>
          <Input label="When?" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
          <Input label="Time?" type="time" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
        </div>

        <div className="mush-input-container">
          <label className="mush-label">With?</label>
          <div style={{ display: 'flex', gap: '12px' }}>
            {['Female', 'Male', 'Both'].map(opt => (
              <div key={opt} onClick={() => setFormData({...formData, with: opt})} style={{
                flex: 1, textAlign: 'center', padding: '12px', borderRadius: '12px', cursor: 'pointer',
                border: `2px solid ${formData.with === opt ? 'var(--brand-red)' : 'var(--input-border)'}`,
                backgroundColor: formData.with === opt ? 'var(--brand-red-light)' : '#fff',
                color: formData.with === opt ? 'var(--brand-red)' : 'var(--text-primary)',
                fontWeight: '600', transition: 'all 0.2s'
              }}>
                {opt}
              </div>
            ))}
          </div>
        </div>

        <div className="mush-input-container">
          <label className="mush-label">How many people?</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <input type="range" min="1" max="10" value={formData.spots} onChange={(e) => setFormData({...formData, spots: e.target.value})} style={{ flex: 1, accentColor: 'var(--brand-red)' }} />
            <span style={{ fontWeight: '700', fontSize: '18px', width: '30px', textAlign: 'center' }}>{formData.spots}</span>
          </div>
        </div>

        <div onClick={() => navigate('/room/create-ticketed')} style={{ padding: '20px', backgroundColor: 'var(--bg-secondary)', borderRadius: '16px', marginBottom: '24px', cursor: 'pointer', border: '1px solid var(--card-border)' }}>
          <p style={{ fontWeight: '700' }}>Want a bigger crowd or charge for entry?</p>
          <span className="text-brand" style={{ fontSize: '14px', fontWeight: 'bold' }}>Host a Ticketed MushRoom →</span>
        </div>

        <Button onClick={handleCreate} disabled={!formData.activity || !formData.date} className="w-full">
          Create a room
        </Button>
      </div>
    </div>
  );
}
