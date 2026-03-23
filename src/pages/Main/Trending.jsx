import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Ticket } from 'lucide-react';

export default function Trending() {
  const navigate = useNavigate();

  const cities = [
    { name: 'Jaipur', image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=400&q=80', events: 12 },
    { name: 'Delhi', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&q=80', events: 24 },
    { name: 'Mumbai', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=400&q=80', events: 18 },
    { name: 'Bangalore', image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80', events: 15 },
  ];

  const events = [
    { id: 1, title: 'Rooftop Comedy Night', location: 'Jaipur', date: 'Mar 28', price: '₹299', image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&w=400&q=80', spots: 50 },
    { id: 2, title: 'Sunrise Yoga Session', location: 'Mumbai', date: 'Mar 29', price: '₹149', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=400&q=80', spots: 20 },
    { id: 3, title: 'Coffee & Code Meetup', location: 'Bangalore', date: 'Mar 30', price: 'Free', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80', spots: 15 },
  ];

  return (
    <div className="animate-fade-in page-container">
      <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px' }}>Trending</h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '24px' }}>Ticketed events near you</p>

      {/* City horizontal scroller */}
      <div className="mush-hscroll" style={{ marginBottom: '28px' }}>
        {cities.map(city => (
          <div key={city.name} style={{ width: '140px', borderRadius: '20px', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}>
            <img src={city.image} alt="" style={{ width: '140px', height: '100px', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '10px 12px', background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}>
              <p style={{ color: '#fff', fontWeight: '700', fontSize: '14px' }}>{city.name}</p>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>{city.events} events</p>
            </div>
          </div>
        ))}
      </div>

      {/* Events list */}
      <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px' }}>Upcoming Events</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {events.map(event => (
          <div key={event.id} style={{ display: 'flex', gap: '14px', padding: '16px', borderRadius: '20px', border: '1px solid var(--border-card)', background: '#fff', cursor: 'pointer' }}>
            <img src={event.image} alt="" style={{ width: '90px', height: '90px', borderRadius: '14px', objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ fontWeight: '700', fontSize: '15px', marginBottom: '4px' }}>{event.title}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                  <MapPin size={12} /> {event.location}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={12} /> {event.date}
                </p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mush-pill" style={{ background: event.price === 'Free' ? '#DCFCE7' : 'var(--brand-red-light)', color: event.price === 'Free' ? '#166534' : 'var(--brand-red)', fontWeight: '700' }}>
                  {event.price}
                </span>
                <span style={{ color: 'var(--text-placeholder)', fontSize: '12px' }}>{event.spots} spots</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
