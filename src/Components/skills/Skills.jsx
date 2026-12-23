import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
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
  ["Languages", "Languages", [
    ["Java", FaJava, "#f89820"], ["JavaScript", SiJavascript, "#f7df1e"], ["TypeScript", SiTypescript, "#4a9be8"],
    ["Python", SiPython, "#6aa9e0"], ["C", SiC, "#a8b9cc"], ["C++", SiCplusplus, "#659ad2"], ["Dart", SiDart, "#40c4ff"],
    ["SQL", FaDatabase, "#ffb733"], ["HTML", SiHtml5, "#e34f26"], ["CSS", SiCss3, "#3b9cff"],
  ]],
  ["Frontend", "Frontend", [
    ["React.js", SiReact, "#61dafb"], ["Next.js", SiNextdotjs, "#ffffff"], ["Flutter", SiFlutter, "#54c5f8"],
    ["Redux", SiRedux, "#a78bfa"], ["Zustand", TbCube, "#d6a15c"], ["Provider", TbPackages, "#54c5f8"],
    ["Tailwind CSS", SiTailwindcss, "#38bdf8"], ["Shadcn UI", SiShadcnui, "#ffffff"],
    ["Bootstrap", SiBootstrap, "#a78bfa"], ["Sass", SiSass, "#e88bbd"],
  ]],
  ["Backend", "Backend", [
    ["Spring Boot", SiSpringboot, "#6db33f"], ["Spring Security", SiSpringsecurity, "#6db33f"],
    ["Spring Data JPA", SiSpring, "#6db33f"], ["Hibernate", SiHibernate, "#bcae79"], ["Node.js", SiNodedotjs, "#7cc75a"],
    ["Express.js", SiExpress, "#ffffff"], ["Flask", SiFlask, "#ffffff"], ["Django", SiDjango, "#44b78b"],
    ["REST APIs", TbApi, "#ffb733"], ["JWT Authentication", SiJsonwebtokens, "#f472d0"],
    ["WebSocket", SiSocketdotio, "#ffffff"], ["Microservices", TbTopologyStar3, "#ffb733"],
  ]],
  ["Databases & Messaging", "Databases", [
    ["MySQL", SiMysql, "#5ea4cc"], ["MongoDB", SiMongodb, "#5fc65a"], ["PostgreSQL", SiPostgresql, "#7aa7d9"],
    ["Redis", SiRedis, "#ff6b5e"], ["Kafka", SiApachekafka, "#ffffff"], ["Firebase", SiFirebase, "#ffca28"],
  ]],
  ["Testing & Automation", "Testing", [
    ["JUnit", SiJunit5, "#4ade80"], ["Playwright", TbTestPipe, "#4ade80"], ["Flutter Test", SiFlutter, "#54c5f8"],
    ["Patrol", TbPlugConnected, "#ffb733"], ["Headless Testing", TbEyeOff, "#c7d0e0"], ["API Testing", TbApi, "#60a5fa"],
    ["Postman", SiPostman, "#ff6c37"],
  ]],
  ["Tools & Platforms", "Tools", [
    ["Git", SiGit, "#f05032"], ["GitHub", SiGithub, "#ffffff"], ["Docker", SiDocker, "#3ea8f5"],
    ["Kubernetes", SiKubernetes, "#6c9cff"], ["Terraform", SiTerraform, "#a78bfa"], ["AWS", FaAws, "#ff9900"],
    ["Maven", SiApachemaven, "#f0626a"], ["Vercel", SiVercel, "#ffffff"],
  ]],
  ["CS Fundamentals", "CS Core", [
    ["DSA", TbBinaryTree, "#ffb733"], ["OOP", TbCube, "#60a5fa"],
    ["DBMS", TbServer, "#4ade80"], ["Operating Systems", TbCpu, "#f472d0"], ["System Design", TbSitemap, "#a78bfa"],
  ]],
];

const ROTATE_MS = 6000;
const INNER = 4; // skills on the inner ring once a group is too big for one

// Splits a group over the two orbits and gives each skill its angle.
const orbit = (items) => {
  const inner = items.length > 8 ? INNER : 0;
  // Short names go inside, where there is least room.
  const ordered = inner ? [...items].sort((a, b) => a[0].length - b[0].length) : items;
  return ordered.map((item, i) => {
    const onInner = i < inner;
    const n = onInner ? inner : items.length - inner;
    const at = onInner ? i : i - inner;
    return { item, ring: onInner ? 'inner' : 'outer', angle: (360 / n) * at + (onInner ? 45 : 0) };
  });
};

// A small solar system: the chosen group orbits the core. Groups advance on their
// own until the visitor picks one, so it is obvious there is more to see.
const Skills = () => {
  const ref = useRef();
  const inView = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focus, setFocus] = useState(null);
  const playing = inView && !picked && !hovering && !still;
  const [title, , items] = GROUPS[active];
  const total = GROUPS.reduce((sum, g) => sum + g[2].length, 0);
  const CoreIcon = focus?.[1];

  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => setActive((i) => (i + 1) % GROUPS.length), ROTATE_MS);
    return () => clearTimeout(id);
  }, [playing, active]);

  useEffect(() => setFocus(null), [active]);

  return (
    <div className="skills" ref={ref}>
      <h1>Tech Stack</h1>
      <p className="skills-sub">{total} skills across {GROUPS.length} orbits</p>
      <div className="skills-body">
        <div className="skills-tabs">
          {GROUPS.map(([name, short, list], i) => (
            <button type="button" key={name} aria-pressed={i === active}
              onClick={() => { setActive(i); setPicked(true); }}>
              {short} <span>{list.length}</span>
              {i === active && playing && <i key={active} style={{ animationDuration: `${ROTATE_MS}ms` }} />}
            </button>
          ))}
        </div>

        <div className="skills-space" onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
          onPointerLeave={() => { setHovering(false); setFocus(null); }}>
          <div className="ring outer" />
          {items.length > 8 && <div className="ring inner" />}

          <div className="skills-core">
            {focus ? <CoreIcon style={{ color: focus[2] }} aria-hidden="true" /> : <strong>{items.length}</strong>}
            <span>{focus ? focus[0] : title}</span>
          </div>

          <ul aria-label={title}>
            {orbit(items).map(({ item, ring, angle }, i) => {
              const [name, Icon, color] = item;
              return (
                <li key={`${title}-${name}`} className={ring} style={{ '--a': `${angle}deg`, '--c': color }}>
                  <motion.button type="button" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                    onPointerEnter={() => setFocus(item)} onFocus={() => setFocus(item)} onClick={() => setFocus(item)}>
                    <span className="bubble"><Icon aria-hidden="true" /></span>
                    <span className="name">{name}</span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Skills;
