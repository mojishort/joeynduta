/*
Joy Nduta — Portfolio (React single-file starter)

This single-file React app is a starter scaffold for a multi-page
portfolio with rich animations using Framer Motion and Tailwind CSS.

Dependencies (install in your project):
  npm install react-router-dom framer-motion lenis
  (and set up Tailwind CSS per https://tailwindcss.com/docs/guides/create-react-app or your toolchain)

How to use:
  1. Create a React project (Vite recommended):
     npm create vite@latest joy-portfolio -- --template react
     cd joy-portfolio
  2. Install deps: npm install framer-motion react-router-dom lenis
  3. Set up Tailwind CSS (follow Tailwind docs) and include base styles.
  4. Replace src/App.jsx with this file's contents and add index.css importing Tailwind.
  5. Run: npm run dev (Vite) or npm start (CRA)

Notes:
 - Uses Tailwind utility classes throughout: replace or modify if you prefer plain CSS.
 - Placeholder images are used; swap in Joy's renders from /assets/images.
 - For heavy 3D or Lottie animations, add three.js or lottie-react as needed.
*/

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Sample project data (replace with real content and image paths)
const projects = [
  {
    id: "bungalow-3br",
    title: "3-Bedroom Contemporary Bungalow",
    category: "Residential",
    description: "Minimalist contemporary bungalow — neutral palette, warm wood accents, refined finishes.",
    images: ["/assets/images/bungalow-1.jpg", "/assets/images/bungalow-2.jpg", "/assets/images/bungalow-3.jpg"]
  },
  {
    id: "office-design",
    title: "Office & Commercial Interiors",
    category: "Commercial",
    description: "Elegant office spaces with premium materials and functional zoning.",
    images: ["/assets/images/office-1.jpg", "/assets/images/office-2.jpg"]
  }
];

// Motion variants
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -10 }
};
const pageTransition = { duration: 0.6, ease: "easeOut" };

// Simple Nav
function Nav() {
  return (
    <nav className="fixed w-full z-40 bg-white/70 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-gray-800 font-semibold">JN</div>
          <div className="hidden sm:block">
            <div className="text-sm font-semibold">Joy Nduta</div>
            <div className="text-xs text-gray-500">Interior Designer</div>
          </div>
        </Link>
        <div className="flex gap-4 items-center">
          <Link to="/projects" className="text-sm hover:text-gray-800">Projects</Link>
          <Link to="/about" className="text-sm hover:text-gray-800">About</Link>
          <Link to="/philosophy" className="text-sm hover:text-gray-800">Design</Link>
          <Link to="/contact" className="text-sm px-4 py-2 bg-gray-50 rounded-md border border-gray-100 hover:shadow">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

function Footer(){
  return (
    <footer className="mt-24 py-8 text-center text-sm text-gray-500">
      <div>© {new Date().getFullYear()} Joy Nduta Interiors — Designed & built with care.</div>
    </footer>
  );
}

// Home Page
function Home(){
  return (
    <motion.main className="pt-24 pb-12 max-w-6xl mx-auto px-6">
      <motion.section initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.8}} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Joy Nduta — Interior Designer</h1>
          <p className="mt-4 text-gray-600 max-w-xl">Designing spaces that balance function, culture, and refined minimalism. Specialised in residential and commercial interiors with compelling visual storytelling.</p>

          <div className="mt-6 flex gap-4">
            <Link to="/projects" className="px-5 py-3 rounded-md bg-gray-900 text-white font-medium hover:opacity-90">View Projects</Link>
            <a href="#contact" className="px-5 py-3 rounded-md border border-gray-200 text-gray-700">Contact</a>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {projects.slice(0,3).map(p=> (
              <motion.img key={p.id} src={p.images[0]} alt={p.title} className="h-24 w-full object-cover rounded-md shadow-sm" whileHover={{ scale: 1.03 }} />
            ))}
          </div>
        </div>

        <div className="relative h-96 flex items-center justify-center">
          {/* Hero image / could be an animated Lottie or 3D canvas */}
          <motion.div initial={{scale:0.95, opacity:0}} animate={{scale:1, opacity:1}} transition={{duration:0.9}} className="w-full h-full rounded-2xl overflow-hidden">
            <img src="/assets/images/hero-render.jpg" alt="hero" className="w-full h-full object-cover" />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="mt-16">
        <h2 className="text-2xl font-semibold">Featured Works</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p=> (
            <motion.a key={p.id} whileHover={{ y: -6 }} className="group block rounded-xl overflow-hidden border border-gray-100 shadow-sm" href={`/projects/${p.id}`}>
              <img src={p.images[0]} alt={p.title} className="h-48 w-full object-cover group-hover:scale-105 transform transition" />
              <div className="p-4 bg-white">
                <div className="text-sm text-gray-500">{p.category}</div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-xs text-gray-500 mt-2">{p.description}</div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.section>
    </motion.main>
  );
}

// About page
function About(){
  return (
    <motion.main className="pt-24 pb-12 max-w-4xl mx-auto px-6">
      <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
        <h1 className="text-3xl font-bold">About Joy</h1>
        <p className="mt-4 text-gray-600">I am a recent graduate in Interior Design with a strong passion for creating spaces that are not only functional but also culturally meaningful. I have a keen eye for detail and a passion for transforming spaces to reflect both functionality and aesthetic appeal.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold">Core Skills</h3>
            <ul className="mt-2 text-gray-600 list-disc list-inside">
              <li>Space planning & layout</li>
              <li>Material & color selection</li>
              <li>Technical drawing & 3D visualization</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Tools</h3>
            <p className="mt-2 text-gray-600">AutoCAD, SketchUp, Blender, V-Ray, Adobe Photoshop, Illustrator</p>
          </div>
        </div>
      </motion.div>
    </motion.main>
  );
}

// Design Philosophy page
function Philosophy(){
  return (
    <motion.main className="pt-24 pb-12 max-w-6xl mx-auto px-6">
      <motion.section initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6}}>
        <h1 className="text-3xl font-bold">Design Concept & Vision</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div whileHover={{ scale: 1.02 }} className="p-6 border rounded-lg">
            <h3 className="font-semibold">Minimalist & Modern</h3>
            <p className="text-gray-600 mt-2">Clean lines, uncluttered spaces, and a ‘less is more’ approach.</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="p-6 border rounded-lg">
            <h3 className="font-semibold">Neutral Palette</h3>
            <p className="text-gray-600 mt-2">Neutral colors to let functional elements shine.</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="p-6 border rounded-lg">
            <h3 className="font-semibold">Functional Furniture</h3>
            <p className="text-gray-600 mt-2">Sleek, multifunctional furniture pieces for modern living.</p>
          </motion.div>
        </div>
      </motion.section>
    </motion.main>
  );
}

// Projects listing
function Projects(){
  return (
    <motion.main className="pt-24 pb-12 max-w-6xl mx-auto px-6">
      <h1 className="text-3xl font-bold">Projects</h1>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </motion.main>
  );
}

function ProjectCard({project}){
  return (
    <motion.div whileHover={{ y: -8 }} className="group bg-white rounded-xl overflow-hidden border">
      <Link to={`/projects/${project.id}`} className="block">
        <img src={project.images[0]} alt={project.title} className="h-52 w-full object-cover group-hover:scale-105 transition transform" />
        <div className="p-4">
          <div className="text-xs text-gray-400">{project.category}</div>
          <div className="font-semibold mt-1">{project.title}</div>
          <div className="text-sm text-gray-500 mt-2">{project.description}</div>
        </div>
      </Link>
    </motion.div>
  );
}

// Project detail page
function ProjectDetail(){
  const { id } = useParams();
  const project = projects.find(p=> p.id === id);
  if(!project) return <div className="pt-24 p-6">Project not found</div>;

  return (
    <motion.main className="pt-24 pb-12 max-w-6xl mx-auto px-6">
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6}}>
        <h1 className="text-3xl font-bold">{project.title}</h1>
        <div className="mt-4 text-gray-600">{project.description}</div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.images.map((img, idx) => (
            <motion.img key={idx} src={img} alt={`${project.title}-${idx}`} className="w-full h-64 object-cover rounded-lg" whileHover={{ scale: 1.02 }} />
          ))}
        </div>

        <div className="mt-8">
          <h3 className="font-semibold">Moodboard & Floor Plans</h3>
          <p className="text-gray-600 mt-2">Insert text describing the moodboard or the concept behind the project. Include downloadable PDFs or floor plan images here.</p>
        </div>
      </motion.div>
    </motion.main>
  );
}

// Contact page
function Contact(){
  return (
    <motion.main className="pt-24 pb-12 max-w-3xl mx-auto px-6">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 text-gray-600">Interested in working together? Send a message — I usually reply within 24-48 hours.</p>

      <motion.form className="mt-6 grid gap-4" onSubmit={(e)=>{ e.preventDefault(); alert('Form submitted (wireframe)') }}>
        <input className="p-3 border rounded-md" placeholder="Your name" required />
        <input className="p-3 border rounded-md" placeholder="Your email" type="email" required />
        <textarea className="p-3 border rounded-md h-36" placeholder="Message / brief" required />
        <button className="px-6 py-3 rounded-md bg-gray-900 text-white font-medium">Send message</button>
      </motion.form>

      <div id="contact" className="mt-8 text-sm text-gray-500">
        <div>Email: joynduta11@gmail.com</div>
        <div>Phone: +254746120364</div>
      </div>
    </motion.main>
  );
}

// App wrapper with routing and simple page transitions
export default function App(){
  return (
    <Router>
      <Nav />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="/philosophy" element={<PageWrapper><Philosophy /></PageWrapper>} />
          <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
          <Route path="/projects/:id" element={<PageWrapper><ProjectDetail /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </Router>
  );
}

function PageWrapper({children}){
  return (
    <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
      {children}
    </motion.div>
  );
}
