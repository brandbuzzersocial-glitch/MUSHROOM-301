import { Calendar, MapPin, Tag } from 'lucide-react';
import './Create.css';

export function Create() {
  return (
    <div className="create-page">
      <header className="page-header">
        <h1>Host a <span className="text-gradient">Plan</span></h1>
        <p className="subtitle">Bring people together for something fun.</p>
      </header>

      <div className="form-container glass-panel">
        <form className="create-form" onSubmit={(e) => e.preventDefault()}>
          
          <div className="form-group">
            <label>What's the plan?</label>
            <input type="text" placeholder="e.g. Weekend Trek to Nandi Hills" className="form-input" />
          </div>

          <div className="form-group">
            <label>Category</label>
            <div className="input-with-icon">
              <Tag size={18} className="input-icon" />
              <select className="form-input select-input">
                <option>Outdoors & Adventure</option>
                <option>Food & Drink</option>
                <option>Music & Arts</option>
                <option>Tech & Networking</option>
                <option>Sports</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Location</label>
            <div className="input-with-icon">
              <MapPin size={18} className="input-icon" />
              <input type="text" placeholder="Add a venue or link" className="form-input" />
            </div>
          </div>

          <div className="form-group">
            <label>Date & Time</label>
            <div className="input-with-icon">
              <Calendar size={18} className="input-icon" />
              <input type="datetime-local" className="form-input" />
            </div>
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea 
              placeholder="Tell people what to expect..." 
              className="form-input textarea-input"
              rows={4}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary btn-submit">
            Publish Plan
          </button>
        </form>
      </div>
    </div>
  );
}
