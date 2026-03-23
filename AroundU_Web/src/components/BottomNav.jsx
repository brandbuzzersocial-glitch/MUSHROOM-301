import { NavLink } from 'react-router-dom';
import { Compass, Users, PlusCircle, User } from 'lucide-react';
import './BottomNav.css';

export function BottomNav() {
  return (
    <nav className="bottom-nav glass-panel">
      <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
        <Compass size={24} />
        <span>Discover</span>
      </NavLink>
      <NavLink to="/tribes" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
        <Users size={24} />
        <span>Tribes</span>
      </NavLink>
      
      <div className="nav-item-create">
        <NavLink to="/create" className="btn-create">
          <div className="create-icon-wrapper">
            <PlusCircle size={28} color="white" />
          </div>
        </NavLink>
      </div>
      
      <NavLink to="/profile" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
        <User size={24} />
        <span>Profile</span>
      </NavLink>
    </nav>
  );
}
