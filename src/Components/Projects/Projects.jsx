
import { useMemo, useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaSearch, FaTimes } from 'react-icons/fa';

const projects = [
  {
    title: 'Invoice Generator',
    category: 'Web App',
    tech: ['React', 'Firebase', 'Chakra UI', 'Vite', 'Netlify'],
    description: 'A full-stack web app to generate and manage invoices...',
    github: 'https://github.com/Satyamjr/invoice-generator',
    demo: 'https://your-invoice-demo.netlify.app',
  },
  {
    title: 'Personal Portfolio Website',
    category: 'Web App',
    tech: ['React', 'Tailwind CSS', 'Firebase', 'GSAP', 'EmailJS'],
    description: 'A fast, animated, and responsive portfolio...',
    github: 'https://github.com/Satyamjr/New-portfolio',
    demo: 'https://github.com/Satyamjr/New-portfolio',
  },
  {
    title: 'Classic Pac-Man Game',
    category: 'Desktop Game',
    tech: ['Java', 'JavaFX'],
    description: 'A Java-based desktop clone of Pac-Man...',
    github: 'https://github.com/Satyamjr/Pacman',
    demo: '',
  },
  {
    title: '2D Snake Game with Multiplayer',
    category: 'Desktop Game',
    tech: ['Java', 'Swing'],
    description: 'Built a Snake game with multiplayer, collision detection...',
    github: 'https://github.com/Satyamjr/snake-game',
    demo: '',
  },
];

const CATEGORIES = ['All', 'Web App', 'Desktop Game'];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTech, setSelectedTech] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesTech =
        !selectedTech || project.tech.includes(selectedTech);
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.tech.some((item) => item.toLowerCase().includes(query));
      return matchesCategory && matchesTech && matchesQuery;
    });
  }, [selectedCategory, selectedTech, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== 'All' || selectedTech !== '' || searchQuery !== '';

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedTech('');
    setSearchQuery('');
  };

  return (
    <section
      id="projects"
      className="scroll-mt-6 max-w-7xl mx-auto py-16 bg-gradient-to-br from-white via-[#f8f9fa] to-[#f1f5f9] dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-white rounded-2xl"
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Projects</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          A few things I&apos;ve built recently
        </p>

        <div className="max-w-3xl mx-auto mb-10 space-y-4">
          <div className="relative">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects by name, description, or tech (e.g. React, Java)..."
              aria-label="Search projects"
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:border-orange-600 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <FaTimes />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-orange-700 text-white shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-700 hover:border-orange-500'
                }`}
              >
                {category}
              </button>
            ))}

            {selectedTech && (
              <button
                type="button"
                onClick={() => setSelectedTech('')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-orange-100 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200 cursor-pointer"
              >
                Tech: {selectedTech}
                <FaTimes className="text-xs" />
              </button>
            )}
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredProjects.length} of {projects.length} projects
            {hasActiveFilters && (
              <>
                {' · '}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-orange-700 dark:text-orange-400 hover:underline font-medium cursor-pointer"
                >
                  Reset filters
                </button>
              </>
            )}
          </p>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="max-w-md mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-8 shadow-sm">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              No projects match your current filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg bg-orange-700 hover:bg-orange-600 text-white font-medium transition cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <div
                key={project.title}
                className="flex flex-col justify-between bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-md hover:shadow-lg transition text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => {
                      const isActive = selectedTech === tech;
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() =>
                            setSelectedTech(isActive ? '' : tech)
                          }
                          className={`px-2.5 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                            isActive
                              ? 'bg-orange-700 text-white'
                              : 'bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-200 hover:bg-orange-200 dark:hover:bg-orange-900/70'
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700 flex gap-4">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 dark:text-blue-400 hover:underline gap-1.5 text-sm font-medium"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-800 dark:text-gray-200 hover:underline gap-1.5 text-sm font-medium"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
