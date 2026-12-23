import React, { useRef } from 'react'
import './experience.scss'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { MdLaunch, MdWork, MdLocationOn } from "react-icons/md";

// Local asset — the remote logo is hotlink-protected (403) and rendered broken.
const SALESCODE_LOGO = "./salescode.png";

// Reverse chronological — present first
const items = [
  {
    id: 1,
    company: "Salescode.ai",
    role: "Software Engineer",
    duration: "July 2025 – Present",
    current: true,
    companyLink: "https://salescode.ai",
    location: "On-site, Gurugram",
    desc: "Build and ship full-stack web, mobile and backend solutions for enterprise clients, from requirement to production.",
    bullets: [
      "Developed cross-platform Flutter apps for iOS, Android and Web from a shared codebase, using Provider and GoRouter, reducing platform-specific development effort by 40%",
      "Designed a configuration-driven multi-LOB platform with React.js and TypeScript that onboards enterprise clients through runtime configuration instead of new code, cutting onboarding time by 60%",
      "Built reusable Flutter widgets and React.js component libraries with Tailwind CSS, improving feature delivery speed by 30%",
      "Developed Spring Boot REST APIs with Spring Security, Spring Data JPA and MySQL for authentication, database operations and business logic",
      "Optimised REST API integration and data fetching, reducing average data-loading latency by 150ms",
      "Automated testing across the stack with JUnit, Playwright, Flutter Test and Patrol, including headless test execution",
    ],
    skills: ["Java", "Spring Boot", "Spring Security", "MySQL", "React.js", "TypeScript", "Flutter", "REST APIs", "JUnit", "Playwright", "Patrol"],
  },
];

const Single = ({ item }) => {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section>
      <div className="exp-container">
        <div className="exp-wrapper">

          {/* ── Left: Company Card ── */}
          <div className="companyCard" ref={ref}>
            <div className="logoBox">
              <img src={SALESCODE_LOGO} alt="Salescode.ai" className="companyLogo" />
            </div>

            <h3 className="companyName">{item.company}</h3>

            <div className="locationRow">
              <MdLocationOn />
              <span>{item.location}</span>
            </div>

            <div className="durationBadge">
              <span className="durationText">{item.duration}</span>
            </div>

            {item.current && <div className="currentBadge">● Currently Working</div>}

            <a href={item.companyLink} target="_blank" rel="noopener noreferrer" className="visitBtn">
              Visit Company <MdLaunch />
            </a>
          </div>

          {/* ── Right: Job Details ── */}
          <motion.div className="jobDetails" style={{ y }}>
            <div className="roleHeader">
              <span className="roleIcon"><MdWork /></span>
              <h2 className="roleTitle">{item.role}</h2>
            </div>

            <p className="jobDesc">{item.desc}</p>

            <ul className="bulletList">
              {item.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>

            <div className="skillsRow">
              {item.skills.map((skill) => (
                <span className="skillChip" key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const ref = useRef();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["end end", "start start"] });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  return (
    <div className="experience" ref={ref}>
      <div className="exp-progress">
        <h1>Where I've Worked</h1>
        <motion.div style={{ scaleX }} className="exp-progressBar"></motion.div>
      </div>
      {items.map((item) => (
        <Single item={item} key={item.id} />
      ))}
    </div>
  );
};

export default Experience;
