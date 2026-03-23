import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import { Share2, Zap, MessageSquare } from 'lucide-react';

export default function RoomDetails() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('chat'); // chat, details
  const [boostScreen, setBoostScreen] = useState(false);

  if (boostScreen) {
    return (
      <div className="animate-slide-up" style={{ padding: '24px', paddingTop: '40px', minHeight: '100vh' }}>
        <span onClick={() => setBoostScreen(false)} style={{ fontWeight: '600', cursor: 'pointer', display: 'block', marginBottom: '24px' }}>← Back</span>
        <h1 style={{ fontSize: '28px', marginBottom: '32px' }}>Fill your MushRoom faster ⚡</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Boost Option 1 */}
          <div style={{ border: '2px solid #E5E5E5', borderRadius: '12px', padding: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Starter Boost</h3>
              <span style={{ fontSize: '20px', fontWeight: '800' }}>₹59</span>
            </div>
            <p className="text-secondary" style={{ marginBottom: '4px' }}>Show it to more people nearby</p>
            <p style={{ fontSize: '12px', marginBottom: '16px' }}>• Slight visibility bump<br/>• Duration: 24 hours</p>
            <Button onClick={() => setBoostScreen(false)} className="w-full">Continue →</Button>
          </div>

          {/* Boost Option 2 */}
          <div style={{ border: '2px solid var(--brand-red)', borderRadius: '12px', padding: '16px', backgroundColor: 'var(--brand-red-light)' }}>
            <div style={{ position: 'absolute', top: '-10px', right: '16px', backgroundColor: 'var(--brand-red)', color: '#fff', fontSize: '10px', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>RECOMMENDED</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--brand-red)' }}>Fast Fill Boost</h3>
              <span style={{ fontSize: '20px', fontWeight: '800', color: 'var(--brand-red)' }}>₹149</span>
            </div>
            <p className="text-secondary" style={{ marginBottom: '4px' }}>Fill spots faster</p>
            <p style={{ fontSize: '12px', marginBottom: '16px' }}>• Higher visibility<br/>• Priority in feed<br/>• Duration: 48 hours</p>
            <Button onClick={() => setBoostScreen(false)} className="w-full">Continue →</Button>
          </div>
          
          {/* Boost Option 3 */}
          <div style={{ border: '2px solid #000', borderRadius: '12px', padding: '16px', backgroundColor: '#000', color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700' }}>Max Boost</h3>
              <span style={{ fontSize: '20px', fontWeight: '800' }}>₹299</span>
            </div>
            <p style={{ opacity: 0.8, marginBottom: '4px' }}>Top of the list</p>
            <p style={{ fontSize: '12px', marginBottom: '16px', opacity: 0.8 }}>• Top placement<br/>• Max reach<br/>• Duration: 72 hours</p>
            <Button onClick={() => setBoostScreen(false)} style={{ backgroundColor: '#fff', color: '#000' }} className="w-full">Continue →</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header Info */}
      <div style={{ padding: '24px 24px 16px 24px', backgroundColor: '#fff', borderBottom: '1px solid var(--card-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
          <span onClick={() => navigate('/app/swipe')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Share2 size={20} />
            <Zap size={20} onClick={() => setBoostScreen(true)} color="var(--brand-red)" style={{ cursor: 'pointer' }} />
          </div>
        </div>
        
        <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '4px' }}>Coffee Hangout ☕</h1>
        <p className="text-secondary" style={{ fontSize: '14px', marginBottom: '4px' }}>Blue Tokai, BKC</p>
        <p className="text-secondary" style={{ fontSize: '14px', marginBottom: '16px' }}>Today, 3:00 PM</p>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#000', border: '2px solid #fff' }}></div>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ccc', border: '2px solid #fff', marginLeft: '-12px' }}></div>
          </div>
          <span style={{ fontSize: '14px', fontWeight: '600' }}>2/6 joined</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--card-border)' }}>
        <div 
          onClick={() => setTab('details')}
          style={{ flex: 1, textAlign: 'center', padding: '16px', fontWeight: tab === 'details' ? '600' : '500', color: tab === 'details' ? 'var(--brand-red)' : 'var(--text-secondary)', borderBottom: tab === 'details' ? '2px solid var(--brand-red)' : 'none', cursor: 'pointer' }}
        >
          Details
        </div>
        <div 
          onClick={() => setTab('chat')}
          style={{ flex: 1, textAlign: 'center', padding: '16px', fontWeight: tab === 'chat' ? '600' : '500', color: tab === 'chat' ? 'var(--brand-red)' : 'var(--text-secondary)', borderBottom: tab === 'chat' ? '2px solid var(--brand-red)' : 'none', cursor: 'pointer' }}
        >
          Chat
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', backgroundColor: 'var(--bg-secondary)', padding: '24px' }}>
        {tab === 'details' ? (
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '12px' }}>About this plan</h3>
            <p style={{ lineHeight: '1.6', marginBottom: '24px' }}>Just looking for someone to grab coffee with and rant about the week. Nothing serious!</p>
            <Button variant="secondary" className="w-full">Leave Room</Button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', paddingBottom: '20px' }}>
              <div style={{ alignSelf: 'center', backgroundColor: '#E5E5E5', padding: '4px 12px', borderRadius: '12px', fontSize: '12px', color: 'var(--text-secondary)' }}>You're in 🍄 Say hi</div>
              <Button style={{ alignSelf: 'center', padding: '8px 16px', borderRadius: '20px', fontSize: '14px' }}>I'm coming ✅</Button>
              <div style={{ alignSelf: 'flex-start', backgroundColor: '#fff', padding: '12px', borderRadius: '12px', borderBottomLeftRadius: '0', border: '1px solid var(--card-border)' }}>
                <p style={{ fontWeight: '600', fontSize: '12px', marginBottom: '4px' }}>Disha (Host)</p>
                <p>Hey guys! Looking forward to this.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
              <input type="text" placeholder="Message..." style={{ flex: 1, padding: '12px', borderRadius: '24px', border: '1px solid var(--input-border)', outline: 'none' }} />
              <div className="flex-center" style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: 'var(--brand-red)', color: '#fff', cursor: 'pointer' }}>
                ↑
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
