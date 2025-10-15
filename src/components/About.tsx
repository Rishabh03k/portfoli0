import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Lottie from 'lottie-react';
import { Download, MapPin, Coffee, Heart } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const stats = [
    { label: 'Years Experience', value: '5+', icon: Coffee },
    { label: 'Projects Completed', value: '50+', icon: Heart },
    { label: 'Happy Clients', value: '30+', icon: MapPin },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.17, 0.67, 0.83, 0.67] as const,
      },
    },
  };

  // Placeholder Lottie animation data with red theme
  const lottieData = {
    v: "5.7.4",
    fr: 60,
    ip: 0,
    op: 180,
    w: 200,
    h: 200,
    nm: "Developer Animation",
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: "Circle",
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 1, k: [
            { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 0, s: [0] },
            { t: 179, s: [360] }
          ]},
          p: { a: 0, k: [100, 100, 0] },
          s: { a: 0, k: [100, 100, 100] }
        },
        ao: 0,
        shapes: [
          {
            ty: "gr",
            it: [
              {
                d: 1,
                ty: "el",
                s: { a: 0, k: [60, 60] },
                p: { a: 0, k: [0, 0] }
              },
              {
                ty: "fl",
                c: { a: 0, k: [0.86, 0.15, 0.15, 1] },
                o: { a: 0, k: 100 }
              }
            ]
          }
        ],
        ip: 0,
        op: 180,
        st: 0
      }
    ]
  };

  return (
    <SectionWrapper id="about">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent"
          >
            About Me
          </motion.h2>
          <motion.div
            variants={itemVariants}
            className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-500 mx-auto rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]"
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div
              variants={itemVariants}
              className="relative group"
            >
              <div className="relative w-80 h-80 mx-auto lg:mx-0">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 rounded-2xl shadow-[0_0_30px_rgba(220,38,38,0.4)]"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute inset-2 bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-xl"
                  whileHover={{ rotateY: 180 }}
                  transition={{ duration: 0.8 }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden">
                    <img
                      src="https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=400"
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-red-600 to-red-500 flex items-center justify-center">
                    <div className="text-white text-center p-8">
                      <h3 className="text-2xl font-bold mb-4">Let's Connect!</h3>
                      <p className="text-red-100 mb-6">Ready to bring your ideas to life</p>
                      <motion.button
                        className="px-6 py-3 bg-white text-red-600 rounded-lg font-semibold shadow-[0_0_15px_rgba(220,38,38,0.3)]"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Say Hello
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center p-6 rounded-2xl bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-red-600/20 shadow-[0_0_15px_rgba(220,38,38,0.1)]"
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    boxShadow: "0 0 25px rgba(220,38,38,0.3)"
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-red-600" />
                  <motion.div
                    className="text-2xl font-bold text-gray-900 dark:text-white mb-1"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start mb-8"
            >
              <div className="w-32 h-32">
                <Lottie
                  animationData={lottieData}
                  loop={true}
                  autoplay={true}
                />
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              I'm a passionate full-stack developer with over 3 years of experience creating 
              digital solutions that make a difference. My journey in tech began with a 
              curiosity about how things work, and it has evolved into a love for crafting 
              beautiful, functional applications.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed"
            >
              I specialize in modern web technologies including React, Node.js, and cloud 
              platforms. When I'm not coding, you'll find me exploring new technologies, 
              contributing to open source projects, or sharing knowledge with the developer community.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                What I Bring to the Table:
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                {[
                  'Clean, maintainable code architecture',
                  'User-centered design thinking',
                  'Strong problem-solving skills',
                  'Collaborative team spirit',
                  'Continuous learning mindset'
                ].map((item, index) => (
                  <motion.li
                    key={item}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: index * 0.1 + 1 }}
                  >
                    <div className="w-2 h-2 bg-red-600 rounded-full shadow-[0_0_5px_rgba(220,38,38,0.5)]" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="pt-6"
            >
              <motion.a
                href="public/assets/Rishabh_Kumar_Resume.pdf"
                download="Rishabh_Kumar_Resume.pdf"
                className="inline-flex px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-full font-semibold items-center space-x-2 shadow-[0_0_20px_rgba(220,38,38,0.4)] cursor-pointer"
                whileHover={{ 
                  scale: 1.05, 
                  y: -2,
                  boxShadow: "0 0 30px rgba(220,38,38,0.6)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Download size={20} />
                <span>Download Resume</span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;