"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-900 text-white px-6 md:px-20 py-10">
      
      {/* HERO */}
      <section className="text-center py-20">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Hi, I'm Neha Sitole 👋
        </motion.h1>

        <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
          ReactJS Developer building scalable and high-performance web applications
          using React, Redux, TypeScript & Tailwind CSS.
        </p>
      </section>

      {/* SKILLS */}
      <section className="py-20">
        <h2 className="text-3xl font-semibold mb-10 text-center">Skills</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "ReactJS",
            "Redux Toolkit",
            "TypeScript",
            "JavaScript (ES6+)",
            "Tailwind CSS",
            "HTML/CSS",
            "Socket.IO",
            "Firebase (FCM)",
          ].map((skill, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="py-20">
        <h2 className="text-3xl font-semibold mb-12 text-center">Projects</h2>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              title: "Krackitt",
              desc: "Education platform with mock tests and analytics dashboard.",
            },
            {
              title: "AllayPay Agent Portal",
              desc: "Merchant onboarding and commission dashboard system.",
            },
            {
              title: "Real-Time Chat App",
              desc: "Chat app using Socket.IO with push notifications.",
            },
            {
              title: "Socials (Quikit)",
              desc: "Social media scheduling dashboard platform.",
            },
          ].map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-8 shadow-xl hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>
              <p className="text-slate-300">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-semibold mb-8">Contact</h2>

        <div className="flex justify-center gap-8 text-slate-300">
          <a href="mailto:sitolenehasitole@gmail.com">
            <Mail />
          </a>

          <a href="https://github.com/Neha0021" target="_blank">
            <Github />
          </a>

          <a
            href="https://linkedin.com/in/neha-s-553851192"
            target="_blank"
          >
            <Linkedin />
          </a>
        </div>

        <p className="mt-6 text-slate-500">
          © {new Date().getFullYear()} Neha Sitole
        </p>
      </section>

    </div>
  );
}