import { Users } from 'lucide-react';
import './Tribes.css';

const MOCK_TRIBES = [
  { id: 1, name: 'Tech & Startup BLR', members: 1240, category: 'Technology', image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'Weekend Hikers', members: 856, category: 'Sports', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Indie Artists', members: 432, category: 'Art', image: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f11075?q=80&w=600&auto=format&fit=crop' },
  { id: 4, name: 'Foodies Alert', members: 2100, category: 'Food & Drink', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop' }
];

export function Tribes() {
  return (
    <div className="tribes-page">
      <header className="page-header">
        <h1>Find Your <span className="text-gradient">Tribe</span></h1>
        <p className="subtitle">Join communities that share your vibe.</p>
      </header>
      
      <div className="search-bar glass-panel">
        <input type="text" placeholder="Search for interests, hobbies..." className="search-input" />
      </div>

      <div className="tribes-grid">
        {MOCK_TRIBES.map(tribe => (
          <div key={tribe.id} className="tribe-card glass-panel">
            <div className="tribe-image" style={{ backgroundImage: `url(${tribe.image})` }}>
              <div className="tribe-category">{tribe.category}</div>
            </div>
            <div className="tribe-info">
              <h3>{tribe.name}</h3>
              <div className="tribe-stats">
                <Users size={14} className="icon-accent" />
                <span>{tribe.members} Members</span>
              </div>
              <button className="btn btn-primary btn-sm btn-full">Join Tribe</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
