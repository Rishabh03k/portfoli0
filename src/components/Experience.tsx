import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronDown, MapPin, Calendar, Briefcase } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const Experience = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const [expandedItem, setExpandedItem] = useState<number | null>(0);

  const experiences = [
    {
      id: 1,
      title: ' INTERNSHIP - Software Engineer',
      company: 'BLUESTOCK',
      location: 'Remote',
      period: '2025 - Present',
      type: 'Full-time',
      description: 'Leading development of enterprise-scale web applications serving 100K+ users. Architecting cloud-native solutions with microservices architecture.',
      achievements: [
        'Reduced application load time by 60% through optimization',
        'Led a team of 5 developers on multiple high-impact projects',
        'Implemented CI/CD pipeline reducing deployment time by 80%',
        'Mentored junior developers and conducted technical interviews'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'Docker', 'PostgreSQL', 'TypeScript'],
      color: 'from-red-500 to-red-600'
    },
    
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'UpTrend Social Media Agency',
      location: 'Vijayawada, India',
      period: '2023 - 2024',
      type: 'Full-time',
      description: 'Created responsive web applications for various clients including e-commerce platforms and corporate websites.',
      achievements: [
        'Delivered 15+ client projects with 100% satisfaction rate',
        'Implemented pixel-perfect designs with attention to detail',
        'Improved website performance scores by average of 40%',
        'Collaborated with designers and backend developers'
      ],
      technologies: ['React', 'Vue.js', 'SASS', 'JavaScript', 'WordPress', 'PHP'],
      color: 'from-red-500 to-orange-600'
    },
    {
      id: 4,
      title: 'Junior Web Developer INTERN',
      company: 'BSNL',
      location: 'Bhagalpur, India',
      period: '2022 - 2023',
      type: 'Full-time',
      description: 'Started my professional journey building custom WordPress themes and learning modern web development practices.',
      achievements: [
        'Developed 20+ custom WordPress themes',
        'Learned modern JavaScript frameworks and tools',
        'Contributed to open source projects',
        'Completed advanced web development certifications'
      ],
      technologies: ['HTML/CSS', 'JavaScript', 'WordPress', 'PHP', 'MySQL', 'jQuery'],
      color: 'from-orange-500 to-red-600'
    }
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: [0.0, 0.0, 0.2, 1.0] as [number, number, number, number],
      },
    },
  };

  return (
    <SectionWrapper id="experience">
      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
            Professional Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-500 mx-auto rounded-full mb-8 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A timeline of my career progression and key achievements
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-500 to-red-600 shadow-[0_0_10px_rgba(220,38,38,0.3)]"></div>

          {experiences.map((experience, index) => (
            <motion.div
              key={experience.id}
              variants={itemVariants}
              className="relative flex items-start mb-12 group"
            >
              {/* Timeline Node */}
              <motion.div
                className={`absolute left-6 w-4 h-4 rounded-full bg-gradient-to-r ${experience.color} border-4 border-white dark:border-gray-900 z-10 shadow-[0_0_15px_rgba(220,38,38,0.6)]`}
                whileHover={{ scale: 1.3, boxShadow: "0 0 25px rgba(220,38,38,0.8)" }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              />

              {/* Content Card */}
              <motion.div
                className="ml-20 w-full bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-red-600/10 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)] transition-all duration-300"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                  <div>
                    <motion.h3
                      className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.1 }}
                    >
                      {experience.title}
                    </motion.h3>
                    
                    <motion.div
                      className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-gray-600 dark:text-gray-300"
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.1 + 0.1 }}
                    >
                      <div className="flex items-center space-x-1">
                        <Briefcase size={16} className="text-red-600" />
                        <span className="font-semibold">{experience.company}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin size={16} className="text-red-600" />
                        <span>{experience.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar size={16} className="text-red-600" />
                        <span>{experience.period}</span>
                      </div>
                    </motion.div>
                  </div>

                  <motion.span
                    className={`inline-block px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${experience.color} text-white mt-4 lg:mt-0 shadow-[0_0_15px_rgba(220,38,38,0.4)]`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(220,38,38,0.6)" }}
                  >
                    {experience.type}
                  </motion.span>
                </div>

                <motion.p
                  className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  {experience.description}
                </motion.p>

                {/* Expand Button */}
                <motion.button
                  onClick={() => setExpandedItem(expandedItem === experience.id ? null : experience.id)}
                  className="flex items-center space-x-2 text-red-600 hover:text-red-700 transition-colors duration-200 mb-4"
                  whileHover={{ x: 5 }}
                >
                  <span className="font-medium">
                    {expandedItem === experience.id ? 'Show Less' : 'Show More Details'}
                  </span>
                  <motion.div
                    animate={{ rotate: expandedItem === experience.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </motion.button>

                {/* Expandable Content */}
                <AnimatePresence>
                  {expandedItem === experience.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Key Achievements */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {experience.achievements.map((achievement, achievementIndex) => (
                            <motion.li
                              key={achievement}
                              className="flex items-start space-x-2 text-gray-600 dark:text-gray-300"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: achievementIndex * 0.1 }}
                            >
                              <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0 shadow-[0_0_5px_rgba(220,38,38,0.5)]" />
                              <span>{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                          Technologies Used
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech, techIndex) => (
                            <motion.span
                              key={tech}
                              className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 text-sm rounded-full border border-red-600/20 shadow-[0_0_5px_rgba(220,38,38,0.2)]"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: techIndex * 0.05 }}
                              whileHover={{ scale: 1.05, boxShadow: "0 0 10px rgba(220,38,38,0.4)" }}
                            >
                              {tech}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;