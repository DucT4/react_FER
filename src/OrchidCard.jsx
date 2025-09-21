import React from 'react';
import './OrchidCard.css';

const OrchidCard = ({ orchid, onOpenModal }) => {
    const stars = '★'.repeat(orchid.rating) + '☆'.repeat(5 - orchid.rating);

    return (
        <div className="orchid-card">
            <img 
                src={orchid.image} 
                alt={orchid.name}
                className="orchid-image"
            />
            
            <div className="orchid-info">
                <h3>{orchid.name}</h3>
                
                <div className="orchid-details">
                    <p><span>Category:</span> <span>{orchid.category}</span></p>
                    <p><span>Origin:</span> <span>{orchid.origin}</span></p>
                    <p><span>Color:</span> <span>{orchid.color}</span></p>
                    <p><span>Rating:</span> <span>{stars}</span></p>
                </div>
                
                <button 
                    className="detail-btn"
                    onClick={() => onOpenModal(orchid)}
                >
                    View Details
                </button>
            </div>
        </div>
    );
};

export default OrchidCard;