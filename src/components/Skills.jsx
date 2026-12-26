import React, { useEffect, useRef, useState } from 'react';
import {
  FaReact, FaNodeJs, FaPython, FaGitAlt, FaAws, FaLinux, FaNetworkWired, FaServer, FaCloud, FaLaptopCode,
  FaRobot, FaSearch, FaProjectDiagram, FaSitemap, FaDatabase, FaFileExcel, FaChartBar, FaFilter, FaChartPie,
  FaJava, FaAndroid,FaPalette,
} from 'react-icons/fa';
import {
  SiMongodb, SiExpress, SiTypescript, SiTailwindcss, SiFirebase, SiVercel, SiVite, SiRedux, SiHtml5, SiCss3,
  SiNextdotjs, SiWebpack, SiFigma, SiJavascript, SiPostgresql, SiSwagger, SiNetlify, SiDocker, SiCisco,
  SiNestjs, SiSupabase, SiPrisma, SiJsonwebtokens,
} from 'react-icons/si';

/* ---------- Sphere icons: [Icon, color] ---------- */
const sphereIcons = [
  [FaReact, '#61DAFB'], [FaNodeJs, '#339933'], [SiTypescript, '#3178C6'], [SiTailwindcss, '#06B6D4'],
  [FaPython, '#3776AB'], [SiMongodb, '#47A248'], [SiExpress, '#FFFFFF'], [FaAws, '#FF9900'],
  [FaGitAlt, '#F05032'], [FaLinux, '#FCC624'], [SiFirebase, '#FFCA28'], [SiVercel, '#FFFFFF'],
  [SiVite, '#646CFF'], [SiRedux, '#764ABC'], [FaRobot, '#B36CFE'], [FaChartBar, '#FFC700'],
];
const getSize = () =>
  window.innerWidth < 640
    ? { isPhone: true, radius: 80, iconSize: 22 }
    : { isPhone: false, radius: 180, iconSize: 34 };
/* ---------- Card colors (full class names, so Tailwind can find them) ---------- */
const themes = {
  blue: { card: 'border-[#00C4FF] hover:shadow-blue-500/30', pill: 'text-blue-400 border-[#00C4FF]/30' },
  green: { card: 'border-[#339933] hover:shadow-green-500/30', pill: 'text-green-400 border-[#339933]/30' },
  purple: { card: 'border-[#764ABC] hover:shadow-purple-500/30', pill: 'text-purple-400 border-[#764ABC]/30' },
  orange: { card: 'border-[#F05032] hover:shadow-orange-500/30', pill: 'text-orange-400 border-[#F05032]/30' },
  yellow: { card: 'border-[#FFCA28] hover:shadow-yellow-500/30', pill: 'text-yellow-400 border-[#FFCA28]/30' },
  teal: { card: 'border-[#4ECDC4] hover:shadow-teal-500/30', pill: 'text-teal-400 border-[#4ECDC4]/30' },
};

/* ---------- Skill cards: edit your skills here. Each item: [name, Icon, icon color] ---------- */
const groups = [
  { title: 'Frontend Development', theme: 'blue', Icon: FaLaptopCode, iconColor: 'text-blue-400', items: [
    ['React', FaReact, '#61DAFB'], ['Next.js', SiNextdotjs, '#FFFFFF'],['TypeScript', SiTypescript, '#3178C6'], ['JavaScript', SiJavascript, '#3178C6'],
    ['Tailwind CSS', SiTailwindcss, '#06B6D4'], ['HTML5', SiHtml5, '#E44D26'], ['CSS3', SiCss3, '#1572B6'] ] },
  { title: 'Backend Development', theme: 'green', Icon: FaServer, iconColor: 'text-blue-400', items: [
    ['Node.js', FaNodeJs, '#339933'],['NestJS', SiNestjs, '#E0234E'], ['Python', FaPython, '#3776AB'], ['MongoDB', SiMongodb, '#47A248'],
    ['Express.js', SiExpress, '#FFFFFF'], ['REST APIs', SiSwagger, '#FF9900'],  ['JWT', SiJsonwebtokens, '#D63AFF'], ['Postgres', SiPostgresql, '#339933'],
  ['Supabase', SiSupabase, '#3ECF8E'], ['Prisma', SiPrisma, '#FFFFFF'] ] },
  { title: 'UI/UX Design', theme: 'purple', iconColor: 'text-purple-400', items: [
    ['Figma', SiFigma, '#F24E1E'], ['Canva', FaPalette, '#00C4CC'] ] },
  { title: 'Cloud & DevOps', theme: 'orange', iconColor: 'text-orange-400', items: [
    ['Git', FaGitAlt, '#F05032'], ['AWS', FaAws, '#FCC624'], ['Netlify', SiNetlify, '#FCC624'], ['Docker', SiDocker, '#FCC624'] ] },
  { title: 'Tools & Technologies', theme: 'yellow', iconColor: 'text-pink-400', items: [
    ['Webpack', SiWebpack, '#8DD6F9'], ['Redux', SiRedux, '#764ABC'], ['Firebase', SiFirebase, '#FFCA28'],
    ['Vercel', SiVercel, '#FFFFFF'], ['Vite', SiVite, '#646CFF'] ] },
  { title: 'AI Automation', theme: 'purple', Icon: FaRobot, iconColor: 'text-purple-400', items: [
    ['RAG', FaSearch, '#B36CFE'], ['n8n', FaProjectDiagram, '#B36CFE'], ['LangGraph', FaSitemap, '#B36CFE'] ] },
  { title: 'Data Analytics', theme: 'yellow', Icon: FaChartBar, iconColor: 'text-yellow-400', items: [
    ['Excel', FaFileExcel, '#22C55E'], ['SQL', FaDatabase, '#FFC700'], ['Power BI', FaChartBar, '#FFC700'],
    ['Power Query', FaFilter, '#4ECDC4'], ['Tableau', FaChartPie, '#60A5FA'] ] },
  { title: 'Mobile Development', theme: 'blue', Icon: FaAndroid, iconColor: 'text-green-400', items: [
    ['Java', FaJava, '#F89820'], ['Android', FaAndroid, '#3DDC84'] ] },
  { title: 'Network Engineering', theme: 'teal', iconColor: 'text-yellow-400', items: [
    ['Networking', FaNetworkWired, '#F24E1E'], ['Servers', FaServer, '#4ECDC4'], ['Cisco', SiCisco, '#96CEB4'], ['Clouds', FaCloud, '#96CEB4'] ] },
];

const BookIcon = ({ color }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const SkillCard = ({ title, theme, Icon, iconColor, items }) => (
  <div className={`bg-[#0E1018] p-6 rounded-xl border shadow-lg transition-all duration-300 ${themes[theme].card}`}>
    <div className="flex items-center gap-3 mb-4">
      {Icon ? <Icon className={`text-2xl ${iconColor}`} /> : <BookIcon color={iconColor} />}
      <h3 className="text-xl font-bold text-white">{title}</h3>
    </div>
    <div className="flex flex-wrap gap-2">
      {items.map(([name, ItemIcon, color]) => (
        <span key={name} className={`bg-[#2D2D44] px-3 py-1 rounded-full text-xs flex items-center gap-1 border ${themes[theme].pill}`}>
          <ItemIcon style={{ color }} /> {name}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const sphereRef = useRef(null);
const [{ isPhone, radius, iconSize }, setSize] = useState(getSize);

useEffect(() => {
  const onResize = () => setSize(getSize());
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}, []);

  useEffect(() => {
    let angleY = 0;
    let frame;
    const animate = () => {
      angleY += 0.3;
      sphereRef.current.style.transform = `rotateX(20deg) rotateY(${angleY}deg)`;
sphereRef.current.style.setProperty('--ry', `${angleY}deg`);
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame); // stops when you leave the page
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0A0A12] flex flex-col items-center justify-center">
      {/* Sphere */}
     {/* Sphere: the outer box reserves the space, the inner point spins */}
<div style={{ position: 'relative', width: '100%', height: radius * 2 , marginTop: isPhone ? 16 : 100, marginBottom: isPhone ? 0 : 24 }}>  <div ref={sphereRef} style={{ position: 'absolute', left: '50%', top: '50%', transformStyle: 'preserve-3d', transition: 'none' }}>    {sphereIcons.map(([Icon, color], i) => {
      const phi = Math.acos(-1 + (2 * i) / sphereIcons.length);
      const theta = Math.sqrt(sphereIcons.length * Math.PI) * phi;
      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);
      return (
      <div
  key={i}
  style={{
    position: 'absolute',
    left: -iconSize / 2,
top: -iconSize / 2,
width: iconSize,
height: iconSize,
    transition: 'none',
    transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(calc(-1 * var(--ry, 0deg))) rotateX(-20deg)`,
  }}
>
  <Icon style={{ color, fontSize: iconSize }} />
</div>
      );
    })}
  </div>
</div>

      {/* Skill Cards */}
      <div className="px-8 py-12 md:py-20 bg-[#0A0A12]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map((group) => <SkillCard key={group.title} {...group} />)}
        </div>
      </div>
    </div>
  );
};

export default Skills;