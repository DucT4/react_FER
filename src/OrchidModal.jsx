import React from 'react';
import './OrchidModal.css';

const OrchidModal = ({ orchid, isOpen, onClose }) => {
  if (!isOpen || !orchid) return null;

  const stars = '★'.repeat(orchid.rating) + '☆'.repeat(5 - orchid.rating);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{orchid.name}</h2>
          <button onClick={onClose}>X</button>
        </div>
        
        <div className="modal-body">
          <img 
            src={orchid.image} 
            alt={orchid.name}
            className="modal-image"
          />
          
          <div className="modal-info">
            <p><strong>Category:</strong> {orchid.category}</p>
            <p><strong>Origin:</strong> {orchid.origin}</p>
            <p><strong>Color:</strong> {orchid.color}</p>
            <p><strong>Rating:</strong> {stars}</p>
            <p><strong>Special:</strong> {orchid.isSpecial ? 'Yes' : 'No'}</p>
          </div>
        </div>
        
        <div className="modal-footer">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default OrchidModal;