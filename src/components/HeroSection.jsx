import Link from 'next/link';

const HeroSection = () => {
  return (
    <div
      className="relative bg-cover bg-center h-[80vh] flex items-center justify-center text-center overflow-hidden"
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-30"></div>
      <div className="relative z-10 text-white px-4 max-w-6xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 animate-fade-in-down">
          Faiza Beauty Saloon
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mt-4 max-w-3xl mx-auto mb-8 animate-fade-in-up">
          Experience luxury and transformation with our premium beauty services
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up animation-delay-300">
          <Link
            href="/contact"
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Book Appointment
          </Link>
          <Link
            href="/services"
            className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold border-2 border-white hover:bg-white hover:bg-opacity-30 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            View Services
          </Link>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          ></path>
        </svg>
      </div>
    </div>
  );
};

export default HeroSection;
