import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import BottomNav from './components/BottomNav';

// Onboarding Pages (to be implemented)
import Splash from './pages/Onboarding/Splash';
import Intro from './pages/Onboarding/Intro';
import Login from './pages/Onboarding/Login';
import Rules from './pages/Onboarding/Rules';

// Profile Setup Pages (to be implemented)
import Setup from './pages/ProfileSetup/Setup';
import Interests from './pages/ProfileSetup/Interests';

// Main App Pages (to be implemented)
import Swipe from './pages/Main/Swipe';
import Explore from './pages/Main/Explore';
import Trending from './pages/Main/Trending';

import DMs from './pages/Main/DMs';
import Profile from './pages/Main/Profile';

// Room Pages (to be implemented)
import CreateRoom from './pages/MushRoom/CreateRoom';
import CreateTicketedRoom from './pages/MushRoom/CreateTicketedRoom';
import RoomDetails from './pages/MushRoom/RoomDetails';
import HostedRooms from './pages/MushRoom/HostedRooms';
import JoinedRooms from './pages/MushRoom/JoinedRooms';

import Settings from './pages/Main/Settings';
import CreatePost from './pages/Main/CreatePost';

// Layout wrapper for pages with bottom navigation
const MainLayout = () => {
  return (
    <div className="page-container">
      <Outlet />
      <BottomNav />
    </div>
  );
};

// Layout wrapper for full screen pages (no bottom nav)
const FullScreenLayout = () => {
  return (
    <div className="page-container" style={{ paddingBottom: '24px' }}>
      <Outlet />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Full Screen Flows */}
        <Route element={<FullScreenLayout />}>
          <Route path="/" element={<Splash />} />
          <Route path="/intro" element={<Intro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/rules" element={<Rules />} />
          
          <Route path="/setup" element={<Setup />} />
          <Route path="/interests" element={<Interests />} />
          
          <Route path="/room/create" element={<CreateRoom />} />
          <Route path="/room/create-ticketed" element={<CreateTicketedRoom />} />
          <Route path="/room/hosted" element={<HostedRooms />} />
          <Route path="/room/joined" element={<JoinedRooms />} />
          <Route path="/room/:id" element={<RoomDetails />} />
          
          <Route path="/settings" element={<Settings />} />
          <Route path="/post/create" element={<CreatePost />} />
        </Route>

        {/* Main App with Bottom Navigation */}
        <Route path="/app" element={<MainLayout />}>
          <Route index element={<Navigate to="/app/swipe" replace />} />
          <Route path="swipe" element={<Swipe />} />
          <Route path="explore" element={<Explore />} />
          <Route path="trending" element={<Trending />} />
          <Route path="dm" element={<DMs />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
