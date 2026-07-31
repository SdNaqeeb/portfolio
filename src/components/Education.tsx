"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Award, BookOpen, Trophy, ExternalLink } from "lucide-react";

const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science and Engineering",
  institution: "University Name",
  location: "India",
  period: "2018 - 2022",
  grade: "First Class with Honors",
  description:
    "Comprehensive curriculum covering computer science fundamentals, software engineering, data structures, algorithms, and modern web technologies.",
  highlights: [
    "Graduated with First Class Honors",
    "Active member of the Coding Club",
    "Led multiple team projects",
    "Participated in hackathons",
  ],
};

const certifications = [
  {
    id: 1,
    name: "MERN Stack Development",
    issuer: "Udemy",
    year: "2023",
    credential: "#",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "React Native - The Practical Guide",
    issuer: "Udemy",
    year: "2023",
    credential: "#",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 3,
    name: "Advanced Node.js",
    issuer: "Coursera",
    year: "2022",
    credential: "#",
    gradient: "from-green-500 to-teal-500",
  },
  {
    id: 4,
    name: "MongoDB for Developers",
    issuer: "MongoDB University",
    year: "2022",
    credential: "#",
    gradient: "from-orange-500 to-red-500",
  },
];

const achievements = [
  { icon: Trophy, title: "Hackathon Winner", description: "1st place at Tech Fest 2021" },
  { icon: Award, title: "Dean's List", description: "Academic excellence recognition" },
  { icon: BookOpen, title: "Research Paper", description: "Published in CS journal" },
];

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4">
            Learning Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            My academic background and professional certifications that have
            shaped my career in software development.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-xl bg-primary/10">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">Education</h3>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              {/* Gradient Header */}
              <div className="h-32 bg-gradient-to-r from-primary to-accent relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }}
                />
                <div className="absolute bottom-4 left-6">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                    {education.period}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h4 className="text-xl font-bold mb-1">{education.degree}</h4>
                <p className="gradient-text font-medium mb-2">{education.field}</p>
                <p className="text-text-muted text-sm mb-4">
                  {education.institution}, {education.location}
                </p>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-warning" />
                  <span className="text-sm font-medium">{education.grade}</span>
                </div>
                <p className="text-text-muted text-sm mb-6">{education.description}</p>

                {/* Highlights */}
                <div className="space-y-2">
                  {education.highlights.map((highlight, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center gap-2 text-sm text-text-muted"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {highlight}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Achievements */}
            <div className="mt-8">
              <h4 className="font-semibold mb-4">Key Achievements</h4>
              <div className="grid gap-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="glass-card rounded-xl p-4 flex items-center gap-4"
                  >
                    <div className="p-2 rounded-lg bg-warning/10">
                      <achievement.icon className="w-5 h-5 text-warning" />
                    </div>
                    <div>
                      <h5 className="font-medium">{achievement.title}</h5>
                      <p className="text-sm text-text-muted">{achievement.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 rounded-xl bg-accent/10">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-bold">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="glass-card rounded-xl overflow-hidden group"
                >
                  <div className="flex items-stretch">
                    {/* Gradient Sidebar */}
                    <div className={`w-2 bg-gradient-to-b ${cert.gradient}`} />

                    {/* Content */}
                    <div className="flex-1 p-5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${cert.gradient}`}>
                          <Award className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold group-hover:gradient-text transition-all">
                            {cert.name}
                          </h4>
                          <p className="text-sm text-text-muted">
                            {cert.issuer} • {cert.year}
                          </p>
                        </div>
                      </div>

                      {/* View Credential */}
                      <motion.a
                        href={cert.credential}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-lg glass-card opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ExternalLink className="w-4 h-4 text-primary" />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Learning Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-8 glass-card rounded-2xl p-6"
            >
              <h4 className="font-semibold mb-4 text-center">Continuous Learning</h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold gradient-text">500+</p>
                  <p className="text-xs text-text-muted">Hours Learned</p>
                </div>
                <div>
                  <p className="text-2xl font-bold gradient-text">15+</p>
                  <p className="text-xs text-text-muted">Courses</p>
                </div>
                <div>
                  <p className="text-2xl font-bold gradient-text">4</p>
                  <p className="text-xs text-text-muted">Certifications</p>
                </div>
              </div>
            </motion.div>

            {/* Currently Learning */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="mt-4 glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-primary" />
                <h4 className="font-semibold">Currently Learning</h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {["AWS Solutions Architect", "System Design", "Web3", "AI/ML Basics"].map(
                  (topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm"
                    >
                      {topic}
                    </span>
                  )
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
