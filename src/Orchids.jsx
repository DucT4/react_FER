import React, { useState } from 'react';
import OrchidCard from './OrchidCard';
import OrchidModal from './OrchidModal';
import ListOfOrchids from './ListOfOrchids';
import './Orchids.css';

const Orchids = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrchid, setSelectedOrchid] = useState(null);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  const openModal = (orchid) => {
    setSelectedOrchid(orchid);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedOrchid(null);
  };

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
  };

  return (
    <div className={`orchids-container ${isDarkTheme ? 'dark' : 'light'}`}>
      <div className="header">
        <h1>Orchids Collection</h1>
        <button className="theme-btn" onClick={toggleTheme}>
          {isDarkTheme ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
      
      <div className="orchids-grid">
        {ListOfOrchids.map((orchid) => (
          <OrchidCard 
            key={orchid.id} 
            orchid={orchid}
            onOpenModal={openModal}
          />
        ))}
      </div>
      
      <OrchidModal 
        orchid={selectedOrchid}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
};

export default Orchids;