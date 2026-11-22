import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NavStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
    .mtk-serif { font-family: 'Fraunces', Georgia, serif; }
    .mtk-sans  { font-family: 'DM Sans', system-ui, sans-serif; }

    @keyframes mtk-menu-in { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: translateY(0); } }
    .mtk-menu-in { animation: mtk-menu-in 0.25s ease both; }

    @keyframes mtk-item-in { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }
    .mtk-item-in { animation: mtk-item-in 0.35s ease both; }

    @media (prefers-reduced-motion: reduce) {
      .mtk-menu-in, .mtk-item-in { animation: none; }
    }
  `}</style>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Our Team', path: '/our-team' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#FAF3E9] text-[#072036] border-b border-[#072036]/10 shadow-sm mtk-sans">
      <NavStyle />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center" aria-label="Trek Skies home">
            <img src="/logo.png" alt="Trek Skies" className="h-14 sm:h-16 w-auto" />
          </Link>

          {/* Desktop pill navigation */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-[#072036]/10 bg-[#072036]/5 p-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-4 lg:px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#072036] text-[#FAF3E9]'
                      : 'text-[#072036]/70 hover:text-[#072036] hover:bg-[#072036]/5'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            to="/packages"
            className="hidden md:inline-block rounded-full bg-[#F59A1B] hover:bg-[#DD8610] text-[#072036] font-semibold text-sm px-6 py-3 transition-colors"
          >
            Explore Trips
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#072036]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mtk-menu-in bg-[#FAF3E9] px-4 pb-5 pt-3 space-y-1 border-t border-[#072036]/10">
          {[...navLinks, { name: 'Terms & Conditions', path: '/termsandconditions' }].map((link, i) => (
            <div key={link.path} className="mtk-item-in" style={{ animationDelay: `${i * 40}ms` }}>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block py-2.5 px-4 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#072036] text-[#FAF3E9]'
                      : 'text-[#072036]/80 hover:bg-[#072036]/5 hover:text-[#072036]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            </div>
          ))}
          <Link
            to="/packages"
            onClick={() => setIsOpen(false)}
            className="block text-center rounded-full bg-[#F59A1B] hover:bg-[#DD8610] text-[#072036] font-semibold text-sm px-4 py-3 mt-3 transition-colors"
          >
            Explore Trips
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;