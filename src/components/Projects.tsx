import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, Play, Filter } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [filter, setFilter] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filters = ['All', 'Web', 'Mobile', 'UI/UX', 'AI/ML', 'E-commerce'];

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'E-commerce',
      description: 'A full-stack e-commerce platform with real-time inventory management, payment processing, and admin dashboard.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Redis'],
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'AI Chat Assistant',
      category: 'AI/ML',
      description: 'Intelligent chat assistant powered by machine learning with natural language processing capabilities.',
      technologies: ['Python', 'TensorFlow', 'React', 'WebSocket', 'Docker'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'Fitness Tracking App',
      category: 'Mobile',
      description: 'Cross-platform mobile app for fitness tracking with social features and personalized workout plans.',
      technologies: ['React Native', 'Firebase', 'Redux', 'Maps API'],
      image: 'https://images.pexels.com/photos/4162492/pexels-photo-4162492.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'Real Estate Dashboard',
      category: 'Web',
      description: 'Comprehensive dashboard for real estate management with analytics, property listings, and client management.',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'ChartJS'],
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 5,
      title: 'Blockchain Wallet',
      category: 'Web',
      description: 'Secure cryptocurrency wallet with multi-currency support and advanced security features.',
      technologies: ['React', 'Web3.js', 'Solidity', 'MetaMask'],
      image: 'https://images.pexels.com/photos/7788009/pexels-photo-7788009.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 6,
      title: 'Brand Identity Design',
      category: 'UI/UX',
      description: 'Complete brand identity and UI/UX design system for a modern SaaS platform with design tokens.',
      technologies: ['Figma', 'Adobe XD', 'Illustrator', 'Prototyping'],
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 7,
      title: 'Mobile Banking App UI',
      category: 'UI/UX',
      description: 'User-centered design for a mobile banking app with seamless user experience and accessibility features.',
      technologies: ['Figma', 'Sketch', 'InVision', 'User Research'],
      image: 'https://images.pexels.com/photos/4968631/pexels-photo-4968631.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 8,
      title: 'E-Learning Platform',
      category: 'Web',
      description: 'Interactive e-learning platform with video streaming, live classes, and progress tracking.',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'WebRTC'],
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600',
      demoUrl: '#',
      githubUrl: '#',
      featured: false,
    },
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const projectVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  };

  return (
    <SectionWrapper id="projects">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-500 mx-auto rounded-full mb-8 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12">
            A showcase of my latest work, demonstrating expertise across various technologies and domains
          </p>

          {/* Filter Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {filters.map((filterOption) => (
              <motion.button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 ${
                  filter === filterOption
                    ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-[0_0_20px_rgba(220,38,38,0.5)]'
                    : 'bg-white/10 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:bg-white/20 dark:hover:bg-gray-700/50 border border-red-600/20'
                }`}
                whileHover={{ scale: 1.05, boxShadow: filter === filterOption ? "0 0 30px rgba(220,38,38,0.6)" : "" }}
                whileTap={{ scale: 0.95 }}
              >
                <Filter size={16} />
                <span>{filterOption}</span>
              </motion.button>
            ))}
          </motion.div>
        </motion.div>

        <AnimatePresence>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={projectVariants}
                layout
                className="group relative"
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
              >
                <motion.div
                  className="relative overflow-hidden rounded-3xl bg-white dark:bg-gray-800 shadow-xl h-full flex flex-col border border-red-600/10 hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-all duration-300"
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  {/* Project Image */}
                  <div className="relative h-56 overflow-hidden flex-shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    {/* Overlay */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredProject === project.id ? 1 : 0.7 }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    {/* Play Button */}
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ 
                        opacity: hoveredProject === project.id ? 1 : 0,
                        scale: hoveredProject === project.id ? 1 : 0.5
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.button
                        className="w-16 h-16 bg-red-600/30 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-red-500/50 shadow-[0_0_20px_rgba(220,38,38,0.5)]"
                        whileHover={{ scale: 1.1, boxShadow: "0 0 30px rgba(220,38,38,0.7)" }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Play className="w-6 h-6 text-white ml-1" fill="white" />
                      </motion.button>
                    </motion.div>

                    {/* Category Badge */}
                    <motion.div
                      className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-medium rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {project.category}
                    </motion.div>

                    {project.featured && (
                      <motion.div
                        className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-medium rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + 0.2 }}
                      >
                        Featured
                      </motion.div>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <motion.h3
                      className="text-xl font-bold mb-3 text-gray-900 dark:text-white line-clamp-1"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1 + 0.3 }}
                    >
                      {project.title}
                    </motion.h3>
                    
                    <motion.p
                      className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm line-clamp-3"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1 + 0.4 }}
                    >
                      {project.description}
                    </motion.p>

                    {/* Technologies */}
                    <motion.div
                      className="flex flex-wrap gap-2 mb-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 text-xs rounded-full border border-red-600/20 shadow-[0_0_5px_rgba(220,38,38,0.2)]"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={inView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: index * 0.1 + techIndex * 0.05 + 0.6 }}
                          whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(220,38,38,0.4)" }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </motion.div>

                    {/* Action Buttons */}
                    <motion.div
                      className="flex space-x-3 mt-auto"
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1 + 0.7 }}
                    >
                      <motion.a
                        href={project.demoUrl}
                        className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-full font-medium text-sm shadow-[0_0_15px_rgba(220,38,38,0.4)] flex-1"
                        whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(220,38,38,0.6)" }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <ExternalLink size={14} />
                        <span>Demo</span>
                      </motion.a>
                      
                      <motion.a
                        href={project.githubUrl}
                        className="flex items-center justify-center space-x-2 px-4 py-2 border-2 border-red-600/50 text-gray-700 dark:text-gray-300 rounded-full font-medium text-sm hover:border-red-500 hover:text-red-500 hover:shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all duration-300 flex-1"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </motion.a>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
};

export default Projects;