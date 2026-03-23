import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Input from '../../components/Input';

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone'); // phone | otp
  const [countdown, setCountdown] = useState(0);

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      setStep('otp');
      setCountdown(30);
      const timer = setInterval(() => {
        setCountdown(prev => { if (prev <= 1) { clearInterval(timer); return 0; } return prev - 1; });
      }, 1000);
    }
  };

  const handleVerify = () => {
    if (otp.length >= 4) navigate('/rules');
  };

  return (
    <div className="animate-slide-up page-container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '80px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '800', marginBottom: '8px' }}>Welcome to Mushroom 🍄</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginBottom: '40px' }}>
        Enter your number to get started
      </p>

      {step === 'phone' ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
            <div className="mush-input-container" style={{ width: '100px' }}>
              <label className="mush-label">Code</label>
              <select className="mush-input">
                <option>🇮🇳 +91</option>
                <option>🇺🇸 +1</option>
                <option>🇬🇧 +44</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <Input label="Phone Number" type="tel" placeholder="10-digit number" value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))} />
            </div>
          </div>
          <Button onClick={handleSendOTP} disabled={phone.length < 10}>Send OTP</Button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            OTP sent to +91 {phone}
          </p>
          <Input label="Enter OTP" type="text" placeholder="4 or 6 digit code" value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} />
          <Button onClick={handleVerify} disabled={otp.length < 4}>Next</Button>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
            <span onClick={() => countdown === 0 && handleSendOTP()}
              style={{ color: countdown > 0 ? 'var(--text-placeholder)' : 'var(--brand-red)', fontWeight: '600', cursor: countdown === 0 ? 'pointer' : 'default' }}>
              {countdown > 0 ? `Resend OTP (${countdown}s)` : 'Resend OTP'}
            </span>
            <span onClick={() => setStep('phone')} style={{ color: 'var(--brand-red)', fontWeight: '600', cursor: 'pointer' }}>
              Change number
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
