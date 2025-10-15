import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUp } from 'lucide-react';

const Hero = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  const fullText = "Hi, I'm Rishabh Kumar\nFrom India";

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(Math.round(progress));
      
      // Show button when scrolled more than 300px
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typewriter effect
  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100); // Speed of typing (100ms per character)

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, x: 100 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: 1,
        ease: [0.6, -0.05, 0.01, 0.99] as const,
        delay: 0.5,
      },
    },
  };

  // Floating animation after typing is complete
  const floatingAnimation = currentIndex >= fullText.length ? {
    y: [0, -10, 0],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  } : {};

  // Format displayed text with styling
  const formatText = (text: string) => {
    const lines = text.split('\n');
    return (
      <>
        {lines[0] && (
          <div className="text-5xl md:text-7xl font-bold mb-6">
            {lines[0].split(' ').map((word, index) => {
              const isName = word === 'Rishabh' || word === 'Kumar';
              return (
                <span
                  key={index}
                  className={`${isName ? 'text-red-600' : 'text-white'} inline-block mr-4`}
                >
                  {word}
                </span>
              );
            })}
          </div>
        )}
        {lines[1] && (
          <div className="text-4xl md:text-5xl font-bold text-white">
            {lines[1]}
          </div>
        )}
      </>
    );
  };

  return (
    <>
      <section id="home" className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-left"
            >
              <motion.p
                variants={textVariants}
                className="text-gray-400 text-lg mb-4"
              >
                Web Designer
              </motion.p>
              
              <motion.div
                animate={floatingAnimation}
                style={{ willChange: 'transform' }}
              >
                {formatText(displayedText)}
                {currentIndex < fullText.length && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-1 h-12 md:h-16 bg-red-600 ml-1"
                  />
                )}
              </motion.div>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              className="flex justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.05, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative"
              >
                {/* Reduced glow effect - opacity from 30 to 15, blur from 2xl to xl */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.5 }}
                  className="absolute -inset-2 bg-gradient-to-r from-red-600 to-red-500 rounded-lg blur-xl opacity-15"
                />
                {/* Removed shadow-2xl for less inner shadow */}
                <motion.img 
                  src="/assets/Right profile.png" 
                  alt="Rishabh Kumar" 
                  className="rounded-lg w-full max-w-md object-cover shadow-lg relative z-10"
                  initial={{ filter: "blur(10px)" }}
                  animate={{ filter: "blur(0px)" }}
                  transition={{ duration: 1, delay: 1.5 }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ 
            opacity: currentIndex >= fullText.length ? 1 : 0, 
            y: currentIndex >= fullText.length ? [0, 10, 0] : 0
          }}
          transition={{ 
            opacity: { duration: 1 },
            y: { duration: 1.5, repeat: Infinity }
          }}
        >
          <ArrowDown className="text-red-600" size={32} />
        </motion.div>
      </section>

      {/* Scroll to Top Button with Percentage */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <div className="relative w-16 h-16">
              <svg className="w-16 h-16 transform -rotate-90">
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  cx="32"
                  cy="32"
                  r="28"
                  stroke="#DC2626"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 28}`}
                  strokeDashoffset={`${2 * Math.PI * 28 * (1 - scrollProgress / 100)}`}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
              </svg>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black border-2 border-red-600 rounded-full w-12 h-12 flex flex-col items-center justify-center group-hover:bg-red-600 transition-colors duration-300">
                  <ArrowUp className="text-white" size={16} />
                  <span className="text-white text-[10px] font-bold">{scrollProgress}%</span>
                </div>
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
};

export default Hero;