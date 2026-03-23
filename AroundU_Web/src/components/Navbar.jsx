import { Bell, Search } from 'lucide-react';
import './Navbar.css';

export function Navbar() {
  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand text-gradient">AroundU</div>
      <div className="nav-actions">
        <button className="btn-icon"><Search size={20} /></button>
        <button className="btn-icon">
          <Bell size={20} />
          <span className="badge"></span>
        </button>
      </div>
    </nav>
  );
}
