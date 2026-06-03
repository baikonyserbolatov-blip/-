import React from 'react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <h1 className="text-2xl font-bold tracking-tighter text-accent">XENON</h1>
        <div className="hidden md:flex gap-6 text-sm font-medium uppercase tracking-widest text-muted">
          <a href="/" className="hover:text-white transition-colors">Store</a>
          <a href="/activity" className="hover:text-white transition-colors">Community</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Support</a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="bg-white/10 border-none rounded-full px-4 py-1.5 text-sm focus:ring-2 focus:ring-accent outline-none w-48 lg:w-64"
          />
        </div>
        <button className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
