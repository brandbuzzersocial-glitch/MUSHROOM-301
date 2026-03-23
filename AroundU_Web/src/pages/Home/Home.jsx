import { useState } from 'react';
import { PlanCard } from '../../components/PlanCard';
import './Home.css';

const CITIES = ['Bengaluru', 'Kolkata', 'Hyderabad', 'Pune', 'NCR'];

const MOCK_PLANS = [
  {
    id: 1,
    title: 'Weekend Trek to Nandi Hills',
    location: 'Nandi Hills Basecamp',
    time: 'Sat, 5:30 AM',
    category: 'Outdoors',
    attendees: 12,
    city: 'Bengaluru',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Indie Music Night at Koramangala',
    location: 'The Humming Tree',
    time: 'Fri, 8:00 PM',
    category: 'Music',
    attendees: 45,
    city: 'Bengaluru',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Street Photography Walk',
    location: 'Park Street',
    time: 'Sun, 4:00 PM',
    category: 'Art & Culture',
    attendees: 8,
    city: 'Kolkata',
    image: 'https://images.unsplash.com/photo-1552168300-d261ae79ebca?q=80&w=1000&auto=format&fit=crop'
  }
];

export function Home() {
  const [activeCity, setActiveCity] = useState('Bengaluru');

  const filteredPlans = MOCK_PLANS.filter(plan => plan.city === activeCity);

  return (
    <div className="home-page">
      <header className="home-header">
        <h1 className="greeting">Look <span className="text-gradient">AroundU</span>.</h1>
        <p className="subtitle">Connect with like-minded people.</p>
      </header>
      
      <section className="cities-section">
        <h2 className="section-title">Happening Around You</h2>
        <div className="cities-scroll">
          {CITIES.map(city => (
            <button 
              key={city}
              className={`city-pill ${activeCity === city ? 'active' : ''}`}
              onClick={() => setActiveCity(city)}
            >
              {city}
            </button>
          ))}
        </div>
      </section>

      <section className="plans-feed">
        {filteredPlans.length > 0 ? (
          filteredPlans.map(plan => (
            <PlanCard key={plan.id} plan={plan} />
          ))
        ) : (
          <div className="empty-state glass-panel">
            <p>No plans happening in {activeCity} currently.</p>
            <button className="btn btn-primary" style={{marginTop: '1rem'}}>Create a Plan</button>
          </div>
        )}
      </section>
    </div>
  );
}
