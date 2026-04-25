/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Search, Facebook, Instagram, Twitter, ChevronDown, Heart, FolderPlus } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-6 px-8 md:px-20 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-2">
        <div className="bg-brand-orange text-white p-1.5 rounded-lg flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
            <path d="M12 4L4 20H8.5L10 16.5H14L15.5 20H20L12 4ZM10.8 14.5L12 11.5L13.2 14.5H10.8Z" fill="currentColor"/>
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight">antools.</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-text-secondary text-sm font-medium">
        <a href="#" className="hover:text-white transition-colors">Home</a>
        <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
          Categories <ChevronDown size={14} />
        </a>
        <a href="#" className="hover:text-white transition-colors">My Collections</a>
        <a href="#" className="hover:text-white transition-colors">Blog</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-text-secondary hover:text-white transition-colors text-sm font-medium">
          Login
        </button>
        <button className="bg-brand-orange hover:bg-opacity-90 transition-all text-white px-6 py-2.5 rounded-xl font-semibold text-sm">
          Sign Up
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <div className="grid md:grid-cols-2 gap-12 items-center px-8 md:px-20 max-w-7xl mx-auto w-full pt-12 md:pt-24 min-h-[600px] relative">
      <div className="z-10">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-display font-semibold leading-[1.1] mb-6"
        >
          Awesome tools for <br />
          Designer & Developer<span className="text-brand-orange">.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-text-secondary text-base md:text-lg mb-10 max-w-md leading-relaxed"
        >
          Antool is a web collection of information on paid or 
          free Design and Development tools
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-[#283036] rounded-2xl p-2 flex items-center gap-3 max-w-lg mb-12 shadow-2xl border border-white/5"
        >
          <div className="pl-4 text-text-secondary">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="find more than 430+ tools..."
            className="bg-transparent flex-1 border-none focus:ring-0 text-white placeholder:text-text-secondary/50 text-sm py-3"
          />
          <button className="bg-brand-orange hover:bg-opacity-90 text-white px-8 py-3 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-brand-orange/20">
            Search
          </button>
        </motion.div>

        <div className="flex items-center gap-6 mt-16">
          <a href="#" className="text-text-secondary hover:text-white transition-colors">
            <Facebook size={24} />
          </a>
          <a href="#" className="text-text-secondary hover:text-white transition-colors">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-text-secondary hover:text-white transition-colors">
            <Twitter size={24} />
          </a>
        </div>
      </div>

      <div className="relative h-full hidden md:flex items-center justify-center">
        {/* Abstract shapes mimicking the right-side illustration */}
        <div className="relative w-full aspect-square max-w-lg">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="absolute right-0 top-0 w-[120%] h-full pointer-events-none"
          >
            {/* Dark cards/blocks floating */}
            <div className="absolute top-[20%] right-[10%] w-[80%] h-[120%] bg-[#22292F] rounded-3xl transform skew-y-[-15deg] shadow-2xl border border-white/5 overflow-hidden">
               {/* Accents within the blocks */}
               <div className="absolute top-0 right-0 w-full h-[30%] bg-[#2A343B] border-b border-white/5"></div>
               <div className="absolute bottom-[20%] left-0 w-[40%] h-[5%] bg-brand-orange/60 rounded-full blur-xl translate-x-[-20%]"></div>
               
               {/* "Code" lines */}
               <div className="absolute top-[40%] left-[10%] w-[60%] h-2 bg-white/5 rounded-full"></div>
               <div className="absolute top-[45%] left-[10%] w-[40%] h-2 bg-white/5 rounded-full"></div>
               <div className="absolute top-[55%] left-[10%] w-[70%] h-2 bg-white/5 rounded-full"></div>
            </div>
            
            <div className="absolute top-[5%] right-[-10%] w-[70%] h-[90%] bg-[#1A2126] rounded-3xl transform skew-y-[-15deg] shadow-2xl border border-white/5 mix-blend-overlay opacity-50"></div>

            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[15%] left-[30%] w-12 h-12 bg-[#283036] rounded-xl flex items-center justify-center shadow-xl border border-white/10"
            >
              <div className="text-brand-orange font-bold">A</div>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[40%] right-[10%] w-10 h-10 bg-[#283036] rounded-xl flex items-center justify-center shadow-xl border border-white/10"
            >
              <div className="text-white/40 font-bold">S</div>
            </motion.div>

            {/* Blue accent block */}
            <div className="absolute top-[30%] right-[5%] w-[40%] h-[8%] bg-[#4B6B8A]/40 rounded-lg transform skew-y-[-15deg] border border-white/10 backdrop-blur-sm"></div>
            
            {/* Bracket shapes */}
            <div className="absolute top-[20%] left-[20%] text-[180px] font-thin text-white/5 pointer-events-none select-none">
              {'{'}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const tools = [
  {
    name: "FIGMA",
    category: "Free",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 10C12 7.79086 13.7909 6 16 6C18.2091 6 20 7.79086 20 10V14H16C13.7909 14 12 12.2091 12 10Z" fill="#F24E1E"/>
        <path d="M20 6C22.2091 6 24 7.79086 24 10C24 12.2091 22.2091 14 20 14V6Z" fill="#FF7262"/>
        <path d="M12 18C12 15.7909 13.7909 14 16 14H20V22H16C13.7909 22 12 20.2091 12 18Z" fill="#A259FF"/>
        <path d="M12 26C12 23.7909 13.7909 22 16 22H20V26C20 28.2091 18.2091 30 16 30C13.7909 30 12 28.2091 12 26Z" fill="#1ABCFE"/>
        <path d="M24 22C26.2091 22 28 20.2091 28 18C28 15.7909 26.2091 14 24 14C21.7909 14 20 15.7909 20 18C20 20.2091 21.7909 22 24 22Z" fill="#0ACF83"/>
      </svg>
    )
  },
  {
    name: "Sketch",
    category: "Trial & Paid",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    featured: true,
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
         <path d="M20 6L8 14L20 34L32 14L20 6Z" fill="#FDB300"/>
         <path d="M20 6L14 14H26L20 6Z" fill="#FBDB5A"/>
         <path d="M8 14H14L20 6L8 14Z" fill="#FDB300"/>
         <path d="M26 14H32L20 6L26 14Z" fill="#FDB300"/>
         <path d="M14 14L20 34L26 14H14Z" fill="#EA6C00"/>
         <path d="M8 14L20 34L14 14H8Z" fill="#FDB300"/>
         <path d="M32 14L20 34L26 14H32Z" fill="#FDB300"/>
      </svg>
    )
  },
  {
    name: "Visual Studio Code",
    category: "Free",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21.7915 4.39462L12.3385 11.2374L7.54013 7.82855L4.41624 9.17706C4.01529 9.35123 3.75 9.74313 3.75 10.17V21.8214C3.75 22.2573 4.02611 22.6565 4.43445 22.8227L7.54013 24.1819L12.3385 20.7816L21.7915 27.6163C22.6841 28.2541 23.9458 27.6369 23.9458 26.5451V5.45781C23.9458 4.35701 22.671 3.74363 21.7915 4.39462Z" fill="#007ACC"/>
        <path d="M12.3385 11.2374L19.4975 16.0042L12.3385 20.7816V11.2374Z" fill="#FFFFFF" fillOpacity="0.2"/>
      </svg>
    )
  },
  {
    name: "Notion",
    category: "Free & Paid",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 border-2 border-black/10">
        <span className="text-black font-black text-2xl leading-none">N</span>
      </div>
    )
  },
  {
    name: "Slack",
    category: "Free & Paid",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 50C15 44.4772 19.4772 40 25 40H35V60H25C19.4772 60 15 55.5228 15 50Z" fill="#E01E5A"/>
        <path d="M50 15C55.5228 15 60 19.4772 60 25V35H40V25C40 19.4772 44.4772 15 50 15Z" fill="#36C5F0"/>
        <path d="M85 50C85 55.5228 80.5228 60 75 60H65V40H75C80.5228 40 85 44.4772 85 50Z" fill="#2EB67D"/>
        <path d="M50 85C44.4772 85 40 80.5228 40 75V65H60V75C60 80.5228 55.5228 85 50 85Z" fill="#ECB22E"/>
      </svg>
    )
  },
  {
    name: "Invision",
    category: "Free & Paid",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <div className="w-10 h-10 bg-[#FF3366] rounded-lg flex items-center justify-center p-1">
        <span className="text-white font-black text-2xl leading-none italic">in</span>
      </div>
    )
  }
];

const newcomerTools = [
  {
    name: "Zeplin",
    category: "Free & Paid",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 30C25.5228 30 30 25.5228 30 20C30 14.4772 25.5228 10 20 10C14.4772 10 10 14.4772 10 20C10 25.5228 14.4772 30 20 30Z" fill="#FFC93C" />
        <path d="M25 15L15 25" stroke="#F45905" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: "PHPStorm",
    category: "Free",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    featured: true,
    icon: (
      <div className="w-10 h-10 bg-[#000000] rounded-lg flex items-center justify-center p-1 border border-white/20">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 2H4C2.9 2 2 2.9 2 4V20C2 21.1 2.9 22 4 22H20C21.1 22 22 21.1 22 20V4C22 2.9 21.1 2 20 2ZM10 17H7V10H10V17ZM17 17H14V10H17V17Z" fill="white"/>
          <rect x="7" y="10" width="3" height="7" fill="#A259FF"/>
          <rect x="14" y="10" width="3" height="7" fill="#1ABCFE"/>
        </svg>
      </div>
    )
  },
  {
    name: "Toolbox",
    category: "Free",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="8" width="16" height="12" rx="2" fill="#A259FF" />
        <path d="M8 8V6C8 4.89543 8.89543 4 10 4H14C15.1046 4 16 4.89543 16 6V8" stroke="#A259FF" strokeWidth="2" />
      </svg>
    )
  },
  {
    name: "Procreate",
    category: "Paid",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    icon: (
      <div className="w-10 h-10 bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500 rounded-lg"></div>
    )
  }
];

const ToolCard = ({ tool }: { tool: typeof tools[0] & { featured?: boolean } }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`p-8 rounded-3xl transition-all group ${
        tool.featured 
          ? "bg-[#283036] shadow-2xl border border-white/10 relative overflow-hidden" 
          : "hover:bg-[#283036]/40 border border-transparent hover:border-white/5"
      }`}
    >
      {tool.featured && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 blur-3xl -z-0"></div>
      )}
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 flex items-center justify-center">
            {tool.icon}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white/90">{tool.name}</h3>
            <p className={`text-sm font-medium ${tool.featured ? 'text-brand-orange' : 'text-brand-orange/70'}`}>
              {tool.category}
            </p>
          </div>
        </div>
        
        <p className="text-text-secondary text-sm leading-relaxed mb-8">
          {tool.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className={`transition-colors flex items-center justify-center w-10 h-10 rounded-xl ${tool.featured ? 'bg-white/5 text-brand-orange' : 'text-text-secondary hover:text-white'}`}>
              <Heart size={20} fill={tool.featured ? "currentColor" : "none"} />
            </button>
            <button className="text-text-secondary hover:text-white transition-colors flex items-center justify-center w-10 h-10 rounded-xl">
              <FolderPlus size={20} />
            </button>
          </div>
          
          <button className={`px-6 py-2.5 rounded-xl font-semibold text-sm transition-all ${
            tool.featured 
              ? "bg-brand-orange text-white shadow-lg shadow-brand-orange/20" 
              : "text-text-secondary hover:text-white"
          }`}>
            Visit
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const PopularTools = () => {
  return (
    <section className="py-24 px-8 md:px-20 max-w-7xl mx-auto w-full text-center">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-semibold mb-6"
      >
        Most Popular Tools
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-text-secondary max-w-lg mx-auto mb-16"
      >
        Tools for the best Designers and Developers most popularly used in the world
      </motion.p>
      
      <div className="grid md:grid-cols-3 gap-8 text-left">
        {tools.map((tool, idx) => (
          <ToolCard key={idx} tool={tool} />
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <button className="border border-white/10 text-brand-orange hover:bg-white/5 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all">
          Load more
        </button>
      </motion.div>
    </section>
  );
};

const Brands = () => {
  return (
    <section className="py-24 px-8 md:px-20 max-w-7xl mx-auto w-full">
      <div className="bg-[#283036]/40 backdrop-blur-xl border border-white/5 rounded-[40px] px-8 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 to-transparent"></div>
        <div className="relative z-10">
          <p className="text-white/80 font-medium mb-12">Trusted more than 150+ brand</p>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24 grayscale opacity-40 hover:opacity-100 transition-opacity">
            {/* Microsoft */}
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 23 23" fill="white">
                <path d="M0 0h11v11H0zM12 0h11v11H12zM0 12h11v11H0zM12 12h11v11H12z"/>
              </svg>
              <span className="font-bold text-xl">Microsoft</span>
            </div>
            
            {/* Google */}
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl">Google</span>
            </div>

            {/* Slack */}
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 100 100" fill="white">
                <path d="M15 50C15 44.4772 19.4772 40 25 40H35V60H25C19.4772 60 15 55.5228 15 50Z"/>
                <path d="M50 15C55.5228 15 60 19.4772 60 25V35H40V25C40 19.4772 44.4772 15 50 15Z"/>
                <path d="M85 50C85 55.5228 80.5228 60 75 60H65V40H75C80.5228 40 85 44.4772 85 50Z"/>
                <path d="M50 85C44.4772 85 40 80.5228 40 75V65H60V75C60 80.5228 55.5228 85 50 85Z"/>
              </svg>
              <span className="font-bold text-xl tracking-tight">slack</span>
            </div>

            {/* WordPress */}
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                <path d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm-3.328 18.003c.516-.165 1.056-.475 1.056-.889 0-.256-.167-.714-.417-1.397l-1.921-5.187c.216-.011.442-.016.68-.016.632 0 1.25.044 1.838.127l.119-.481c-.516-.048-1.02-.072-1.5-.072-1.161 0-2.072.103-2.614.302l.06-.216c.302-.12.518-.216.611-.274-.236-.612-.472-1.22-.708-1.828-.236-.612-.472-1.22-.708-1.828l-1.055-2.731c-.302.167-.474.343-.516.516-.041.173.04.432.24.778l2.614 7.02c.321.824.641 1.642.961 2.449-.302.775-.605 1.551-.908 2.327l-2.001-5.385c-.473-.321-.83-.482-1.056-.482-.132 0-.236.056-.341.167l.119.467c.501.016 1.101.024 1.801.024.474 0 .9-.004 1.278-.012l.119-.481c-.488-.135-.856-.203-1.119-.203-.432 0-.829.117-1.192.351l3.35 9.006c.075.201.127.351.15.451h.06c.324-.954.649-1.908.974-2.863l.913-2.434 2.893 7.731h.119zm3.565-12.75l-2.8 7.331h.12l1.625-4.5h.06l1.609 4.5h.119l-2.733-7.331zm5.176 1.884l-.576 1.554-1.21-3.238c-.375-.164-.783-.247-1.21-.247-.417 0-.805.077-1.164.232l.334.893c.184.453.367.907.551 1.36.184.453.367.907.551 1.36.184.453.367.907.551 1.36.184.453.367.907.551 1.36l1.21 3.238zm1.085 1.327l-2.614-7.019c-.394-.131-.836-.197-1.319-.197-.47 0-.912.062-1.319.186l.66 1.769c.531 1.42 1.062 2.84 1.593 4.26s1.062 2.84 1.593 4.26l.487 1.306 2.001-5.385c.376-.113.639-.169.782-.169.098 0 .17.062.24.186l.119-.484c-.451-.016-1.04-.024-1.74-.024-.51 0-1.037.004-1.564.012l-.119.484c.431.119.784.179 1.056.179.351 0 .736-.101 1.164-.303z"/>
              </svg>
              <span className="font-bold text-xl uppercase tracking-tighter">WordPress</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const NewcomerTools = () => {
  return (
    <section className="py-24 px-8 md:px-20 max-w-7xl mx-auto w-full">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-semibold mb-6"
          >
            Newcomer Tools
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary max-w-md mb-10 leading-relaxed"
          >
            Wow! see the latest update of the most recommended tools from reliable designers and developers
          </motion.p>
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-brand-orange hover:bg-opacity-90 transition-all text-white px-8 py-3.5 rounded-xl font-semibold text-sm shadow-lg shadow-brand-orange/20"
          >
            Explore more
          </motion.button>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          {newcomerTools.map((tool, idx) => (
            <ToolCard key={idx} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section className="py-24 px-8 md:px-20 max-w-7xl mx-auto w-full relative">
      <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32 text-left">
        <div className="relative w-full max-w-sm shrink-0">
           <div className="aspect-[4/5] bg-gradient-to-b from-[#283036] to-[#1E252B] rounded-[40px] overflow-hidden relative shadow-2xl border border-white/5">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-60"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E252B] via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 bg-[#283036]/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 z-10">
                <h4 className="text-xl font-semibold">Ronald Richards</h4>
                <p className="text-text-secondary text-sm">Product Manager</p>
              </div>
           </div>
           
           <div className="absolute -top-6 -right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-xl z-20 overflow-hidden border-4 border-[#1E252B]">
              <div className="w-full h-full bg-[#EA4335] flex items-center justify-center font-bold text-white">M</div>
           </div>
           <div className="absolute top-1/2 -left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl z-20 overflow-hidden border-4 border-[#1E252B]">
              <div className="w-full h-full bg-[#0ACF83] flex items-center justify-center font-bold text-white text-xs">S</div>
           </div>
        </div>

        <div className="flex-1">
          <div className="text-brand-orange mb-8 opacity-40">
            <svg width="40" height="30" viewBox="0 0 40 30" fill="currentColor">
              <path d="M0 30V15H8C8 8 12 4 18 0L20 4C16 8 14 12 14 18H20V30H0ZM20 30V15H28C28 8 32 4 38 0L40 4C36 8 34 12 34 18H40V30H20Z" />
            </svg>
          </div>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 italic">
            Incididunt cillum do sint sint enim ullamco id deserunt mollit
            qui reprehenderit do. Velit ex tempor cillum ad sint occaecat.
            Do nulla velit labore occaecat do deserunt Lorem magna 
            officia incididunt consectetur amet. Sunt consectetur veniam 
            minim ex commodo sint non. Occaecat aute officia excepteur 
            non laboris id qui ad.
          </p>
          
          <div className="flex items-center gap-4">
             <div className="w-12 h-1 bg-white/10 rounded-full cursor-pointer hover:bg-brand-orange/40 transition-colors"></div>
             <div className="w-12 h-1 bg-brand-orange rounded-full cursor-pointer"></div>
             <div className="w-12 h-1 bg-white/10 rounded-full cursor-pointer hover:bg-brand-orange/40 transition-colors"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const BecomeContributor = () => {
  return (
    <section className="py-32 px-8 md:px-20 max-w-7xl mx-auto w-full text-center">
      <motion.h2 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-display font-semibold mb-6"
      >
        Become a contributor?
      </motion.h2>
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-text-secondary max-w-sm mx-auto mb-16 leading-relaxed"
      >
        Join us and get tips & tricks to become a great Designer and Developer
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="bg-[#283036] rounded-2xl p-2 flex items-center gap-3 max-w-xl mx-auto shadow-2xl border border-white/5 overflow-hidden"
      >
        <input 
          type="email" 
          placeholder="Enter your email..."
          className="bg-transparent flex-1 border-none focus:ring-0 text-white placeholder:text-text-secondary/50 text-sm py-4 ml-4"
        />
        <button className="bg-brand-orange hover:bg-opacity-90 text-white px-10 py-4 rounded-xl font-semibold text-sm transition-all whitespace-nowrap">
          Join Us
        </button>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-24 pb-12 px-8 md:px-20 max-w-7xl mx-auto w-full border-t border-white/5">
      <div className="grid md:grid-cols-4 gap-16 mb-24 text-left">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-brand-orange text-white p-1.5 rounded-lg flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                <path d="M12 4L4 20H8.5L10 16.5H14L15.5 20H20L12 4ZM10.8 14.5L12 11.5L13.2 14.5H10.8Z" fill="currentColor"/>
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">antools.</span>
          </div>
          <p className="text-text-secondary text-sm font-medium mb-4">Copyright 2021. Antools</p>
          <p className="text-text-secondary text-xs leading-loose opacity-60">
            Antool is a web collection of information on paid or 
            free Design and Development tools
          </p>
        </div>
        
        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-semibold text-white/90">Contact Us</h4>
          <a href="tel:+621987463" className="text-text-secondary text-sm hover:text-white transition-colors">+621987463</a>
          <p className="text-text-secondary text-sm">M Building, No.10 A</p>
          <a href="mailto:antools@awesome.com" className="text-text-secondary text-sm hover:text-white transition-colors">antools@awesome.com</a>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-semibold text-white/90">Categories</h4>
          <a href="#" className="text-text-secondary text-sm hover:text-white transition-colors">Design</a>
          <a href="#" className="text-text-secondary text-sm hover:text-white transition-colors">Development</a>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-lg font-semibold text-white/90">Company Info</h4>
          <a href="#" className="text-text-secondary text-sm hover:text-white transition-colors">About Us</a>
          <a href="#" className="text-text-secondary text-sm hover:text-white transition-colors">Our Partners</a>
          <a href="#" className="text-text-secondary text-sm hover:text-white transition-colors">Blog</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />
        <PopularTools />
        <Brands />
        <NewcomerTools />
        <Testimonials />
        <BecomeContributor />
      </main>
      <Footer />
      
      {/* Background radial gradient for depth */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-brand-orange/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-orange/5 blur-[100px] rounded-full"></div>
      </div>
    </div>
  );
}
