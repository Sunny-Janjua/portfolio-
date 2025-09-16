import { Contact } from "@/components/Contact";
import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Paragraph } from "@/components/Paragraph";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Hussnain Mulazam",
  description:
    "Hussnain Mulazam is a developer, writer and speaker. He is a digital nomad and travels around the world while working remotely.",
};

export default function Projects() {
  return (
    <Container>
      <span className="text-4xl">✉️</span>
      <Heading className="font-black mb-2">Contact Me</Heading>
      <Paragraph className="mb-10 max-w-xl">
        Get in touch with me directly via{" "}
        <a href="hussnainmulazam@gmail.com" className="text-blue-600 hover:underline">
          hussnainmulazam@gmail.com
        </a>{" "}
        or call me at{" "}
        <a href="tel:+92 326 6655307" className="text-blue-600 hover:underline">
          +92 326 6655307
        </a>. Alternatively, fill out the contact form below, and I’ll respond as soon as possible.
      </Paragraph>
      <Contact />
    </Container>
  );
}