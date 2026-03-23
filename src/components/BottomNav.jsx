import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { User, Compass, Layers, Zap, MessageCircle, Plus } from 'lucide-react';
import '../components.css';

export default function BottomNav() {
  const navigate = useNavigate();

  return (
    <nav className="mush-bottom-nav">
      <NavLink to="/app/profile" className={({ isActive }) => `mush-nav-item ${isActive ? 'active' : ''}`}>
        <User size={22} />
        <span>Profile</span>
      </NavLink>
      <NavLink to="/app/explore" className={({ isActive }) => `mush-nav-item ${isActive ? 'active' : ''}`}>
        <Compass size={22} />
        <span>Explore</span>
      </NavLink>
      <NavLink to="/app/swipe" className={({ isActive }) => `mush-nav-fab ${isActive ? 'active' : ''}`}>
        <Layers size={24} />
      </NavLink>
      <NavLink to="/app/trending" className={({ isActive }) => `mush-nav-item ${isActive ? 'active' : ''}`}>
        <Zap size={22} />
        <span>Trending</span>
      </NavLink>
      <NavLink to="/app/dm" className={({ isActive }) => `mush-nav-item ${isActive ? 'active' : ''}`}>
        <MessageCircle size={22} />
        <span>DM</span>
      </NavLink>
    </nav>
  );
}
