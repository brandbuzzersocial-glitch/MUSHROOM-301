import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { Camera, Edit3 } from 'lucide-react';

export default function CreatePost() {
  const navigate = useNavigate();
  const [type, setType] = useState('picker'); // picker, image, thought
  const [content, setContent] = useState('');

  if (type === 'image') {
    return (
      <div className="animate-slide-up" style={{ padding: '24px', paddingTop: '40px', minHeight: '100vh' }}>
        <span onClick={() => setType('picker')} style={{ fontWeight: '600', cursor: 'pointer', display: 'block', marginBottom: '24px' }}>← Back</span>
        <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>Post Image 📷</h1>
        
        <div className="flex-center" style={{ width: '100%', height: '300px', backgroundColor: '#F7F7F7', border: '2px dashed var(--input-border)', borderRadius: '16px', marginBottom: '24px', cursor: 'pointer' }}>
          <Camera size={32} color="var(--text-placeholder)" />
        </div>
        
        <Input 
          type="textarea"
          placeholder="Write something..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        
        <div style={{ marginTop: '24px' }}>
          <Button onClick={() => navigate('/app/profile')}>Post</Button>
        </div>
      </div>
    );
  }

  if (type === 'thought') {
    return (
      <div className="animate-slide-up" style={{ padding: '24px', paddingTop: '40px', minHeight: '100vh' }}>
        <span onClick={() => setType('picker')} style={{ fontWeight: '600', cursor: 'pointer', display: 'block', marginBottom: '24px' }}>← Back</span>
        <h1 style={{ fontSize: '24px', marginBottom: '24px' }}>Post your thought ✍️</h1>
        
        <textarea 
          placeholder="What's on your mind? (min 10 words)"
          style={{ width: '100%', height: '300px', padding: '16px', borderRadius: '16px', border: '1px solid var(--input-border)', fontSize: '18px', resize: 'none', outline: 'none', fontFamily: 'inherit' }}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        
        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
          <Button variant="secondary" className="w-full">Save Draft</Button>
          <Button onClick={() => navigate('/app/profile')} className="w-full">Publish</Button>
        </div>
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--brand-red)', cursor: 'pointer' }}>View Drafts →</span>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '24px', paddingTop: '40px', minHeight: '100vh' }}>
      <span onClick={() => navigate('/app/profile')} style={{ fontWeight: '600', cursor: 'pointer', display: 'block', marginBottom: '24px' }}>← Cancel</span>
      <h1 style={{ fontSize: '32px', marginBottom: '40px' }}>Create Post</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div 
          onClick={() => setType('image')}
          style={{ padding: '32px', backgroundColor: '#fff', border: '1px solid var(--card-border)', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}
        >
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--brand-red-light)', color: 'var(--brand-red)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Camera size={24} />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Post Image</h2>
        </div>

        <div 
          onClick={() => setType('thought')}
          style={{ padding: '32px', backgroundColor: '#fff', border: '1px solid var(--card-border)', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.02)' }}
        >
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F7F7F7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Edit3 size={24} />
          </div>
          <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Post Thought</h2>
        </div>
      </div>
    </div>
  );
}
