import React from 'react';
import "../styles/GameChanger.css"

function GameChanger() {
  return (
    <section className="game-changer-section">
      <div className="game-changer-container">
        
        {/* Top Text Content */}
        <div className="gc-text-content">
          <h2 className="gc-heading">The Game Changer</h2>
          <h3 className="gc-subheading">Momas Substation Enhancement Panel</h3>
          <p className="gc-description">
            This concept was born out of the state of dilapidation of the existing fuse-driven substations across the country.
          </p>
        </div>

        {/* Image Comparison Grid */}
        <div className="gc-images-grid">
          
          {/* Left Side: Before */}
          <div className="gc-image-card">
            <h4 className="gc-image-label">BEFORE</h4>
            <img 
              src="/images/image 2.png" 
              alt="Messy, dilapidated substation before" 
              className="gc-img" 
            />
          </div>

          {/* Right Side: After */}
          <div className="gc-image-card">
            <h4 className="gc-image-label">AFTER</h4>
            <img 
              src="/images/Frame 1321315072.png" 
              alt="Clean, enhanced substation after" 
              className="gc-img" 
            />
          </div>

        </div>

        {/* More Info Link */}
        <div className="gc-footer">
          <a href="#more-info" className="gc-link">
            More Info <span>&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default GameChanger;