import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaAws, FaDatabase, FaJava } from 'react-icons/fa6';
import {
  SiApachekafka, SiApachemaven, SiBootstrap, SiC, SiCplusplus, SiCss3, SiDart, SiDjango, SiDocker,
  SiExpress, SiFirebase, SiFlask, SiFlutter, SiGit, SiGithub, SiHibernate, SiHtml5, SiJavascript,
  SiJsonwebtokens, SiJunit5, SiKubernetes, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql,
  SiPostman, SiPython, SiReact, SiRedis, SiRedux, SiSass, SiShadcnui, SiSocketdotio, SiSpring,
  SiSpringboot, SiSpringsecurity, SiTailwindcss, SiTerraform, SiTypescript, SiVercel,
} from 'react-icons/si';
import {
  TbApi, TbBinaryTree, TbCpu, TbCube, TbEyeOff, TbPackages, TbPlugConnected, TbServer, TbSitemap,
  TbTestPipe, TbTopologyStar3,
} from 'react-icons/tb';
import './skills.scss';

// Same grouping as the "Technical Skills" block of the résumé. [name, icon, brand colour]
// Colours too dark for the navy cards are lightened.
const GROUPS = [
  ["Languages", [
    ["Java", FaJava, "#f89820"], ["JavaScript", SiJavascript, "#f7df1e"], ["TypeScript", SiTypescript, "#4a9be8"],
    ["Python", SiPython, "#6aa9e0"], ["C", SiC, "#a8b9cc"], ["C++", SiCplusplus, "#659ad2"], ["Dart", SiDart, "#40c4ff"],
    ["SQL", FaDatabase, "#ffb733"], ["HTML", SiHtml5, "#e34f26"], ["CSS", SiCss3, "#3b9cff"],
  ]],
  ["Frontend", [
    ["React.js", SiReact, "#61dafb"], ["Next.js", SiNextdotjs, "#ffffff"], ["Flutter", SiFlutter, "#54c5f8"],
    ["Redux", SiRedux, "#a78bfa"], ["Zustand", TbCube, "#d6a15c"], ["Provider", TbPackages, "#54c5f8"],
    ["Tailwind CSS", SiTailwindcss, "#38bdf8"], ["Shadcn UI", SiShadcnui, "#ffffff"],
    ["Bootstrap", SiBootstrap, "#a78bfa"], ["Sass", SiSass, "#e88bbd"],
  ]],
  ["Backend", [
    ["Spring Boot", SiSpringboot, "#6db33f"], ["Spring Security", SiSpringsecurity, "#6db33f"],
    ["Spring Data JPA", SiSpring, "#6db33f"], ["Hibernate", SiHibernate, "#bcae79"], ["Node.js", SiNodedotjs, "#7cc75a"],
    ["Express.js", SiExpress, "#ffffff"], ["Flask", SiFlask, "#ffffff"], ["Django", SiDjango, "#44b78b"],
    ["REST APIs", TbApi, "#ffb733"], ["JWT Authentication", SiJsonwebtokens, "#f472d0"],
    ["WebSocket", SiSocketdotio, "#ffffff"], ["Microservices", TbTopologyStar3, "#ffb733"],
  ]],
  ["Databases & Messaging", [
    ["MySQL", SiMysql, "#5ea4cc"], ["MongoDB", SiMongodb, "#5fc65a"], ["PostgreSQL", SiPostgresql, "#7aa7d9"],
    ["Redis", SiRedis, "#ff6b5e"], ["Kafka", SiApachekafka, "#ffffff"], ["Firebase", SiFirebase, "#ffca28"],
  ]],
  ["Testing & Automation", [
    ["JUnit", SiJunit5, "#4ade80"], ["Playwright", TbTestPipe, "#4ade80"], ["Flutter Test", SiFlutter, "#54c5f8"],
    ["Patrol", TbPlugConnected, "#ffb733"], ["Headless Testing", TbEyeOff, "#c7d0e0"], ["API Testing", TbApi, "#60a5fa"],
    ["Postman", SiPostman, "#ff6c37"],
  ]],
  ["Tools & Platforms", [
    ["Git", SiGit, "#f05032"], ["GitHub", SiGithub, "#ffffff"], ["Docker", SiDocker, "#3ea8f5"],
    ["Kubernetes", SiKubernetes, "#6c9cff"], ["Terraform", SiTerraform, "#a78bfa"], ["AWS", FaAws, "#ff9900"],
    ["Maven", SiApachemaven, "#f0626a"], ["Vercel", SiVercel, "#ffffff"],
  ]],
  ["CS Fundamentals", [
    ["Data Structures & Algorithms", TbBinaryTree, "#ffb733"], ["OOP", TbCube, "#60a5fa"],
    ["DBMS", TbServer, "#4ade80"], ["Operating Systems", TbCpu, "#f472d0"], ["System Design", TbSitemap, "#a78bfa"],
  ]],
];

const card = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut", staggerChildren: 0.03 } },
};
const chip = { hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } };

// Everything fits one screen: all groups as rows, or on phones one group at a time
// picked from tabs that show how many skills each holds.
const Skills = () => {
  const [active, setActive] = useState(0);
  return (
    <div className="skills">
      <h1>Tech Stack</h1>
      <div className="skills-tabs">
        {GROUPS.map(([title, items], i) => (
          <button type="button" key={title} aria-pressed={i === active} onClick={() => setActive(i)}>
            {title} <span>{items.length}</span>
          </button>
        ))}
      </div>
      <div className="skills-grid">
        {GROUPS.map(([title, items], i) => (
          <motion.div className={i === active ? 'skills-card active' : 'skills-card'} key={title}
            variants={card} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <h2>{title}</h2>
            <ul>
              {items.map(([name, Icon, color]) => (
                <motion.li key={name} variants={chip} whileHover={{ y: -4, scale: 1.06 }}>
                  <Icon style={{ color }} aria-hidden="true" />
                  {name}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
