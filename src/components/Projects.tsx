"use client";

import { useState, useRef, MouseEvent } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Github, ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { TiltCard, MagneticWrapper } from "./ui/MagneticWrapper";

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  gradient: string;
  liveUrl?: string;
  githubUrl?: string;
  features: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-featured e-commerce with product catalog, cart, and payments.",
    longDescription:
      "A comprehensive e-commerce solution built with the MERN stack, featuring real-time inventory management, secure payment processing with Stripe, user authentication, order tracking, and an admin dashboard for managing products and orders.",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "Stripe", "Redux"],
    category: "Full Stack",
    gradient: "from-blue-500 via-purple-500 to-pink-500",
    liveUrl: "#",
    githubUrl: "#",
    features: ["User Authentication", "Payment Integration", "Order Management", "Admin Dashboard"],
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task management with real-time updates.",
    longDescription:
      "A productivity application featuring drag-and-drop task organization, real-time collaboration with Socket.io, team workspaces, progress tracking, and automated notifications. Perfect for agile teams.",
    technologies: ["Next.js", "TypeScript", "MongoDB", "Socket.io", "Tailwind CSS"],
    category: "Full Stack",
    gradient: "from-green-500 via-teal-500 to-cyan-500",
    liveUrl: "#",
    githubUrl: "#",
    features: ["Real-time Sync", "Drag & Drop", "Team Collaboration", "Progress Analytics"],
  },
  {
    id: 3,
    title: "Social Media Mobile App",
    description: "Cross-platform social app for iOS and Android.",
    longDescription:
      "A feature-rich social media application with posts, stories, real-time messaging, push notifications, and content moderation. Built with React Native for seamless cross-platform performance.",
    technologies: ["React Native", "Expo", "Firebase", "Redux", "Node.js"],
    category: "Mobile",
    gradient: "from-orange-500 via-red-500 to-pink-500",
    liveUrl: "#",
    githubUrl: "#",
    features: ["Real-time Chat", "Push Notifications", "Story Feature", "Content Feed"],
  },
  {
    id: 4,
    title: "Healthcare Dashboard",
    description: "Analytics dashboard for healthcare providers.",
    longDescription:
      "A comprehensive healthcare management system with patient records, appointment scheduling, data visualization, reporting tools, and HIPAA-compliant security measures.",
    technologies: ["React.js", "Chart.js", "Node.js", "PostgreSQL", "Docker"],
    category: "Dashboard",
    gradient: "from-indigo-500 via-blue-500 to-cyan-500",
    liveUrl: "#",
    githubUrl: "#",
    features: ["Patient Management", "Appointment Scheduling", "Data Analytics", "Reports"],
  },
  {
    id: 5,
    title: "Real Estate Platform",
    description: "Property listing with maps and virtual tours.",
    longDescription:
      "A modern real estate platform featuring advanced search filters, interactive maps, virtual property tours, agent connection, and mortgage calculators.",
    technologies: ["Next.js", "MongoDB", "Google Maps API", "Cloudinary", "Tailwind CSS"],
    category: "Full Stack",
    gradient: "from-yellow-500 via-orange-500 to-red-500",
    liveUrl: "#",
    githubUrl: "#",
    features: ["Advanced Search", "Map Integration", "Virtual Tours", "Mortgage Calculator"],
  },
];

const categories = ["All", "Full Stack", "Mobile", "Dashboard"];

// Spotlight Card Component with mouse tracking
function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Spotlight effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(var(--primary-rgb, 99, 102, 241), 0.1), transparent 40%)`,
        }}
      />
      {/* Border glow on hover */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300"
        style={{
          opacity: opacity * 0.5,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, var(--primary), transparent 40%)`,
          mask: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />
      {children}
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const carouselRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 400;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -left-40 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4">
            My Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            A showcase of my recent work demonstrating expertise in full-stack
            development and mobile app development.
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
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? "btn-primary"
                  : "glass-card hover:bg-primary/10"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scrollCarousel("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-3 glass-card rounded-full shadow-lg hidden md:flex"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => scrollCarousel("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-3 glass-card rounded-full shadow-lg hidden md:flex"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>

          {/* Carousel Container */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 px-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -50 }}
                  transition={{
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100,
                    damping: 15
                  }}
                  className="flex-shrink-0 w-[350px] sm:w-[400px] snap-start"
                >
                  <SpotlightCard className="rounded-2xl h-full">
                    <TiltCard tiltAmount={8} className="h-full">
                      <div className="glass-card rounded-2xl overflow-hidden h-full group">
                    {/* Project Image/Gradient */}
                    <div
                      className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
                    >
                      {/* Overlay Pattern */}
                      <div
                        className="absolute inset-0 opacity-10"
                        style={{
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                        }}
                      />

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                          {project.category}
                        </span>
                      </div>

                      {/* Expand Button */}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelectedProject(project)}
                        className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </motion.button>

                      {/* Project Initial */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-6xl font-bold text-white/30">
                          {project.title.charAt(0)}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">
                        {project.title}
                      </h3>
                      <p className="text-text-muted text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="px-2 py-1 text-xs bg-border text-text-muted rounded-md">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Links */}
                      <div className="flex gap-4">
                        {project.liveUrl && (
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-2 text-primary text-sm font-medium"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </motion.a>
                        )}
                        {project.githubUrl && (
                          <motion.a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-2 text-text-muted text-sm font-medium hover:text-foreground"
                          >
                            <Github className="w-4 h-4" />
                            Code
                          </motion.a>
                        )}
                      </div>
                    </div>
                      </div>
                    </TiltCard>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/syednaqeeb"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary inline-flex items-center gap-2"
          >
            View All Projects on GitHub
            <Github className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div
                className={`h-48 bg-gradient-to-br ${selectedProject.gradient} relative`}
              >
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white"
                >
                  <X className="w-5 h-5" />
                </motion.button>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-bold text-white/30">
                    {selectedProject.title.charAt(0)}
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2">{selectedProject.title}</h3>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm mb-4">
                  {selectedProject.category}
                </span>
                <p className="text-text-muted mb-6">{selectedProject.longDescription}</p>

                {/* Features */}
                <h4 className="font-semibold mb-3">Key Features</h4>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {selectedProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-text-muted"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <h4 className="font-semibold mb-3">Technologies Used</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  {selectedProject.liveUrl && (
                    <motion.a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-primary flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Live
                    </motion.a>
                  )}
                  {selectedProject.githubUrl && (
                    <motion.a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
