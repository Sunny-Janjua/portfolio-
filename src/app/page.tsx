import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Products } from "@/components/Products";
import { TechStack } from "@/components/TechStack";
import Image from "next/image";

export default function Home() {
  return (
    <Container>
      <span className="text-4xl">👋</span>
      <Heading className="font-black">
        Hello there! I&apos;m Hussnain Mulazam
      </Heading>
      <Paragraph className="max-w-xl mt-4">
        I&apos;m Hussnain Mulazam, a dedicated Full-Stack Developer and Python
        Instructor with expertise in Python, FastAPI, Next.js, and AI-driven
        solutions. I specialize in building scalable web applications,
        automation tools, and AI projects like blog generators and medical
        chatbots. As a Python Instructor at Corvit Systems (Jan 2024–Mar 2025),
        I taught and mentored students in programming and web development,
        creating AI-based projects and learning resources. Certified by
        Stanford, Google, IBM, and Deloitte, I excel in cybersecurity, data
        analytics, and IT automation, with hands-on experience from job
        simulations and projects like e-commerce APIs and React Native UIs.
        Passionate about innovation, I am eager to solve complex tech
        challenges.
      </Paragraph>
      <Paragraph className="max-w-xl mt-4">
        I&apos;m served as a Python Instructor and Mentor at Corvit Systems in
        Faisalabad, Pakistan, from January 2024 to March 2025, where I taught
        Python, FastAPI, and web development to aspiring developers. My role
        involved mentoring students through hands-on AI-based projects,
        designing engaging lessons and assignments, and developing backend
        systems to support educational initiatives, fostering practical skills
        and preparing students for tech industry success.
      </Paragraph>
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        What I&apos;ve been working on
      </Heading>
      <Products />
      <TechStack />
    </Container>
  );
}
