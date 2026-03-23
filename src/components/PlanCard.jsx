import React from 'react';
import { MapPin, Clock, Users } from 'lucide-react';
import Button from './Button';
import './PlanCard.css';

export default function PlanCard({ plan }) {
  return (
    <div className="plan-card">
      <div 
        className="plan-card-image"
        style={{ backgroundImage: `url(${plan.image})` }}
      >
        <div className="plan-badge">{plan.category}</div>
      </div>
      
      <div className="plan-card-content">
        <h3 className="plan-title">{plan.title}</h3>
        
        <div className="plan-details">
          <div className="plan-detail-item">
            <MapPin size={14} className="icon-accent" />
            <span>{plan.location}</span>
          </div>
          <div className="plan-detail-item">
            <Clock size={14} className="icon-accent" />
            <span>{plan.time}</span>
          </div>
        </div>
        
        <div className="plan-footer">
          <div className="attendees">
            <Users size={16} className="icon-accent" />
            <span>{plan.attendees} going (Remember the MUSHrules!)</span>
          </div>
          <Button className="w-full">Join Room</Button>
        </div>
      </div>
    </div>
  );
}
