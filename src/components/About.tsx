"use client";
import { Paragraph } from "@/components/Paragraph";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaPython, FaReact, FaCloud, FaLock } from "react-icons/fa"; // Icons for skills
import { useState } from "react";

export default function About() {
  const images = [
    "/images/sunny.jpeg",
    "/images/devops.jpg",
    "/images/image.png",
    "/images/img.png",
  ];

  const skills = [
    { name: "Python", icon: <FaPython className="text-4xl text-blue-500" /> },
    { name: "React/Next.js", icon: <FaReact className="text-4xl text-cyan-500" /> },
    { name: "Cloud & Automation", icon: <FaCloud className="text-4xl text-gray-500" /> },
    { name: "Cybersecurity", icon: <FaLock className="text-4xl text-red-500" /> },
  ];

  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <>
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Full-Stack Developer | Python Instructor | AI & Cybersecurity Enthusiast
        </p>
      </motion.div>
            {/* Skills Section */}
      <div className="max-w-4xl mx-auto mt-12">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white text-center">
          My Skills
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {skill.icon}
              <p className="mt-2 text-gray-700 dark:text-gray-200 font-medium">
                {skill.name}
              </p>
              {hoveredSkill === skill.name && (
                <motion.p
                  className="mt-1 text-sm text-gray-500 dark:text-gray-400 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {skill.name === "Python" && "Expert in scripting, automation, and AI applications."}
                  {skill.name === "React/Next.js" && "Building responsive, scalable web and mobile UIs."}
                  {skill.name === "Cloud & Automation" && "Proficient in Docker, Kubernetes, and CI/CD pipelines."}
                  {skill.name === "Cybersecurity" && "Skilled in log analysis and secure system design."}
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* About Me Section */}
      <div className="max-w-4xl mx-auto mt-10">
        <Paragraph className="mt-6 text-gray-700 dark:text-gray-200">
          I’m Hussnain Mulazam, a passionate Full-Stack Developer and Python Instructor based in Faisalabad, Pakistan. With expertise in Python, FastAPI, Next.js, and PostgreSQL, I build scalable web applications, AI-driven solutions, and automation tools. My projects, like an AI-powered blog generator and a medical chatbot for breast cancer support, showcase my ability to solve real-world problems with technology.
        </Paragraph>
        <Paragraph className="mt-4">
          From January 2024 to March 2025, I served as a Python Instructor at Corvit Systems, Faisalabad, where I taught Python, FastAPI, and web development to aspiring developers. I designed hands-on AI projects and learning resources, empowering students to excel in the tech industry. My teaching approach emphasizes practical skills, from basic syntax to advanced automation and object-oriented programming.
        </Paragraph>
        <Paragraph className="mt-4">
          My certifications from Stanford University (Code in Place), Google (IT Automation with Python), IBM (AI Foundations, Cloud Essentials), and Deloitte (Cyber, Technology, Data Analytics) reflect my commitment to continuous learning. I’ve honed skills in Git, cloud computing, responsible AI, and cybersecurity through job simulations, including log analysis and Tableau dashboard creation.
        </Paragraph>
        <Paragraph className="mt-4">
          My project portfolio includes an e-commerce API backend with JWT authentication, an Instagram-style UI in React Native, and automation scripts using Playwright. I’ve also built beginner-friendly Python projects like a number guessing game, hangman, and a weather CLI tool to master core programming concepts. Explore my work to see how I blend creativity and technical expertise to tackle complex challenges.
        </Paragraph>
        <Paragraph className="mt-4">
          I’m excited to connect, collaborate, and drive innovation in software development, AI, and IT automation. Let’s build something extraordinary together!
        </Paragraph>
      </div>
    </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 my-10 max-w-6xl mx-auto">
        {images.map((image, index) => (
          <motion.div
            key={image}
            initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? 5 : -5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="relative group"
          >
            <Image
              src={image}
              width={200}
              height={400}
              alt={`Project ${index + 1}`}
              className="rounded-lg object-cover shadow-lg w-full h-40 md:h-60 group-hover:scale-105 transition-transform duration-300"
            />
          </motion.div>
        ))}
      </div>
      </>
  );
}