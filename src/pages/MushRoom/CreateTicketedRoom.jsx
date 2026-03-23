import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { Upload, MapPin, Calendar, Clock, Lock } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function CreateTicketedRoom() {
  const navigate = useNavigate();
  const { createRoom } = useAppContext();
  const [step, setStep] = useState('intro'); // intro, form, success, preview, boost, payment, boost_success
  const [formData, setFormData] = useState({
    title: '', details: '', price: '', spots: '', date: '', time: '', location: ''
  });
  const [selectedBoost, setSelectedBoost] = useState(null);

  const earnings = (Number(formData.price || 0) * Number(formData.spots || 0) * 0.85).toFixed(0);

  if (step === 'intro') {
    return (
      <div className="animate-fade-in page-container" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ paddingBottom: '24px' }}><span onClick={() => navigate(-1)} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span></div>
        <div style={{ flex: 1, paddingTop: '16px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '800', lineHeight: '1.2', marginBottom: '8px' }}>Ticketed MushRoom</h1>
          <p className="text-secondary" style={{ fontSize: '18px', marginBottom: '40px' }}>Charge per person. We handle payments.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', marginBottom: '40px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>💰</div><div><h3 style={{ fontWeight: '700', fontSize: '18px' }}>Set your own ticket price</h3></div></div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>👥</div><div><h3 style={{ fontWeight: '700', fontSize: '18px' }}>Host unlimited people</h3></div></div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>🔒</div><div><h3 style={{ fontWeight: '700', fontSize: '18px' }}>Secure payments</h3></div></div>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>⚡</div><div><h3 style={{ fontWeight: '700', fontSize: '18px' }}>We take a small platform fee (15%)</h3></div></div>
          </div>
        </div>
        <div style={{ paddingBottom: '24px' }}>
          <Button onClick={() => setStep('form')} className="w-full">Create Paid MushRoom 🚀</Button>
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#A0A0A0', marginTop: '16px', fontWeight: '500' }}>Payments are collected upfront. No last-minute cancellations drama.</p>
        </div>
      </div>
    );
  }

  if (step === 'form') {
    return (
      <div className="animate-slide-up page-container" style={{ paddingBottom: '40px' }}>
        <div style={{ paddingBottom: '16px' }}><span onClick={() => setStep('intro')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span></div>
        <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '32px' }}>Create Paid MushRoom</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Input label="Title?" placeholder="e.g. Standup Comedy Open Mic" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          
          <div className="mush-input-wrapper">
            <label className="mush-label">What's this about?</label>
            <textarea className="mush-input" rows={4} placeholder="What is it in detail ?" value={formData.details} onChange={e => setFormData({...formData, details: e.target.value})} />
          </div>

          <div className="mush-input-wrapper">
            <label className="mush-label">Add images/videos</label>
            <div className="flex-center" style={{ width: '100%', height: '120px', border: '1px dashed #A0A0A0', borderRadius: '12px', backgroundColor: '#F7F7F7', cursor: 'pointer', flexDirection: 'column', gap: '8px' }}>
              <Upload size={24} color="#A0A0A0"/>
              <span style={{ fontSize: '14px', color: '#A0A0A0' }}>Upload from gallery</span>
            </div>
            <span style={{ fontSize: '12px', color: '#A0A0A0' }}>Show the vibe. Good photos = faster fills 👀</span>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flex: 1 }}>
              <Input label="Price per person" type="number" placeholder="₹ ___" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>
            <div style={{ flex: 1 }}>
              <Input label="How many spots?" type="number" placeholder="50" value={formData.spots} onChange={e => setFormData({...formData, spots: e.target.value})} />
              <span style={{ fontSize: '12px', color: '#A0A0A0', marginTop: '-12px', display: 'block' }}>Keep it limited. It fills faster.</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flex: 1 }}><Input label="Date" type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} /></div>
            <div style={{ flex: 1 }}><Input label="Time" type="time" value={formData.time} onChange={e => setFormData({...formData, time: e.target.value})} /></div>
          </div>

          <div>
            <Input label="Location" placeholder="Map + manual input" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
            <span style={{ fontSize: '12px', color: '#A0A0A0', marginTop: '4px', display: 'block' }}>Add exact spot for easy reach</span>
          </div>

          <div style={{ backgroundColor: 'var(--brand-red-light)', padding: '16px', borderRadius: '12px', marginTop: '8px', border: '1px solid var(--brand-red)' }}>
            <span style={{ fontWeight: '700', color: 'var(--brand-red)', display: 'block', marginBottom: '4px' }}>Earnings Preview</span>
            <span style={{ color: '#000', fontWeight: '600' }}>Fill all spots → you make ₹{earnings}</span>
          </div>
          
          <div style={{ marginTop: '8px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <Lock size={14} color="#6B6B6B" />
            <span style={{ fontSize: '13px', color: '#6B6B6B', fontWeight: '500' }}>Money is collected in advance. You get paid after.</span>
          </div>

          <Button onClick={() => {
            createRoom({ ...formData, type: 'ticketed' });
            setStep('success');
          }} disabled={!formData.title || !formData.price || !formData.spots || !formData.date}>
            Submit
          </Button>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="animate-scale-in flex-center" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', flexDirection: 'column', padding: '24px' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>🚀</div>
        <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#000000', marginBottom: '8px' }}>It's live</h1>
        <p className="text-secondary" style={{ fontSize: '18px', marginBottom: '40px' }}>Now it starts filling</p>
        
        <div style={{ width: '100%', maxWidth: '300px' }}>
          <Button onClick={() => setStep('preview')} className="w-full">PREVIEW</Button>
        </div>
      </div>
    );
  }

  if (step === 'preview') {
    return (
      <div className="animate-fade-in page-container" style={{ backgroundColor: '#F9F9F9', minHeight: '100vh' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '24px', textAlign: 'center' }}>Mini Preview</h2>
        
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', overflow: 'hidden', border: '1px solid #E5E5E5', marginBottom: '32px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div style={{ height: '180px', backgroundColor: '#E0E0E0' }}></div>
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: '700' }}>{formData.title}</h3>
              <span style={{ backgroundColor: 'var(--brand-red-light)', color: 'var(--brand-red)', padding: '4px 12px', borderRadius: '20px', fontWeight: '700', fontSize: '14px' }}>₹{formData.price}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={16} /> {formData.date} at {formData.time}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={16} /> {formData.location}</div>
            </div>
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #EFEFEF', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600' }}>Spots</span>
              <span style={{ color: 'var(--brand-red)', fontWeight: '700' }}>0/{formData.spots}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <Button className="w-full" style={{ marginBottom: '8px' }}>Share it</Button>
            <span style={{ fontSize: '12px', color: '#6B6B6B', display: 'block', textAlign: 'center' }}>Fills faster when shared (WhatsApp, IG, Link)</span>
          </div>
          <Button variant="secondary" className="w-full">View your MushRoom</Button>
          <div 
            onClick={() => setStep('boost')}
            style={{ backgroundColor: '#FFF5F5', border: '1px dashed var(--brand-red)', padding: '16px', borderRadius: '12px', textAlign: 'center', color: 'var(--brand-red)', fontWeight: '700', cursor: 'pointer', marginTop: '16px' }}
          >
            Boost this MushRoom ⚡
          </div>
        </div>
      </div>
    );
  }

  if (step === 'boost') {
    const boosts = [
      { id: 'starter', title: 'Starter Boost', price: 59, desc: 'Show it to more people nearby', duration: '24 hours' },
      { id: 'fast', title: 'Fast Fill Boost', price: 149, desc: 'Higher visibility, Priority in feed', duration: '48 hours', recommended: true },
      { id: 'max', title: 'Max Boost', price: 299, desc: 'Top placement, Max reach', duration: '72 hours' }
    ];

    return (
      <div className="animate-slide-up page-container" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', paddingBottom: '120px' }}>
        <div style={{ paddingBottom: '16px' }}><span onClick={() => setStep('preview')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span></div>
        <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Fill your MushRoom faster ⚡</h1>
        <p className="text-secondary" style={{ marginBottom: '32px' }}>Get to the top of the exploring feeds.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {boosts.map(b => (
            <div 
              key={b.id}
              onClick={() => setSelectedBoost(b)}
              style={{
                border: `2px solid ${selectedBoost?.id === b.id ? 'var(--brand-red)' : '#EFEFEF'}`,
                backgroundColor: selectedBoost?.id === b.id ? 'var(--brand-red-light)' : '#FFFFFF',
                borderRadius: '16px', padding: '20px', cursor: 'pointer', position: 'relative'
              }}
            >
              {b.recommended && <div style={{ position: 'absolute', top: '-10px', right: '20px', backgroundColor: 'var(--brand-red)', color: '#fff', fontSize: '10px', fontWeight: '800', padding: '4px 8px', borderRadius: '12px', textTransform: 'uppercase' }}>Recommended</div>}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: selectedBoost?.id === b.id ? 'var(--brand-red)' : '#000' }}>{b.title}</h3>
                <span style={{ fontSize: '18px', fontWeight: '800' }}>₹{b.price}</span>
              </div>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>{b.desc}</p>
              <span style={{ fontSize: '12px', fontWeight: '600', color: '#000' }}>Duration: {b.duration}</span>
            </div>
          ))}
        </div>

        <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '24px', backgroundColor: '#FFFFFF', borderTop: '1px solid #EFEFEF' }}>
          <Button onClick={() => setStep('payment')} disabled={!selectedBoost} className="w-full">
            Continue →
          </Button>
        </div>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="animate-fade-in page-container flex-center" style={{ flexDirection: 'column', backgroundColor: '#FFFFFF', minHeight: '100vh', margin: '-32px -24px -90px -24px', padding: '40px 24px' }}>
        <div style={{ width: '100%' }}>
          <div style={{ paddingBottom: '32px' }}><span onClick={() => setStep('boost')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span></div>
          <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '32px' }}>Checkout</h1>
          
          <div style={{ backgroundColor: '#F9F9F9', borderRadius: '16px', padding: '24px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: '#6B6B6B' }}>{selectedBoost.title}</span>
              <span style={{ fontWeight: '600' }}>₹{selectedBoost.price}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #E5E5E5', paddingTop: '16px', fontWeight: '800', fontSize: '20px' }}>
              <span>Total</span>
              <span>₹{selectedBoost.price}</span>
            </div>
            <div style={{ marginTop: '16px', fontSize: '12px', color: '#A0A0A0' }}>For Event: {formData.title || 'Your Room'}</div>
          </div>

          <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Payment Method</h3>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '40px' }}>
            <div className="flex-center" style={{ flex: 1, padding: '16px', border: '2px solid var(--brand-red)', borderRadius: '12px', color: 'var(--brand-red)', fontWeight: '600', backgroundColor: 'var(--brand-red-light)' }}>UPI</div>
            <div className="flex-center" style={{ flex: 1, padding: '16px', border: '1px solid #E5E5E5', borderRadius: '12px', color: '#6B6B6B', fontWeight: '500' }}>Cards</div>
          </div>

          <Button onClick={() => setStep('boost_success')} className="w-full">
            Pay ₹{selectedBoost.price}
          </Button>
        </div>
      </div>
    );
  }

  if (step === 'boost_success') {
    return (
      <div className="animate-scale-in flex-center" style={{ backgroundColor: '#FFFFFF', minHeight: '100vh', flexDirection: 'column', padding: '24px' }}>
        <div style={{ fontSize: '64px', marginBottom: '16px' }}>⚡</div>
        <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#000000', marginBottom: '8px' }}>Boost is live</h1>
        <p className="text-secondary" style={{ fontSize: '18px', marginBottom: '40px' }}>Now it gets more visibility</p>
        
        <div style={{ width: '100%', maxWidth: '300px' }}>
          <Button onClick={() => navigate('/app/swipe')} className="w-full">Done</Button>
        </div>
      </div>
    );
  }

  return null;
}
