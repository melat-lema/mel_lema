import React, { Fragment, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FcCommandLine, FcElectronics, FcIdea } from 'react-icons/fc';
import FloatingTag from './FloatingTag';
import useTypewriter from '../hooks/useTypewriter';

/* ---------- Content: edit your text here ---------- */

// Titles shown in the code box
const titles = [
  'Full-Stack Developer & UI/UX Enthusiast',
  'Agentic AI Automation Developer',
  'Network Engineer and IT Support',
  'Java based mobile app developer',
  'Data Analyst',
  'Computer Engineer',
];

// Titles typed under your name
const typedTitles = [
  'Full-Stack Developer & UI/UX Enthusiast',
  'Agentic AI Automation Developer',
  'Network Engineer and IT Support',
  'Java based mobile app developer',
  'Data Analyst',
  'Computer Engineer',
];

const roles = [
  { label: 'Software Developer', Icon: FcCommandLine },
  { label: 'Computer Engineer', Icon: FcElectronics },
  { label: 'Problem Solver and Tech Enthusiast', Icon: FcIdea },
];

const floatingTags = [
  { label: 'Engineer', color: '#B36CFE', x: 100, y: 80, delay: 0 },
  { label: 'Innovation', color: '#FFC700', x: 600, y: 220, delay: 1 },
  { label: 'Clean Code', color: '#00C4FF', x: 500, y: 60, delay: 2 },
];

// Each inner list is one line in the code box
const skillLines = [
  ['React', 'NextJS', 'Postgres', 'Java', 'Firebase', 'n8n', 'Supabase', 'Vite'],
  ['Node.js', 'Nestjs','Express','MongoDB', 'MySQL', 'Tailwindcss', 'Prisma', 'Postman'],
  ['Git', 'Javascript', 'Typescript', 'Docker', 'Kubernetes', 'Python'],
];

const GITHUB_URL = 'https://github.com/melat-lema';
const RESUME_URL = 'https://drive.google.com/file/d/1cTgfp4oMJiEU4lrC4pNkh8RvF25SkKc9/view?usp=drive_link';

/* ---------- Animation ---------- */

const createShootingStar = () => {
  const star = document.createElement('div');
  star.className = 'shooting-star';

  const angle = Math.random() * Math.PI / 2 + Math.PI / 4; // 45° to 135°
  const distance = 800 + Math.random() * 400;
  star.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
  star.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);

  // Start near the top-left
  star.style.left = `${-50 + Math.random() * 100}px`;
  star.style.top = `${-50 + Math.random() * 100}px`;

  const duration = 2 + Math.random() * 3;
  star.style.animation = `shoot ${duration}s linear forwards`;

  document.body.appendChild(star);
  setTimeout(() => star.remove(), duration * 1000);
};

/* ---------- Code box ---------- */

const Key = ({ children }) => <span className="code-property">{children}</span>;
const Str = ({ children }) => <span className="code-string">'{children}'</span>;
const Num = ({ children }) => <span className="code-number">{children}</span>;
const Fn = ({ children }) => <span className="code-function">{children}</span>;

const CodeBlock = ({ title }) => (
  <div className="bg-code-bg p-6 rounded-xl border-2 border-[#00C4FF] shadow-lg relative overflow-hidden glow-blue">
    <div className="flex gap-2 mb-4">
      <div className="w-3 h-3 rounded-full bg-red-500"></div>
      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
      <div className="w-3 h-3 rounded-full bg-green-500"></div>
    </div>

    <div className="font-mono text-sm space-y-1">
      <div><span className="code-keyword">const</span> <span className="code-comment">profile</span> = &#123;</div>
      <div className="pl-4"><Key>name</Key>: <Str>Melat Lema</Str>,</div>
      <div className="pl-4"><Key>title</Key>: <Str>{title}</Str>,</div>

      <div className="pl-4"><Key>skills</Key>: [</div>
      {skillLines.map((line, row) => (
        <div key={row} className="pl-8">
          {line.map((skill, i) => (
            <Fragment key={skill}>
              {i > 0 && ', '}
              <Str>{skill}</Str>
            </Fragment>
          ))}
          {row < skillLines.length - 1 && ','}
        </div>
      ))}
      <div className="pl-4">],</div>

      <div className="pl-4"><Key>hardWorker</Key>: <Num>true</Num>,</div>
      <div className="pl-4"><Key>quickLearner</Key>: <Num>true</Num>,</div>
      <div className="pl-4"><Key>problemSolver</Key>: <Num>true</Num>,</div>
      <div className="pl-4"><Key>yearsOfExperience</Key>: <Num>2</Num>,</div>

      <div className="pl-4"><Key>hireable</Key>: <Fn>function</Fn>() &#123;</div>
      <div className="pl-8"><Fn>return</Fn> (</div>
      <div className="pl-12"><Key>this.hardWorker</Key> &amp;&amp;</div>
      <div className="pl-12"><Key>this.problemSolver</Key> &amp;&amp;</div>
      <div className="pl-12"><Key>this.skills.length</Key> &gt;= <Num>2</Num> &amp;&amp;</div>
      <div className="pl-12"><Key>this.yearsOfExperience</Key> &gt;= <Num>1</Num></div>
      <div className="pl-8">);</div>
      <div className="pl-4">&#125;</div>
      <div>&#125;;</div>
    </div>
  </div>
);

/* ---------- Page section ---------- */

const Hero = () => {
  const [currentTitle, setCurrentTitle] = useState(0);
  const typedText = useTypewriter(typedTitles, 80, 40);

  // Change the code box title every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitle((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Launch a shooting star every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(createShootingStar, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex flex-col md:flex-row items-center justify-between min-h-screen px-8 py-12 md:py-20 gap-12">
      {/* Left side */}
      <div className="w-full md:w-1/2 space-y-6">
        {/* Welcome tag */}
        <div className="flex items-center gap-2 bg-[#1E1E2E] px-4 py-2 rounded-full text-sm">
          <div className="w-3 h-3 bg-[#00C4FF] rounded-full"></div>
          <span>Welcome to my world</span>
        </div>

        {/* Name */}
        <div className="space-y-2">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="block text-6xl">Hello</span>
            <span className="block gradient-text">I'm Melat Lema</span>
          </h1>
        </div>

        {/* Typewriter title */}
        <div className="dynamic-title">
          <span>{typedText}</span>
          <span className="cursor">|</span>
        </div>

        {/* Floating tags */}
        <div className="absolute top-0 left-0 w-full h-[30vh] pointer-events-none">
          {floatingTags.map(({ label, color, x, y, delay }) => (
            <FloatingTag key={label} color={color} initialX={x} initialY={y} delay={delay}>
              {label}
            </FloatingTag>
          ))}
        </div>

        {/* Roles */}
        <p className="text-lg mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          {roles.map(({ label, Icon }, i) => (
            <span key={label} className="flex items-center gap-2">
              {i > 0 && <span className="text-gray-500 mr-1">|</span>}
              {label}
              <Icon className="text-2xl" aria-hidden="true" />
            </span>
          ))}
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <button className="btn btn-primary">
            <Link to={GITHUB_URL}> Learn More</Link>
          </button>
          <button className="btn btn-secondary">
            <Link to={RESUME_URL}>Get Resume</Link>
          </button>
        </div>
      </div>

      {/* Right side */}
      <div className="w-full md:w-1/2 relative">
        <CodeBlock title={titles[currentTitle]} />
      </div>

      {/* Small stars */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-[#00C4FF] rounded-full opacity-70 animate-twinkle"
          style={{ top: `${Math.random() * 80}%`, left: `${Math.random() * 80}%` }}
        ></div>
      ))}
    </div>
  );
};

export default Hero;