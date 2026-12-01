"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { User, Code2, GraduationCap, MapPin, Coffee, type LucideIcon } from "lucide-react";
import Container from "./Container";
import Title from "./Title";

interface AboutItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const aboutData: AboutItem[] = [
  {
    icon: User,
    title: "Who am I?",
    description:
      "I'm Easin Arafat, a Full-Stack Web Developer driven by curiosity and a focus on building clean, responsive, and scalable digital applications with intuitive user experiences.",
  },
  {
    icon: Code2,
    title: "What I do?",
    description:
      "I build end-to-end web applications using React.js, Next.js, TypeScript, Tailwind CSS, Node.js, NestJS, Express.js, MongoDB, and PostgreSQL—including REST APIs, authentication, and role-based systems.",
  },
  {
    icon: GraduationCap,
    title: "My Experience",
    description:
      "Head of Website & App Development at JONAKK and a completed NeuroSoftic software engineering intern — from agency platforms and admin dashboards to multi-business ERP, ticket booking, and restaurant systems covering inventory, orders, payments, and role workflows.",
  },
  {
    icon: MapPin,
    title: "Location",
    description:
      "Based in Bangladesh and globally connected. Available for full-time, remote, and freelance Full-Stack Web Developer opportunities with product-focused teams worldwide.",
  },
  {
    icon: Coffee,
    title: "Beyond Coding",
    description:
      "Outside of coding, I enjoy exploring new web architectures, refining UI craft, listening to music while building side projects, and traveling to stay creative and sharp.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const imageVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const AboutSection = () => {
  return (
    <section
      aria-label="About me"
      className="py-10 md:py-20"
      style={{ color: "var(--color-text)" }}
    >
      <Container>
        <Title>About Me</Title>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-8 items-start">
          <motion.div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col items-center"
          >
            <div
              className="relative group w-full max-w-sm rounded-2xl overflow-hidden border shadow-lg
                          transition-shadow duration-300 hover:shadow-[var(--color-glow)]"
              style={{ borderColor: "var(--color-border)" }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 rounded-2xl ring-2 ring-inset
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ color: "var(--color-primary)" }}
              />
              <span
                aria-hidden="true"
                className="absolute top-3 left-3 z-20 w-8 h-8 border-t-2 border-l-2 rounded-tl-lg
                           opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                style={{ borderColor: "var(--color-primary)" }}
              />
              <span
                aria-hidden="true"
                className="absolute bottom-3 right-3 z-20 w-8 h-8 border-b-2 border-r-2 rounded-br-lg
                           opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                style={{ borderColor: "var(--color-primary)" }}
              />

              <div className="relative aspect-[2/3] w-full">
                <Image
                  src="/about.jpeg"
                  alt="Portrait of Easin Arafat"
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  priority
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-1/3 z-10 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, var(--color-bg) 5%, transparent 90%)",
                }}
              />
            </div>

            <div className="mt-5 text-center">
              <p
                className="text-base md:text-lg font-semibold"
                style={{ color: "var(--color-text)" }}
              >
                Full-Stack Web Developer
              </p>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--color-text-sec)" }}
              >
                React · Next.js · NestJS · PostgreSQL · MongoDB
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6"
          >
            {aboutData.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                  background: "var(--color-surface)",
                  borderColor: "var(--color-border)",
                }}
                className="relative overflow-hidden flex flex-col gap-3 p-5 md:p-6 border rounded-xl shadow-md group
                           transition-[border-color,box-shadow] duration-300
                           hover:border-[var(--color-primary)] hover:shadow-[var(--color-glow)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] scale-x-0 origin-left
                             transition-transform duration-300 group-hover:scale-x-100"
                  style={{ background: "var(--color-primary)" }}
                />

                <div
                  aria-hidden="true"
                  className="flex-shrink-0 w-fit p-3 rounded-lg
                             transition-all duration-300
                             group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-bg)]
                             group-hover:scale-110 group-hover:-rotate-3"
                  style={{
                    background: "var(--color-bg)",
                    color: "var(--color-primary)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div>
                  <h3 className="text-lg md:text-xl font-bold mb-2 transition-colors duration-300 group-hover:text-[var(--color-primary)]">
                    {title}
                  </h3>
                  <p
                    style={{ color: "var(--color-text-sec)" }}
                    className="text-sm md:text-[15px] leading-relaxed"
                  >
                    {description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
