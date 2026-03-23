import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

// Initial mock data
const INITIAL_USERS = [
  { id: 'u1', name: 'Kabir', username: 'kabir_runs', image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80' },
  { id: 'u2', name: 'Ananya', username: 'ananya_coffee', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80' },
  { id: 'u3', name: 'Riya', username: 'riya_clay', image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=400&q=80' }
];

const INITIAL_ROOMS = [
  { 
    id: 'r1', 
    hostId: 'u2', 
    hostName: 'Ananya',
    title: "Coffee and rant ☕", 
    location: "Blue Tokai, BKC", 
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80", 
    about: "Just venting about corporate life", 
    time: "Today, 5 PM",
    spots: 4,
    type: 'free',
    status: 'live' 
  },
  { 
    id: 'r2', 
    hostId: 'u1', 
    hostName: 'Kabir',
    title: "Sunday Run 🏃‍♂️", 
    location: "Cubbon Park", 
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80", 
    about: "5k run followed by breakfast", 
    time: "Sunday, 6 AM",
    spots: 10,
    type: 'free',
    status: 'live'
  },
  { 
    id: 'r3', 
    hostId: 'u3', 
    hostName: 'Riya',
    title: "Pottery Workshop 🏺", 
    location: "Clay Station", 
    image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=400&q=80", 
    about: "Trying out pottery for the first time", 
    time: "Sat, 4 PM",
    spots: 5,
    type: 'free',
    status: 'live'
  }
];

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [requests, setRequests] = useState([]);
  const [chats, setChats] = useState([]);

  // Load from local storage on mount (optional depending on persistence needs)
  useEffect(() => {
    const savedUser = localStorage.getItem('mushroom_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    
    const savedRooms = localStorage.getItem('mushroom_rooms');
    if (savedRooms) setRooms(JSON.parse(savedRooms));

    const savedRequests = localStorage.getItem('mushroom_requests');
    if (savedRequests) setRequests(JSON.parse(savedRequests));
  }, []);

  // Save to local storage
  useEffect(() => {
    if (currentUser) localStorage.setItem('mushroom_user', JSON.stringify(currentUser));
    localStorage.setItem('mushroom_rooms', JSON.stringify(rooms));
    localStorage.setItem('mushroom_requests', JSON.stringify(requests));
  }, [currentUser, rooms, requests]);

  // Auth Functions
  const login = (userData) => {
    const user = { ...userData, id: `u_${Date.now()}` };
    setCurrentUser(user);
    setUsers([...users, user]);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('mushroom_user');
  };

  // Room Functions
  const createRoom = (roomData) => {
    const newRoom = {
      ...roomData,
      id: `r_${Date.now()}`,
      hostId: currentUser.id,
      hostName: currentUser.name || "Me",
      status: 'live',
      createdAt: new Date().toISOString()
    };
    setRooms([newRoom, ...rooms]);
    return newRoom;
  };

  // Request Functions
  const requestJoinRoom = (roomId, message = '') => {
    const newReq = {
      id: `req_${Date.now()}`,
      roomId,
      userId: currentUser.id,
      userName: currentUser.name || "Me",
      userImage: currentUser.image,
      status: 'pending', // pending, accepted, rejected
      message,
      createdAt: new Date().toISOString()
    };
    setRequests([...requests, newReq]);
  };

  const updateRequestStatus = (requestId, status) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status } : req
    ));

    // If accepted, check if we need to mark room as full (optional complex logic)
  };

  return (
    <AppContext.Provider value={{
      currentUser, login, logout,
      users,
      rooms, createRoom,
      requests, requestJoinRoom, updateRequestStatus,
      chats
    }}>
      {children}
    </AppContext.Provider>
  );
};
