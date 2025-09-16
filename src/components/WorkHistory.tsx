"use client";
import { timeline } from "@/constants/timeline";
import React from "react";
import { Paragraph } from "./Paragraph";
import { Heading } from "./Heading";
import {
  IconCheck,
  IconCheckbox,
  IconCircleCheckFilled,
} from "@tabler/icons-react";

export const WorkHistory = () => {
  const certifications = [
    {
      title: "Cyber Job Simulation",
      institution: "Forage (Deloitte)",
      date: "September 2025",
      description: "Completed practical tasks in cyber security. Issued by Forage. Enrolment Verification Code: YBrdzeWqWTvyYh3ki, User Verification Code: mk75uuFERvxPv3vKc.",
    },
    {
      title: "Introduction to Cloud",
      institution: "IBM SkillsBuild",
      date: "September 2025",
      description: "Successfully completed and received a passing grade in Introduction to Cloud (CC0101EN, provided by IBM). Verify at: https://courses.yl-ptech.skillsnetwork.site/certificates/5da063bcfb974f21b632818fb0dc618d",
    },
    {
      title: "Cloud Essentials",
      institution: "IBM",
      date: "September 2025",
      description: "Issued on Sep 14, 2025. Verify: https://www.credly.com/badges/cad7c83a-f7b9-4b03-acb9-02d7022ea742",
    },
    {
      title: "AI Foundations",
      institution: "IBM-SkillsBuild",
      date: "September 2025",
      description: "Issued on Sep 13, 2025. Verify: https://www.credly.com/badges/5a8ef534-c902-4730-86bc-484069ecdbc5",
    },
    {
      title: "Automating Real-World Tasks with Python",
      institution: "Google via Coursera",
      date: "September 2025",
      description: "Successfully completed an online non-credit course authorized by Google and offered through Coursera. Verify at: https://coursera.org/verify/QTVGB4F7SXD5",
    },
    {
      title: "Accelerate Your Job Search with AI",
      institution: "Google via Coursera",
      date: "September 2025",
      description: "Successfully completed an online non-credit course authorized by Google and offered through Coursera. Verify at: https://coursera.org/verify/ESMPKSYBPQD4",
    },
    {
      title: "Technology Job Simulation",
      institution: "Forage (Deloitte)",
      date: "August 2025",
      description: "Completed practical tasks in coding and development. Issued by Forage. Enrolment Verification Code: rQYh7WjHMJHTRkBdN, User Verification Code: mk75uuFERvxPv3vKc.",
    },
    {
      title: "Data Analytics Job Simulation",
      institution: "Forage (Deloitte)",
      date: "August 2025",
      description: "Completed practical tasks in data analysis and forensic technology. Issued by Forage. Enrolment Verification Code: KCeuDsZpT5273NG7F, User Verification Code: mk75uuFERvxPv3vKc.",
    },
    {
      title: "Troubleshooting and Debugging Techniques",
      institution: "Google via Coursera",
      date: "August 2025",
      description: "Successfully completed an online non-credit course authorized by Google and offered through Coursera. Verify at: https://coursera.org/verify/AZDVZAZNTQ7F",
    },
    {
      title: "Introduction to Git and GitHub",
      institution: "Google via Coursera",
      date: "August 2025",
      description: "Successfully completed an online non-credit course authorized by Google and offered through Coursera. Verify at: https://coursera.org/verify/811T316RPXKN",
    },
    {
      title: "Using Python to Interact with the Operating System",
      institution: "Google via Coursera",
      date: "August 2025",
      description: "Successfully completed an online non-credit course authorized by Google and offered through Coursera. Verify at: https://coursera.org/verify/Q6GRXEALG8NP",
    },
    {
      title: "Crash Course on Python",
      institution: "Google via Coursera",
      date: "August 2025",
      description: "Successfully completed an online non-credit course authorized by Google and offered through Coursera. Verify at: https://coursera.org/verify/4NWN5TJROBOM",
    },
    {
      title: "Responsible AI: Applying AI Principles with Google Cloud",
      institution: "Google Cloud via Coursera",
      date: "July 2025",
      description: "Successfully completed an online non-credit course authorized by Google Cloud and offered through Coursera. Verify at: https://coursera.org/verify/XCGXZCEE8BA4",
    },
    {
      title: "Introduction to Large Language Models",
      institution: "Google Cloud via Coursera",
      date: "July 2025",
      description: "Successfully completed an online non-credit course authorized by Google Cloud and offered through Coursera. Verify at: https://coursera.org/verify/X4JKG14BAIX9",
    },
    {
      title: "Introduction to Responsible AI",
      institution: "Google Cloud via Coursera",
      date: "July 2025",
      description: "Successfully completed an online non-credit course authorized by Google Cloud and offered through Coursera. Verify at: https://coursera.org/verify/HKISPSVTN5AU",
    },
    {
      title: "Introduction to Generative AI",
      institution: "Google Cloud via Coursera",
      date: "July 2025",
      description: "Successfully completed an online non-credit course authorized by Google Cloud and offered through Coursera. Verify at: https://coursera.org/verify/UJWXPP8FIB1F",
    },
    {
      title: "Introduction to Generative AI Learning Path (Specialization)",
      institution: "Google Cloud via Coursera",
      date: "July 2025",
      description: "Successfully completed the online non-credit Specialization including 4 courses: Introduction to Generative AI, Introduction to Large Language Models, Introduction to Responsible AI, Responsible AI: Applying AI Principles with Google Cloud. Verify at: https://coursera.org/verify/specialization/8SBKFPJX1NQH",
    },
    {
      title: "Code in Place",
      institution: "Stanford University",
      date: "June 2025",
      description: "Completed all requirements of Stanford University's Code in Place course, an introduction to programming covering CS106A material including control flow, loops, conditionals, variables, graphics, lists, and dictionaries in Python. Included units on Karel the Robot, Console Programming, Graphics, Lists, and Dictionaries, plus a final project. Verify at: https://codeinplace.stanford.edu/cip5/certificate/z1qe82",
    },
    {
      title: "Python Skill Up",
      institution: "GeeksforGeeks",
      date: "2025",
      description: "Completed Python Skill Up certification.",
    },
  ];

  return (
    <div>
      {/* Work Experience Section */}
      <Heading as="h4" className="text-xl md:text-2xl lg:text-2xl mb-6">
        Work Experience
      </Heading>
      {timeline.map((item, index) => (
        <div
          className="flex md:flex-row flex-col space-y-10 md:space-y-0 space-x-10 my-20 relative"
          key={`timeline-${index}`}
        >
          <Paragraph className="w-40">{item.date}</Paragraph>
          <div>
            <Heading
              as="h5"
              className="text-lg md:text-lg lg:text-lg text-emerald-500"
            >
              {item.company}
            </Heading>
            <Paragraph className="text-base md:text-base lg:text-base font-semibold">
              {item.title}
            </Paragraph>
            <Paragraph className="text-sm md:text-sm lg:text-sm mb-4">
              {item.description}
            </Paragraph>
            {item.responsibilities.map((responsibility, index) => (
              <Step key={responsibility}>{responsibility}</Step>
            ))}
          </div>
        </div>
      ))}
      {/* Certifications Section */}
      <Heading as="h4" className="text-xl md:text-2xl lg:text-2xl mb-6 mt-12">
        Certifications & Completed Courses
      </Heading>
      {certifications.map((cert, index) => (
        <div
          className="flex md:flex-row flex-col space-y-10 md:space-y-0 space-x-10 my-20 relative"
          key={`cert-${index}`}
        >
          <Paragraph className="w-40">{cert.date}</Paragraph>
          <div>
            <Heading
              as="h5"
              className="text-lg md:text-lg lg:text-lg text-emerald-500"
            >
              {cert.institution}
            </Heading>
            <Paragraph className="text-base md:text-base lg:text-base font-semibold">
              {cert.title}
            </Paragraph>
            <Paragraph className="text-sm md:text-sm lg:text-sm mb-4">
              {cert.description}
            </Paragraph>
          </div>
        </div>
      ))}
    </div>
  );
};

const Step = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex space-x-1 items-start my-2">
      <IconCircleCheckFilled className="h-3 w-4 mt-1 text-neutral-300" />
      <Paragraph className="text-sm md:text-sm lg:text-sm">
        {children}
      </Paragraph>
    </div>
  );
};