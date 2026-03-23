import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Crown, Shield, Bell, User, MonitorSmartphone } from 'lucide-react';
import Button from '../../components/Button';

export default function Settings() {
  const navigate = useNavigate();
  const [view, setView] = useState('menu'); // menu, membership, notifications, preferences, safety

  const MENU_ITEMS = [
    { id: 'account', title: 'Account', icon: User, onClick: () => {} },
    { id: 'membership', title: 'Mushroom Membership', icon: Crown, onClick: () => setView('membership'), color: 'var(--brand-red)' },
    { id: 'notifications', title: 'Notifications', icon: Bell, onClick: () => setView('notifications') },
    { id: 'safety', title: 'Safety & Help', icon: Shield, onClick: () => setView('safety') },
    { id: 'preferences', title: 'App Preferences', icon: MonitorSmartphone, onClick: () => setView('preferences') }
  ];

  const Toggle = ({ on, disabled }) => (
    <div style={{ width: '48px', height: '28px', backgroundColor: on ? 'var(--status-success)' : '#E0E0E0', borderRadius: '14px', position: 'relative', opacity: disabled ? 0.5 : 1, transition: 'all 0.2s' }}>
      <div style={{ width: '24px', height: '24px', backgroundColor: '#fff', borderRadius: '50%', position: 'absolute', [on ? 'right' : 'left']: '2px', top: '2px', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
    </div>
  );

  if (view === 'membership') {
    return (
      <div className="animate-slide-up page-container" style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', paddingBottom: '100px' }}>
        <div style={{ paddingBottom: '24px', display: 'flex', alignItems: 'center' }}>
          <span onClick={() => setView('menu')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
        </div>
        
        <div className="flex-center" style={{ marginBottom: '32px', flexDirection: 'column' }}>
          <Crown size={64} color="var(--brand-red)" style={{ marginBottom: '16px' }} />
          <h1 style={{ fontSize: '28px', fontWeight: '800', textAlign: 'center' }}>Mushroom Plus</h1>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>🚀</div><div><p style={{ fontWeight: '700', fontSize: '16px' }}>Rooms fill faster</p><p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Priority boosting for your rooms</p></div></div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>✈️</div><div><p style={{ fontWeight: '700', fontSize: '16px' }}>Travel mode</p><p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Host a room in any city globally</p></div></div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>♾️</div><div><p style={{ fontWeight: '700', fontSize: '16px' }}>Unlimited rooms</p><p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>No more 1-room-per-day limit</p></div></div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>👁️</div><div><p style={{ fontWeight: '700', fontSize: '16px' }}>See who requested</p><p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Reduce uncertainty before joining</p></div></div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}><div style={{ fontSize: '28px' }}>🎟️</div><div><p style={{ fontWeight: '700', fontSize: '16px' }}>Premium access</p><p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Join premium-only activity rooms</p></div></div>
        </div>

        <Button className="w-full" onClick={() => setView('menu')}>Subscribe for ₹499/mo</Button>
      </div>
    );
  }

  if (view === 'notifications') {
    return (
      <div className="animate-slide-up page-container" style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', paddingBottom: '100px' }}>
        <div style={{ paddingBottom: '24px', display: 'flex', alignItems: 'center' }}>
          <span onClick={() => setView('menu')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '40px' }}>Notifications</h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><p style={{ fontWeight: '700', fontSize: '18px' }}>Room notifications</p></div>
            <Toggle on={true} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><p style={{ fontWeight: '700', fontSize: '18px' }}>Room invites</p></div>
            <Toggle on={true} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><p style={{ fontWeight: '700', fontSize: '18px' }}>Reputation updates</p><p style={{ fontSize: '13px', color: '#A0A0A0' }}>Required by guidelines</p></div>
            <Toggle on={false} disabled={true} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><p style={{ fontWeight: '700', fontSize: '18px' }}>Make profile public</p></div>
            <Toggle on={true} />
          </div>
        </div>
      </div>
    );
  }

  if (view === 'safety' || view === 'preferences') {
    return (
      <div className="animate-slide-up page-container" style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', paddingBottom: '100px' }}>
        <div style={{ paddingBottom: '24px', display: 'flex', alignItems: 'center' }}>
          <span onClick={() => setView('menu')} style={{ fontWeight: '600', cursor: 'pointer' }}>← Back</span>
        </div>
        <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '40px', textTransform: 'capitalize' }}>{view}</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontWeight: '700', fontSize: '18px' }}>Dark Mode</p>
            <Toggle on={false} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ fontWeight: '700', fontSize: '18px' }}>Sound & Haptics</p>
            <Toggle on={true} />
          </div>
          <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #EFEFEF' }}>
            <p style={{ fontWeight: '700', fontSize: '18px', color: 'var(--brand-red)' }}>Clear Cache</p>
          </div>
        </div>
      </div>
    );
  }

  // view === 'menu'
  return (
    <div className="animate-fade-in page-container" style={{ minHeight: '100vh', backgroundColor: '#FFFFFF', paddingBottom: '120px' }}>
      <div style={{ paddingBottom: '24px', display: 'flex', alignItems: 'center' }}>
        <span onClick={() => navigate(-1)} style={{ fontWeight: '600', cursor: 'pointer' }}>← Profile</span>
      </div>
      <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '32px' }}>Settings</h1>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div 
              key={item.id} 
              onClick={item.onClick}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #EFEFEF', cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <Icon size={24} color={item.color || '#000'} />
                <span style={{ fontSize: '18px', fontWeight: '600', color: item.color || '#000' }}>{item.title}</span>
              </div>
              <ChevronRight size={24} color="#A0A0A0" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
