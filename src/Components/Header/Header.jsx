import { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faUser,
  faEnvelope,
  faSuitcase,
  faBars,
  faTimes,
} from '@fortawesome/free-solid-svg-icons';
import {
  faGithub as fabGithub,
  faLinkedin,
  faXTwitter,
  faFacebook,
} from '@fortawesome/free-brands-svg-icons';

export default function Sidebar({ activeSection = 'home', onNavigate }) {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const navLinks = [
    { id: 'home', icon: faHome, label: 'Home' },
    { id: 'about', icon: faUser, label: 'About' },
    { id: 'projects', icon: faSuitcase, label: 'Projects' },
    { id: 'contact', icon: faEnvelope, label: 'Contact' },
  ];

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onNavigate?.(id);
  };

  const socialLinks = [
    { href: 'https://github.com/Satyamjr', icon: fabGithub, label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/satyam-singh-7b4933231/', icon: faLinkedin, label: 'LinkedIn' },
    { href: 'https://x.com/_iamsanskari', icon: faXTwitter, label: 'Twitter' },
    { href: 'https://www.facebook.com/jrsatyams/', icon: faFacebook, label: 'Facebook' },
  ];

  return (
    <>
      
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="fixed top-4 left-4 z-50 sm:hidden text-2xl p-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded shadow"
      >
        <FontAwesomeIcon icon={faBars} />
      </button>

     
      {open && (
        <div className="fixed inset-0 bg-black/40 z-40 sm:hidden" />
      )}

      
      <div
        ref={drawerRef}
        className={`fixed top-0 left-0 h-screen w-64 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 z-50 p-4 shadow transform transition-transform duration-300 sm:hidden ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Menu</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="text-xl text-gray-700 dark:text-gray-300"
          >
            <FontAwesomeIcon icon={faTimes} />
          </button>
        </div>

        <ul className="space-y-6">
          {navLinks.map(({ id, icon, label }) => {
            const isActive = activeSection === id;
            return (
              <li key={label}>
                <a
                  href={`#${id}`}
                  onClick={(e) => handleLinkClick(e, id)}
                  className={`flex items-center gap-3 py-2 px-3 rounded-md text-lg font-medium transition ${
                    isActive
                      ? 'text-orange-700 dark:text-orange-400'
                      : 'text-gray-700 dark:text-gray-300'
                  } hover:bg-gray-100 dark:hover:bg-gray-800`}
                >
                  <FontAwesomeIcon icon={icon} />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex gap-4 justify-start">
          {socialLinks.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 dark:text-gray-400 hover:text-orange-700 dark:hover:text-orange-400"
              aria-label={label}
            >
              <FontAwesomeIcon icon={icon} className="text-xl" />
            </a>
          ))}
        </div>
      </div>

     
      <div className="hidden sm:fixed sm:top-0 sm:left-0 sm:h-screen sm:w-16 sm:hover:w-40 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 sm:hover:shadow-xl transition-all duration-300 ease-in-out sm:flex sm:flex-col sm:justify-between z-50">
        <div className="flex-1 flex flex-col justify-center">
          <ul className="flex flex-col items-start w-full space-y-6 px-2">
            {navLinks.map(({ id, icon, label }) => {
              const isActive = activeSection === id;
              return (
                <li key={label} className="w-full">
                  <a
                    href={`#${id}`}
                    onClick={(e) => handleLinkClick(e, id)}
                    className={`group flex items-center w-full px-3 py-2 rounded-md relative text-xl font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-orange-700 dark:text-orange-400'
                        : 'text-gray-700 dark:text-gray-300'
                    } hover:bg-gray-100 dark:hover:bg-gray-800`}
                  >
                    <span className="transition-opacity duration-200 group-hover:opacity-0">
                      <FontAwesomeIcon icon={icon} />
                    </span>
                    <span className="absolute left-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-sm">
                      {label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col items-center pb-6 space-y-4">
          {socialLinks.map(({ href, icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 dark:text-gray-400 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
              aria-label={label}
            >
              <FontAwesomeIcon icon={icon} className="text-lg" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
