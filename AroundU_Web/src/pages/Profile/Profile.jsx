import { Settings, MapPin, Edit3 } from 'lucide-react';
import { PlanCard } from '../../components/PlanCard';
import './Profile.css';

const MOCK_PROFILE = {
  name: 'Alex Rivera',
  username: '@arivera',
  bio: 'Photographer, foodie, and weekend explorer. Always up for a good cup of coffee.',
  location: 'Bengaluru, India',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
  stats: {
    hosted: 4,
    joined: 12,
    tribes: 3
  }
};

const MOCK_MY_PLANS = [
  {
    id: 1,
    title: 'Weekend Trek to Nandi Hills',
    location: 'Nandi Hills Basecamp',
    time: 'Sat, 5:30 AM',
    category: 'Outdoors',
    attendees: 12,
    city: 'Bengaluru',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=1000&auto=format&fit=crop'
  }
];

export function Profile() {
  return (
    <div className="profile-page">
      <header className="profile-header glass-panel">
        <div className="profile-actions">
          <button className="btn-icon"><Settings size={20} /></button>
        </div>
        
        <div className="profile-info-main">
          <div className="avatar-wrapper">
            <img src={MOCK_PROFILE.avatar} alt="Profile" className="profile-avatar" />
            <button className="btn-edit-avatar">
              <Edit3 size={14} />
            </button>
          </div>
          
          <h1 className="profile-name">{MOCK_PROFILE.name}</h1>
          <p className="profile-username text-gradient">{MOCK_PROFILE.username}</p>
          
          <div className="profile-location">
            <MapPin size={16} className="icon-accent" />
            <span>{MOCK_PROFILE.location}</span>
          </div>
          
          <p className="profile-bio">{MOCK_PROFILE.bio}</p>
        </div>

        <div className="profile-stats">
          <div className="stat-item">
            <span className="stat-value">{MOCK_PROFILE.stats.hosted}</span>
            <span className="stat-label">Hosted</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{MOCK_PROFILE.stats.joined}</span>
            <span className="stat-label">Joined</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{MOCK_PROFILE.stats.tribes}</span>
            <span className="stat-label">Tribes</span>
          </div>
        </div>
      </header>
      
      <section className="profile-plans">
        <h2 className="section-title">Your Plans</h2>
        <div className="plans-feed">
          {MOCK_MY_PLANS.map(plan => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      </section>
    </div>
  );
}
