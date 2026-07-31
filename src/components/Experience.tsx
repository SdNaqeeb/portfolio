"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Calendar, MapPin, ChevronDown, ExternalLink } from "lucide-react";

interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  technologies: string[];
  achievements: string[];
  gradient: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    role: "Full-Stack Developer",
    company: "Orcalex Technologies LLP",
    location: "India",
    period: "2022 - Present",
    type: "Full-time",
    description: [
      "Lead development of full-stack web applications using React.js, Node.js, and MongoDB",
      "Built cross-platform mobile applications with React Native for iOS and Android",
      "Collaborated with design team to implement responsive UI/UX designs",
      "Implemented RESTful APIs and integrated third-party services",
      "Mentored junior developers and conducted code reviews",
    ],
    technologies: ["React.js", "React Native", "Node.js", "MongoDB", "Express.js", "TypeScript"],
    achievements: [
      "Improved application performance by 40%",
      "Successfully delivered 10+ projects",
      "Reduced bug count by 60% through testing",
    ],
    gradient: "from-violet-500 to-purple-500",
  },
  {
    id: 2,
    role: "Frontend Developer Intern",
    company: "Tech Startup",
    location: "Remote",
    period: "2021 - 2022",
    type: "Internship",
    description: [
      "Developed user-facing features using React.js and modern JavaScript",
      "Worked on responsive web design ensuring cross-browser compatibility",
      "Participated in agile ceremonies and sprint planning",
      "Contributed to component library development",
    ],
    technologies: ["React.js", "JavaScript", "CSS3", "HTML5", "Git", "Storybook"],
    achievements: [
      "Built reusable component library",
      "Improved page load time by 25%",
      "Received full-time offer",
    ],
    gradient: "from-blue-500 to-cyan-500",
  },
];

export default function Experience() {
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 px-4 relative overflow-hidden bg-card-bg-solid/50">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4">
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            My professional journey in software development, building impactful
            solutions and growing as a developer.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20 transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className={`relative mb-12 ${
                index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%] md:ml-auto"
              }`}
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ delay: index * 0.2 + 0.3 }}
                className={`absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-gradient-to-r ${exp.gradient} transform -translate-x-1/2 shadow-lg z-10`}
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-accent animate-ping opacity-25" />
              </motion.div>

              {/* Content Card */}
              <motion.div
                className={`ml-8 md:ml-0 ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}
                whileHover={{ scale: 1.02 }}
              >
                <div className="glass-card rounded-2xl overflow-hidden">
                  {/* Card Header */}
                  <div
                    className={`p-6 bg-gradient-to-r ${exp.gradient} bg-opacity-10 cursor-pointer`}
                    onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className={`${index % 2 === 0 ? "md:text-right md:order-2" : ""} flex-1`}>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-medium">
                            {exp.type}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-text-muted">
                            <Calendar className="w-4 h-4" />
                            {exp.period}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                        <span className="flex items-center gap-1 text-sm text-text-muted mt-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                      </div>

                      <motion.div
                        animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                        className="p-2 glass-card rounded-full"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </div>

                  {/* Expandable Content */}
                  <AnimatePresence>
                    {expandedId === exp.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className={`p-6 space-y-6 ${index % 2 === 0 ? "md:text-left" : ""}`}>
                          {/* Responsibilities */}
                          <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                              <Briefcase className="w-4 h-4 text-primary" />
                              Key Responsibilities
                            </h4>
                            <ul className="space-y-2">
                              {exp.description.map((item, i) => (
                                <motion.li
                                  key={i}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-start gap-2 text-text-muted text-sm"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {/* Achievements */}
                          <div>
                            <h4 className="font-semibold mb-3">Key Achievements</h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.achievements.map((achievement, i) => (
                                <motion.span
                                  key={i}
                                  initial={{ opacity: 0, scale: 0.9 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="px-3 py-1.5 bg-success/10 text-success rounded-lg text-sm"
                                >
                                  {achievement}
                                </motion.span>
                              ))}
                            </div>
                          </div>

                          {/* Technologies */}
                          <div>
                            <h4 className="font-semibold mb-3">Technologies Used</h4>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech, i) => (
                                <motion.span
                                  key={tech}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: i * 0.05 }}
                                  className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm"
                                >
                                  {tech}
                                </motion.span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Download Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="/resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-flex items-center gap-2"
          >
            Download Full Resume
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
