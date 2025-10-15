import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Palette, Server, Smartphone, Database, Globe } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code,
      color: 'from-red-500 to-red-600',
      skills: [
        { name: 'React/Next.js', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 92 },
        { name: 'Three.js/R3F', level: 85 },
      ],
    },
    {
      title: 'Backend Development',
      icon: Server,
      color: 'from-red-600 to-orange-600',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Python/Django', level: 82 },
        { name: 'GraphQL', level: 78 },
        { name: 'REST APIs', level: 92 },
      ],
    },
    {
      title: 'Database & Cloud',
      icon: Database,
      color: 'from-red-500 to-rose-600',
      skills: [
        { name: 'PostgreSQL', level: 87 },
        { name: 'MongoDB', level: 85 },
        { name: 'AWS/GCP', level: 80 },
        { name: 'Docker', level: 75 },
      ],
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      color: 'from-orange-500 to-red-600',
      skills: [
        { name: 'React Native', level: 83 },
        { name: 'Flutter', level: 76 },
        { name: 'iOS/Swift', level: 70 },
        { name: 'Android/Kotlin', level: 72 },
      ],
    },
    {
      title: 'Design & UX',
      icon: Palette,
      color: 'from-rose-500 to-red-600',
      skills: [
        { name: 'Figma', level: 88 },
        { name: 'Adobe Creative Suite', level: 82 },
        { name: 'UI/UX Design', level: 85 },
        { name: 'Prototyping', level: 90 },
      ],
    },
    {
      title: 'DevOps & Tools',
      icon: Globe,
      color: 'from-red-600 to-red-700',
      skills: [
        { name: 'Git/GitHub', level: 95 },
        { name: 'CI/CD', level: 80 },
        { name: 'Testing (Jest/Cypress)', level: 85 },
        { name: 'Webpack/Vite', level: 87 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <SectionWrapper id="skills">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-500 mx-auto rounded-full mb-8 shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="group relative"
            >
              <motion.div
                className="p-8 rounded-3xl bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm border border-red-600/20 shadow-xl h-full hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-all duration-300"
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  rotateX: 5,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${category.color} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)]`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                  {category.title}
                </h3>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          {skill.name}
                        </span>
                        <span className="text-sm text-red-600 dark:text-red-400 font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full shadow-[0_0_8px_rgba(220,38,38,0.6)]`}
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ 
                            duration: 1.5, 
                            delay: index * 0.2 + skillIndex * 0.1,
                            ease: "easeOut"
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-gradient-to-r from-red-400 to-red-600 rounded-full opacity-20 shadow-[0_0_10px_rgba(220,38,38,0.4)]"
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
                rotate: [0, 360],
              }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                left: `${10 + i * 15}%`,
                top: `${20 + i * 10}%`,
              }}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Skills;