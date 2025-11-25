
import React from 'react';
import './LoadingScreen.css';
import BannerDeFundo from '../Imagens/BannerDeFundo.jpg'; 

const LoadingScreen = () => {
  return (
    <div className="loading-screen" style={{ backgroundImage: `url(${BannerDeFundo})` }}>
      <div className="loading-overlay"></div>
      <div className="loading-content">
        <img src="/CineLogo.png" alt="Cineclube IFlix" className="loading-logo" />
        <div className="loading-text">
          <span className="loading-letter">C</span>
          <span className="loading-letter">a</span>
          <span className="loading-letter">r</span>
          <span className="loading-letter">r</span>
          <span className="loading-letter">e</span>
          <span className="loading-letter">g</span>
          <span className="loading-letter">a</span>
          <span className="loading-letter">n</span>
          <span className="loading-letter">d</span>
          <span className="loading-letter">o</span>
          <span className="loading-letter dot">.</span>
          <span className="loading-letter dot">.</span>
          <span className="loading-letter dot">.</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;