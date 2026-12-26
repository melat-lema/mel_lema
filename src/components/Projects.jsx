import React, { useRef, useState } from 'react';
import { FaCode, FaGithub, FaExternalLinkAlt, FaAward, FaImages, FaTimes } from 'react-icons/fa';
import img1 from '../assets/img 1.png';
import img2 from '../assets/img 2.png';
import img3 from '../assets/img 3.png';
import img6 from '../assets/img 6.png';
import img7 from '../assets/img 7.png';
import img8 from '../assets/img 8.png';
import img10 from '../assets/img 10.png';
import img11 from '../assets/Topology.png';
import img12 from '../assets/image.png';
import img13 from '../assets/img 12.png';
import img14 from '../assets/img 14.png';
// Extra photos: put them in src/assets/projects/<id>/ (for example projects/garage/1.png)
const files = import.meta.glob('../assets/projects/*/*.{png,jpg,jpeg,webp,PNG,JPG}', { eager: true, import: 'default' });
const extraPhotos = (id) => Object.keys(files).filter((k) => k.split('/')[3] === id).sort().map((k) => files[k]);

/* ---------- Your projects, best first ----------
   category: 'Software' | 'AI Automation' | 'Data Analytics' | 'Networking'
   Optional: cover, github, live, featured, problem, work, result
   A filter button appears as soon as its category has a project.            */
const projects = [
  { id: 'elearning', category: 'Software', title: 'AI-Powered E-Learning Platform', cover: img7, featured: true,
    summary: 'Student dashboards, teacher tools, real-time chat, payments and AI-generated learning materials.',
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'Gemini API', 'Chapa'], github: 'https://github.com/melat-lema/thesis' },
    { id: 'tebib', category: 'Software', title: 'Tebib', cover: img10, featured: true,
    summary: 'AI Assistant for people in Ethiopia to find accurate, up-to-date information about government services (passport, Kebele ID and Fayda, business license, driving license, birth certificate) in Amharic and English.',
    tags: ['React', 'Nest.js', 'Supabase', 'Gemini API', 'Chapa', 'RAG', 'Langgraph'], github: 'https://github.com/melat-lema/TEBIB', live: 'https://tebib.pages.dev/' },
  { id: 'system', category: 'Software', title: 'Furniture Management System', cover: img12, featured: true,
    summary: 'Built for a furniture company to manage inventory, Stock Transfers, and Transactions.',
    tags: ['React','Nest.js', 'Supabase', 'Prisma', 'Gemini API'] },
    { id: 'garage', category: 'Software', title: 'Garage Management System', cover: img2,
    summary: 'Manages customers, employees, services and orders.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT'], github: 'https://github.com/melat-lema/garage-system', live: 'https://garage-system-frontend.onrender.com/' },
  { id: 'herbal', category: 'Software', title: 'Herbal Medication Mobile App', cover: img6,photos: [img14],
    summary: 'Android app connecting users with traditional healers, with chat, payments and a herbal medicine database.',
    tags: ['Java', 'Firebase', 'Android Studio'] },
    { id: 'buna', category: 'Software', title: 'BUNA', cover: img8,
    summary: 'Coffee shop reservations with real-time booking and admin management.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT'], github: 'https://github.com/melat-lema/Reservation_System' },
  { id: 'nive', category: 'Software', title: 'Nive', cover: img3,
    summary: 'Life tracker for notes, goals, expenses and activities.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Express'], github: 'https://github.com/melat-lema/nive-frontend', live: 'https://nive-client.vercel.app/' },
  { id: 'nola', category: 'Software', title: 'Nola-dev', cover: img1,
    summary: 'Community web app for asking questions and sharing knowledge.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'JWT'], github: 'https://github.com/melat-lema/Nola-Dev-client', live: 'https://nola-dev-client.onrender.com/' },
  { id: 'secure', category: 'Networking', title: 'SecureFinNet-Enterprise-Network', cover: img11,
    summary: 'A multi-site, dynamically routed, and securely segmented enterprise network simulation built in Cisco Packet Tracer.',
    tags: ['Cisco', 'VLAN', 'LAN/WAN', 'OSPF', 'ACL', 'NAT', 'IP'], github: 'https://github.com/melat-lema/SecureFinNet-Enterprise-Network' },
  { id: 'data', category: 'Data Analytics', title: 'Supply_Chain_Late_Delivery_Analysis',cover: img13,
  summary: 'Late deliveries can damage customer trust and add cost. This project analyzes 172,765 shipped order lines from the DataCo Smart Supply Chain dataset to find where delays are concentrated and what management should investigate',
   tags: ['Excel', 'SQL', 'Power BI', 'Data Visualization', 'Data Cleaning', 'Pivot Tables'], github: 'https://github.com/melat-lema/Supply_Chain_Late_Delivery_Analysis',
  live: 'https://canva.link/nkpmfu8u299ygtx' },
];

const categories = ['Software', 'AI Automation', 'Data Analytics', 'Networking'];
const FIRST = 6;
const pill = 'bg-[#2D2D44] px-2 py-1 rounded-full text-xs flex items-center gap-1';
const corners = ['top-0 left-0 border-t-2 border-l-2', 'top-0 right-0 border-t-2 border-r-2', 'bottom-0 left-0 border-b-2 border-l-2', 'bottom-0 right-0 border-b-2 border-r-2'];

const ProjectCard = ({ project }) => {
  const { id, title, category, summary, tags, cover, github, live, featured, problem, work, result } = project;
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
 const photos = [cover, ...(project.photos || []), ...extraPhotos(id)].filter(Boolean);
  const details = [['Problem', problem], ['What I did', work], ['Result', result]].filter(([, text]) => text);

  const show = () => { setIndex(0); setOpen(true); dialog.current.showModal(); };

  return (
    <div className="relative bg-[#0E1018] p-5 rounded-xl border border-[#2D2D44] overflow-hidden glow-blue glow-hover flex flex-col">
      {corners.map((c) => <div key={c} className={`absolute w-4 h-4 border-[#22d3ee] ${c}`}></div>)}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#22d3ee]"></div>

      <div className="flex flex-wrap gap-2 mb-2">
        <span className={`${pill} text-[#22d3ee]`}>{category}</span>
        {featured && <span className={`${pill} text-green-400`}><FaAward /> Featured</span>}
      </div>
      <h3 className="text-xl font-bold text-[#22d3ee] mb-3">{title}</h3>

      <button onClick={show} className="relative block w-full mb-3 overflow-hidden rounded-lg" aria-label={`View ${title} details`}>
        {photos[0] && <img src={photos[0]} alt={title} loading="lazy" className="w-full h-52 object-contain" />}
        <span className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
          <FaImages /> View details ({photos.length})
        </span>
      </button>

      <p className="text-gray-400 text-sm mb-3">{summary}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag) => <span key={tag} className={`${pill} text-gray-400`}>{tag}</span>)}
      </div>

      <div className="mt-auto flex justify-end gap-3 text-[#22d3ee] text-lg">
        {github && <a href={github} target="_blank" rel="noopener noreferrer" aria-label="Code on GitHub" className="relative z-10"><FaGithub /></a>}
        {live && <a href={live} target="_blank" rel="noopener noreferrer" aria-label="Live demo" className="relative z-10"><FaExternalLinkAlt /></a>}
      </div>

      <dialog ref={dialog} onClose={() => setOpen(false)} onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[92vw] max-w-4xl max-h-[88vh] rounded-xl bg-[#0E1018] text-white border border-[#22d3ee] backdrop:bg-black/80">
        {open && (
          <div className="p-5">
            <div className="flex justify-between items-center gap-4 mb-4">
              <h3 className="text-xl font-bold text-[#22d3ee]">{title}</h3>
<button
  onClick={() => dialog.current.close()}
  aria-label="Close photo viewer"
  className="text-black hover:text-[#0891b2] bg-gray-200 hover:bg-gray-300
  rounded-full p-3 text-xl transition-all duration-200 cursor-pointer"
>
  <FaTimes />
</button>            </div>
            <div className="grid gap-4">
  {photos.length > 0 && (
    <div className="relative flex items-center justify-center w-full">

      {/* Previous Arrow */}
      {photos.length > 1 && (
        <button
          onClick={() =>
            setIndex((index - 1 + photos.length) % photos.length)
          }
          className="absolute left-2 z-20 w-10 h-10 rounded-full
          bg-white text-black shadow-lg flex items-center justify-center
          hover:bg-[#22d3ee] transition"
          aria-label="Previous image"
        >
          <span className="text-3xl leading-none">‹</span>
        </button>
      )}

      {/* Single Image */}
      <img
        key={index}
        src={photos[index]}
        alt={`${title} ${index + 1}`}
        className="photo-pop rounded-lg"
        style={{
          display: 'block',
          margin: '0 auto',
          maxWidth: '100%',
          maxHeight: '65vh',
          objectFit: 'contain'
        }}
      />

      {/* Next Arrow */}
      {photos.length > 1 && (
        <button
          onClick={() =>
            setIndex((index + 1) % photos.length)
          }
          className="absolute right-2 z-20 w-10 h-10 rounded-full
          bg-white text-black shadow-lg flex items-center justify-center
          hover:bg-[#22d3ee] transition"
          aria-label="Next image"
        >
          <span className="text-3xl leading-none">›</span>
        </button>
      )}
    </div>
  )}

  {photos.length > 1 && (
    <p className="text-center text-gray-400 text-sm mt-3">
      {index + 1} / {photos.length}
    </p>
  )}
</div>
            {details.length === 0 && <p className="mt-4 text-gray-300 text-sm">{summary}</p>}
            {details.map(([heading, text]) => (
              <div key={heading} className="mt-4">
                <h4 className="text-yellow-400 font-bold text-sm">{heading}</h4>
                <p className="text-gray-300 text-sm">{text}</p>
              </div>
            ))}
          </div>
        )}
      </dialog>
    </div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const filtered = projects.filter((p) => filter === 'All' || p.category === filter);
  const visible = showAll ? filtered : filtered.slice(0, FIRST);
  const filters = ['All', ...categories.filter((c) => projects.some((p) => p.category === c))];

  return (
    <div className="relative min-h-screen bg-[#0A0A12] flex flex-col items-center mt-4 md:mt-28 pb-12">
      <style>{`
        @keyframes photo-pop { from { opacity: 0; transform: translateY(30px) scale(.85) rotate(-3deg); } }
        .photo-pop { animation: photo-pop .5s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .photo-pop { animation: none; } }
      `}</style>

      <div className="text-center mb-10 px-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-[#22d3ee] bg-clip-text text-transparent">Projects</h1>
        <p className="text-gray-400 mt-2">Explore my creative journey through code and design</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-8 px-4">
        {filters.map((name) => (
         <button key={name} onClick={() => { setFilter(name); setShowAll(false); }}
  className="px-4 py-2 rounded-full text-sm font-medium border"
  style={filter === name ? { background: '#fff', color: '#000' } : { color: '#fff' }}>
  {name === 'All' && <FaCode className="inline mr-1" />} {name}
</button>
        ))}
      </div>

      <div className="w-full px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>

      {filtered.length > FIRST && (
        <button onClick={() => setShowAll(!showAll)} className="btn btn-primary mt-8">{showAll ? 'Show less' : 'Show more'}</button>
      )}
    </div>
  );
};

export default Projects;