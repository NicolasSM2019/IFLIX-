
import React from 'react';
import './LoadingScreen.css';
import BannerDeFundo from '../Imagens/BannerDeFundo.jpg'; 
import Logo from "./Logo";

const LoadingScreen = () => {
  return (
    <div className="loading-screen" style={{ backgroundImage: `url(${BannerDeFundo})` }}>
      <div className="loading-overlay"></div>
      <div className="loading-content">
        <Logo tamanho='grande' alt="Cineclube IFlix" className="loading-logo" style={{ marginBottom: '50px' }} />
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