import React, { useState } from 'react';
import { FaCode, FaUsers, FaGlobe, FaCalendarAlt, FaFolderOpen, FaNetworkWired, FaServer, FaRobot, FaLaptopCode } from 'react-icons/fa';

/* ---------- Your experience, newest first ---------- */
const jobs = [
  {
    title: 'Freelance Developer', company: 'Self-employed', period: 'Jul 2026 - Present', type: 'freelance', Icon: FaRobot,
    points: [
  'Build software systems tailored to client needs.',
  'Develop agentic AI automations to reduce repetitive work.',
  'Analyze and visualize data to support client decisions, using Excel, SQL, Power BI, Power Query and Tableau.',
  'Perform data annotation for AI projects.',
],
tags: ['System Development', 'Agentic AI', 'Data Analytics', 'Power BI', 'SQL', 'Data Annotation'],},
  {
    title: 'International Online Platform Operator', company: 'Dongtang Business Consultancy', period: 'Oct 2025 - Jul 2026', type: 'development', Icon: FaGlobe,
    points: [
      'Performed quality assurance and testing on Web3 and software applications, and contributed to AI training and data quality evaluation.',
      'Built n8n workflows to streamline repetitive business tasks.',
      'Managed international product sales platforms and kept accurate records.',
      'Supervised new and existing operators and coordinated daily operations.',
    ],
    tags: ['n8n', 'QA Testing', 'Web3', 'AI Training', 'Team Supervision'],
  },
  {
    title: 'Backend Developer(Remote)', company: 'Meskot Digitals', period: 'Oct 2025 - Jan 2026', type: 'development', Icon: FaServer,
    points: [
  'Developed backend features for an SMS system.',
  'Built and maintained REST APIs connecting the system to its database.',
  'Implemented authentication and role-based access control.',
  'Tested and debugged APIs to keep the system reliable.',
],
tags: ['Backend', 'node.js', 'Express.js', 'REST APIs', 'JWT', 'Database Design', 'SMS', 'prisma', 'PostgreSQL'],
  },
  {
    title: 'Front-End Developer Intern(Remote)', company: 'Nile Technologies', period: 'Apr 2025 - Jul 2025', type: 'development', Icon: FaLaptopCode,
    points: [
      'Developed and optimized interfaces for an Electronic Health Record (EHR) system.',
      'Worked with backend engineers to improve usability, responsive design and performance.',
    ],
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'UI/UX'],
  },
 {
  title: 'Software Developer & Mentor', company: 'Peak Craft Club (Campus Club)', period: '2024 - 2025', type: 'development', Icon: FaCode,
  points: [
    'Guided junior students as they learned software development.',
    'Built systems in collaboration with student teams.',
  ],
  tags: ['Mentoring', 'Teamwork', 'React', 'Node.js'],
},
  {
    title: 'Network Engineering and IT Support Intern', company: 'Sidama Science and Technology Bureau', period: 'Sep 2024 - Jan 2025', type: 'networking', Icon: FaNetworkWired,
    points: [
      'Supported the ICT team in network design, simulation, configuration and troubleshooting.',
      'Diagnosed PC hardware and software issues and provided technical support.',
      'Collaborated with team members on ICT projects and system maintenance.',
    ],
    tags: ['Network Design', 'Simulation', 'Configuration', 'IT Support'],
  },
];

const filters = [
  { key: 'all', label: 'All', Icon: FaCode },
  { key: 'development', label: 'Software & Platforms', Icon: FaLaptopCode },
  { key: 'networking', label: 'Networking', Icon: FaNetworkWired },
  { key: 'freelance', label: 'Freelance', Icon: FaUsers },
];

const corners = ['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'];

const Experience = () => {
  const [filter, setFilter] = useState('all');
  const shown = jobs.filter((job) => filter === 'all' || job.type === filter);

  return (
    <div className="relative min-h-screen bg-[#0A0A12] flex flex-col items-center justify-center mt-4 md:mt-28">
      <div className="text-center mb-12 px-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Professional Journey
        </h1>
        <p className="text-gray-400 mt-2">"Transforming ideas into digital reality, one project at a time"</p>
      </div>

      <div className="flex flex-wrap gap-4 mb-8 px-4">
        {filters.map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              filter === key
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-white shadow-lg shadow-cyan-400/30'
                : 'bg-[#0E1018] text-white border border-[#2D2D44] hover:bg-[#334155]'
            }`}
          >
            <Icon className="inline mr-1" /> {label}
          </button>
        ))}
      </div>

      <div className="w-full px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shown.map(({ title, company, period, points, tags, Icon }) => (
            <div key={title} className="bg-[#0E1018] p-6 rounded-xl border border-[#2D2D44] shadow-lg hover:scale-105 transition-all duration-300 relative overflow-hidden glow-blue glow-hover">
              {corners.map((c) => <div key={c} className={`absolute w-4 h-4 border-cyan-400 ${c}`}></div>)}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shine"></div>
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400"></div>

              <Icon className="text-cyan-400 text-4xl mb-4" />
              <h3 className="text-xl font-bold text-cyan-400 mb-2">{title}</h3>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-[#2D2D44] px-2 py-1 rounded-full text-xs text-gray-400 flex items-center gap-1">
                  <FaFolderOpen className="text-cyan-400" /> {company}
                </span>
                <span className="bg-[#2D2D44] px-2 py-1 rounded-full text-xs text-gray-400 flex items-center gap-1">
                  <FaCalendarAlt className="text-cyan-400" /> {period}
                </span>
              </div>

              <ul className="list-disc pl-5 space-y-1 text-gray-400 text-sm mb-4">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="bg-[#2D2D44] px-2 py-1 rounded-full text-xs text-gray-400">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;