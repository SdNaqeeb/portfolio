"use client";

import { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { TiltCard } from "./ui/MagneticWrapper";

interface Skill {
  name: string;
  level: number;
  category: string;
  icon: string;
}

const skills: Skill[] = [
  { name: "React.js", level: 95, category: "Frontend", icon: "⚛️" },
  { name: "Next.js", level: 90, category: "Frontend", icon: "▲" },
  { name: "TypeScript", level: 88, category: "Frontend", icon: "📘" },
  { name: "JavaScript", level: 95, category: "Frontend", icon: "🟨" },
  { name: "Tailwind CSS", level: 92, category: "Frontend", icon: "🎨" },
  { name: "HTML/CSS", level: 95, category: "Frontend", icon: "🌐" },
  { name: "Node.js", level: 90, category: "Backend", icon: "💚" },
  { name: "Express.js", level: 88, category: "Backend", icon: "🚀" },
  { name: "MongoDB", level: 85, category: "Backend", icon: "🍃" },
  { name: "REST APIs", level: 92, category: "Backend", icon: "🔗" },
  { name: "GraphQL", level: 75, category: "Backend", icon: "◈" },
  { name: "PostgreSQL", level: 78, category: "Backend", icon: "🐘" },
  { name: "React Native", level: 88, category: "Mobile", icon: "📱" },
  { name: "Expo", level: 85, category: "Mobile", icon: "📲" },
  { name: "Redux", level: 85, category: "Mobile", icon: "🔄" },
  { name: "Git/GitHub", level: 90, category: "Tools", icon: "🔀" },
  { name: "Docker", level: 72, category: "Tools", icon: "🐳" },
  { name: "AWS", level: 68, category: "Tools", icon: "☁️" },
  { name: "CI/CD", level: 75, category: "Tools", icon: "🔄" },
  { name: "Figma", level: 70, category: "Tools", icon: "🎨" },
];

const categories = ["All", "Frontend", "Backend", "Mobile", "Tools"];

const radarData = [
  { skill: "Frontend", value: 92, fullMark: 100 },
  { skill: "Backend", value: 85, fullMark: 100 },
  { skill: "Mobile", value: 86, fullMark: 100 },
  { skill: "DevOps", value: 72, fullMark: 100 },
  { skill: "Design", value: 75, fullMark: 100 },
  { skill: "Problem Solving", value: 90, fullMark: 100 },
];

const experienceData = [
  { year: "2020", skill: 40 },
  { year: "2021", skill: 55 },
  { year: "2022", skill: 70 },
  { year: "2023", skill: 85 },
  { year: "2024", skill: 92 },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-4 relative overflow-hidden bg-card-bg-solid/50">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4">
            My Skills
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            A comprehensive set of skills acquired through hands-on experience and
            continuous learning in modern web and mobile development.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "btn-primary"
                  : "glass-card hover:bg-primary/10"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Skills Grid */}
          <div className="lg:col-span-2">
            <motion.div
              layout
              className="grid sm:grid-cols-2 gap-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.05 }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="glass-card rounded-2xl p-5 relative overflow-hidden group cursor-default"
                  >
                    {/* Progress Background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: inView ? skill.level / 100 : 0 }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.05 }}
                      style={{ transformOrigin: "left" }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{skill.icon}</span>
                          <span className="font-semibold">{skill.name}</span>
                        </div>
                        <motion.span
                          className="text-primary font-bold"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 + index * 0.05 }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>

                      {/* Skill Bar */}
                      <div className="h-2 bg-border rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: inView ? `${skill.level}%` : 0 }}
                          transition={{
                            duration: 1,
                            delay: 0.5 + index * 0.05,
                            ease: "easeOut",
                          }}
                        />
                      </div>

                      {/* Category Badge */}
                      <span className="inline-block mt-3 px-2 py-1 text-xs rounded-md bg-primary/10 text-primary">
                        {skill.category}
                      </span>
                    </div>

                    {/* Hover Glow */}
                    {hoveredSkill === skill.name && (
                      <motion.div
                        layoutId="skillGlow"
                        className="absolute inset-0 border-2 border-primary rounded-2xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Charts Column */}
          <div className="space-y-6">
            {/* Radar Chart */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-semibold mb-4 text-center">Skill Overview</h3>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis
                    dataKey="skill"
                    tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                  />
                  <Radar
                    name="Skills"
                    dataKey="value"
                    stroke="var(--primary)"
                    fill="var(--primary)"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Growth Chart */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-semibold mb-4 text-center">Skill Growth</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={experienceData}>
                  <defs>
                    <linearGradient id="skillGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="year"
                    tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                    axisLine={{ stroke: "var(--border)" }}
                  />
                  <YAxis
                    tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                    axisLine={{ stroke: "var(--border)" }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card-bg-solid)",
                      border: "1px solid var(--border)",
                      borderRadius: "0.5rem",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="skill"
                    stroke="var(--primary)"
                    strokeWidth={2}
                    fill="url(#skillGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Tech Stack Icons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-semibold mb-4 text-center">Core Technologies</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {["React", "Node.js", "TypeScript", "MongoDB", "Next.js", "Tailwind"].map(
                  (tech, index) => (
                    <motion.div
                      key={tech}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="px-4 py-2 glass-card rounded-xl text-sm font-medium cursor-default"
                    >
                      {tech}
                    </motion.div>
                  )
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
