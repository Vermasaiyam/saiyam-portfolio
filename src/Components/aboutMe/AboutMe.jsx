import React from 'react';
import './aboutMe.scss';
import { FiArrowUpRight } from 'react-icons/fi';

// VITE_RESUME_URL (e.g. a Google Drive share link) wins over the bundled PDF.
// Vite reads it at build time, so redeploy after changing it.
const RESUME_URL = import.meta.env.VITE_RESUME_URL?.trim() || './RESUME_SAIYAM_VERMA_2026.pdf';

const AboutMe = () => {
  return (
    <div className="aboutMe-container">
      <div className="aboutMe-left animated-gradient">
        <h1 className="aboutMe-title">Saiyam Verma</h1>
        <p className="aboutMe-desc">A software engineer who takes customer problems to production: full-stack web and mobile apps, backend services, automation and AI integrations</p>
        <p className="aboutMe-desc2">When I'm not coding, you can find me <br /> strategizing my next move in a game of chess.</p>
        <a href={RESUME_URL} className="aboutMe-resume" target='_blank' rel="noopener noreferrer">
          <span>Resume</span>
          <FiArrowUpRight />
        </a>
      </div>
      <div className="aboutMe-right">
        <img
          src={'/hero1.jpg'}
          alt="Saiyam Verma"
          className="aboutMe-image"
        />
      </div>
    </div>
  );
};

export default AboutMe; 