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
        <div className="aboutMe-skills">
          <div className="aboutMe-skill"><img src="./skills/react.png" alt="React" /> React</div>
          <div className="aboutMe-skill"><img src="./skills/typescript.png" alt="TypeScript" /> TypeScript</div>
          <div className="aboutMe-skill"><img src="./skills/next.png" alt="Next.js" /> Next.js</div>
          <div className="aboutMe-skill"><img src="./skills/node.png" alt="Node.js" /> Node.js</div>
          <div className="aboutMe-skill"><img src="./skills/aws.svg" alt="AWS" /> AWS</div>
          <div className="aboutMe-skill"><img src="./skills/flutter-original.svg" alt="Flutter" /> Flutter</div>
          <div className="aboutMe-skill"><img src="./skills/spring-original.svg" alt="Spring Boot" /> Spring Boot</div>
          <div className="aboutMe-skill"><img src="./skills/java-original.svg" alt="Java" /> Java</div>
          <div className="aboutMe-skill"><img src="./skills/postgresql-original.svg" alt="PostgreSQL" /> PostgreSQL</div>
          <div className="aboutMe-skill"><img src="./skills/mongodb.png" alt="MongoDB" /> MongoDB</div>
          <div className="aboutMe-skill"><img src="./skills/apachekafka-original.svg" alt="Kafka" /> Kafka</div>
          <div className="aboutMe-skill"><img src="./skills/redis-original.svg" alt="Redis" /> Redis</div>
          <div className="aboutMe-skill"><img src="./skills/python.png" alt="Python" /> Python</div>
          <div className="aboutMe-skill"><img src="./skills/javascript.png" alt="JavaScript" /> JavaScript</div>
          <div className="aboutMe-skill"><img src="./skills/dart-original.svg" alt="Dart" /> Dart</div>
          <div className="aboutMe-skill"><img src="./skills/tailwind.png" alt="TailwindCSS" /> TailwindCSS</div>
          <div className="aboutMe-skill"><img src="./skills/scss.png" alt="CSS/SASS" /> CSS/SASS</div>
          {[
            "MySQL", "C++", "Express.js", "Spring Security", "Spring Data JPA", "Hibernate",
            "REST APIs", "Microservices", "JWT Auth", "WebSocket", "System Design",
            "LLM Integration", "Multi-tenant Platforms", "Firebase",
            "Docker", "Kubernetes", "Terraform", "Maven", "Git",
            "JUnit", "Playwright", "Patrol", "API Testing", "Postman", "DSA",
          ].map((skill) => (
            <div className="aboutMe-skill" key={skill}>{skill}</div>
          ))}
        </div>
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