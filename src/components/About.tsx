"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Code2, Server, Smartphone, Rocket, Users, Award } from "lucide-react";
import { CountUpOnScroll } from "./ui/AnimatedCounter";
import { TiltCard } from "./ui/MagneticWrapper";
import { GlowingBorder } from "./ui/AnimatedBorder";
import { TextReveal, SlideUpReveal } from "./ui/TextAnimations";

const stats = [
  { value: 2, suffix: "+", label: "Years Experience", icon: Rocket },
  { value: 15, suffix: "+", label: "Projects Completed", icon: Code2 },
  { value: 10, suffix: "+", label: "Technologies", icon: Server },
  { value: 5, suffix: "+", label: "Happy Clients", icon: Users },
];

const services = [
  {
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building responsive, interactive UIs with React.js, Next.js, and modern CSS frameworks. Creating pixel-perfect designs that delight users.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Creating robust APIs and server-side logic with Node.js, Express.js, and MongoDB. Building scalable architectures for complex applications.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Developing cross-platform mobile apps with React Native for iOS and Android. Native performance with shared codebase.",
    gradient: "from-orange-500 to-red-500",
  },
];

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            className="inline-block px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4"
          >
            About Me
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Passionate About <span className="gradient-text">Building</span> Digital Solutions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left Column - About Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-text-muted leading-relaxed">
                I&apos;m <span className="text-foreground font-semibold">Syed Naqeeb</span>,
                a dedicated Full-Stack Developer with a B.Tech in Computer Science and
                Engineering. My journey in software development has been driven by a
                passion for creating impactful digital solutions that solve real-world
                problems.
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                Currently working at{" "}
                <span className="gradient-text font-semibold">Orcalex Technologies LLP</span>,
                I specialize in building modern web and mobile applications using
                cutting-edge technologies. My expertise spans across the entire
                development lifecycle, from conceptualization to deployment.
              </p>
              <p className="text-lg text-text-muted leading-relaxed">
                I believe in writing clean, maintainable code and staying updated with
                the latest industry trends. My goal is to create applications that not
                only work flawlessly but also provide exceptional user experiences.
              </p>
            </motion.div>

            {/* Stats Grid with Animated Counters */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-4 mt-10"
            >
              {stats.map((stat, index) => (
                <TiltCard key={stat.label} tiltAmount={10} className="h-full">
                  <motion.div
                    variants={itemVariants}
                    className="glass-card rounded-2xl p-6 text-center group cursor-default h-full relative overflow-hidden"
                  >
                    {/* Animated gradient border on hover */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: "linear-gradient(135deg, var(--primary), var(--accent))",
                        padding: "2px",
                      }}
                    />
                    <div className="absolute inset-[2px] rounded-2xl bg-card-bg-solid" />

                    <div className="relative z-10">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={inView ? { scale: 1, rotate: 0 } : {}}
                        transition={{ delay: 0.5 + index * 0.1, type: "spring", stiffness: 200 }}
                        className="inline-flex p-3 rounded-xl bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors"
                      >
                        <stat.icon className="w-6 h-6 text-primary" />
                      </motion.div>
                      <h3 className="text-3xl font-bold gradient-text mb-1">
                        <CountUpOnScroll end={stat.value} suffix={stat.suffix} duration={2} />
                      </h3>
                      <p className="text-sm text-text-muted">{stat.label}</p>
                    </div>
                  </motion.div>
                </TiltCard>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Services */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.h3
              variants={itemVariants}
              className="text-2xl font-bold mb-8"
            >
              What I Do
            </motion.h3>

            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ scale: 1.02, x: 10 }}
                className="glass-card rounded-2xl p-6 relative overflow-hidden group"
              >
                {/* Gradient Border Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                <div className="relative z-10 flex gap-5">
                  <div
                    className={`flex-shrink-0 p-4 rounded-xl bg-gradient-to-r ${service.gradient} bg-opacity-10`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2 group-hover:gradient-text transition-all">
                      {service.title}
                    </h4>
                    <p className="text-text-muted leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Hover Arrow */}
                <motion.div
                  className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={{ x: -10 }}
                  whileHover={{ x: 0 }}
                >
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.div>
              </motion.div>
            ))}

            {/* CTA Card */}
            <motion.div
              variants={itemVariants}
              className="glass-card rounded-2xl p-8 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 animated-gradient opacity-10" />
              <div className="relative z-10">
                <Award className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Ready to Work Together?</h4>
                <p className="text-text-muted mb-6">
                  Let&apos;s build something amazing together.
                </p>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary inline-flex"
                >
                  Start a Project
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
