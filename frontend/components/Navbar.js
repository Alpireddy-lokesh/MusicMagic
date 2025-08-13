import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/50' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            {/* Animated Logo */}
            <div className="relative">
              <div className="logo-container">
                {/* Outer ring with gradient */}
                <div className="logo-ring animate-spin-slow">
                  <svg width="40" height="40" viewBox="0 0 40 40" className="logo-svg">
                    <defs>
                      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#1a1a2e" />
                        <stop offset="50%" stopColor="#6b46c1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                    <circle 
                      cx="20" 
                      cy="20" 
                      r="18" 
                      fill="none" 
                      stroke="url(#logoGradient)" 
                      strokeWidth="2"
                      strokeDasharray="6 3"
                    />
                  </svg>
                </div>
                
                {/* Inner music note */}
                <div className="logo-inner absolute inset-0 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" className="logo-note">
                    <path 
                      d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" 
                      fill="url(#logoGradient)"
                    />
                  </svg>
                </div>
                
                {/* Pulsing background */}
                <div className="logo-pulse absolute inset-0 rounded-full bg-purple-500/10 animate-pulse"></div>
              </div>
            </div>

            {/* Brand Name */}
            <div className="brand-text">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-800 via-purple-600 to-violet-600 bg-clip-text text-transparent">
                MusicMagic
              </h1>
              <div className="text-xs text-gray-500 -mt-1 font-medium">
                Discover • Play • Love
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#search" className="nav-link">
              <span className="nav-icon">🔍</span>
              Search
            </a>
            <a href="#trending" className="nav-link">
              <span className="nav-icon">🔥</span>
              Trending
            </a>
            <a href="#favorites" className="nav-link">
              <span className="nav-icon">❤️</span>
              Favorites
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="mobile-menu-btn">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .logo-container {
          position: relative;
          width: 40px;
          height: 40px;
        }

        .logo-ring {
          position: absolute;
          inset: 0;
        }

        .logo-svg {
          width: 100%;
          height: 100%;
        }

        .logo-note {
          animation: noteFloat 2s ease-in-out infinite;
          filter: drop-shadow(0 0 4px rgba(139, 92, 246, 0.3));
        }

        .logo-pulse {
          animation: pulseGlow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          font-medium;
          color: #4b5563;
          transition: all 0.2s ease;
          position: relative;
          overflow: hidden;
        }

        .nav-link:hover {
          color: #6b46c1;
          background-color: rgba(139, 92, 246, 0.1);
          transform: translateY(-1px);
        }

        .nav-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #6b46c1, #8b5cf6);
          transition: width 0.3s ease;
        }

        .nav-link:hover::before {
          width: 100%;
        }

        .nav-icon {
          font-size: 1.1rem;
          filter: grayscale(100%);
          transition: all 0.2s ease;
        }

        .nav-link:hover .nav-icon {
          filter: grayscale(0%);
          transform: scale(1.1);
        }

        .mobile-menu-btn {
          padding: 0.5rem;
          border-radius: 0.5rem;
          color: #4b5563;
          transition: all 0.2s ease;
        }

        .mobile-menu-btn:hover {
          color: #6b46c1;
          background-color: rgba(139, 92, 246, 0.1);
        }

        .brand-text {
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .brand-text:hover {
          transform: scale(1.02);
        }

        @keyframes noteFloat {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-2px) rotate(2deg);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .brand-text h1 {
            font-size: 1.5rem;
          }
          
          .brand-text div {
            font-size: 0.6rem;
          }
        }
      `}</style>
    </nav>
  );
}
