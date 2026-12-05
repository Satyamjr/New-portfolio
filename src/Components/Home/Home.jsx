import { FaFilePdf } from 'react-icons/fa';
import profilePic from '../../Assets/Images/profile.jpg';

export default function Home() {
  return (
    <section
      id="home"
      className="scroll-mt-6 relative flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-8 lg:gap-12 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 sm:py-24 rounded-2xl bg-gradient-to-b from-white to-[#fdf5f1] dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white"
    >
      <div className="md:flex-1 w-full z-10 text-center md:text-left">
        <h2 className="animate-fade-up text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
          Hi, <br />
          I'm <span className="text-orange-700">Satyam Singh <span className="wave-emoji">👋</span></span>
        </h2>
        <h3 className="animate-fade-up-delay-1 text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-800 dark:text-gray-300 mt-4">
          Software Engineer / Web Developer
        </h3>
        <a
          href="/Satyam_Singh_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="animate-fade-up-delay-2 inline-flex items-center gap-2 mt-6 px-6 py-3 bg-white dark:bg-gray-800 text-black dark:text-white font-medium border border-orange-700 rounded-lg shadow hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
        >
          <FaFilePdf className="text-red-600 text-xl" />
          Download CV
        </a>
      </div>

      <div className="w-full md:w-auto shrink-0 relative flex justify-center md:justify-end animate-profile-in">
        <div className="group relative animate-gentle-float">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-orange-600/10 dark:bg-orange-500/15 blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"
          />
          <div className="relative w-56 sm:w-64 lg:w-96 aspect-square shrink-0 rounded-full border-[6px] border-orange-700 shadow-lg overflow-hidden transition-shadow duration-500 group-hover:shadow-orange-700/25">
            <img
              src={profilePic}
              alt="Satyam Singh"
              className="object-cover object-top w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}