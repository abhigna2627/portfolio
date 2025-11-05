import { motion } from "motion/react";
import { FolderGit2, ExternalLink, Lock, ListTodo, UtensilsCrossed, Brain } from "lucide-react";
import { FloatingIcons } from "./FloatingIcons";

export function ProjectsSection() {
  const projects = [
    {
      title: "FILE-FORT",
      subtitle: "Secured File Vault",
      description: "Multi-authentication system with live AI-generated voice and face detection software. A secured file vault which can store all user's files including videos, photos, and documents in AES encrypted format.",
      icon: Lock,
      tags: ["Security", "AI", "Encryption", "Face Detection"],
      color: "emerald"
    },
    {
      title: "AI Study Buddy",
      subtitle: "GenAI Application",
      description: "Engineered a full-stack GenAI application using React (MUI) frontend and Python Fast API backend. Integrated the Gemini 2.5 Flash API to generate specialized academic content (quizzes, summaries, detailed explanations) in sub-2-second response times.",
      icon: Brain,
      tags: ["React", "Python", "FastAPI", "Gemini AI"],
      color: "cyan"
    },
    {
      title: "Food Donation Platform",
      subtitle: "Front-End Application",
      description: "Engineered a responsive front-end platform to connect NGOs with verified donors, streamlining the process of distributing surplus food to those in need. Implemented a user-friendly interface for NGOs to submit detailed food requests and track their status.",
      icon: UtensilsCrossed,
      tags: ["React", "Frontend", "Social Impact"],
      color: "emerald"
    },
    {
      title: "Dynamic Task Manager",
      subtitle: "To-Do List Application",
      description: "Developed a dynamic task manager enabling users to efficiently organize daily and long-term tasks. Designed features to add, edit, and schedule tasks for specific dates with an auto-populating 'Today's View'. Integrated core functionalities to set priorities, mark tasks as complete, and discard items.",
      icon: ListTodo,
      tags: ["JavaScript", "React", "UI/UX"],
      color: "cyan"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
      
      {/* Floating Icons */}
      <div className="absolute inset-0 opacity-15">
        <FloatingIcons />
      </div>
      
      {/* Gradient Orbs */}
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-emerald-500/10 rounded-full filter blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-emerald-400 font-mono">03.</span>
              <h2 className="text-emerald-400">Featured Projects</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/50 to-transparent"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group"
                >
                  <div className={`p-6 bg-black/50 border border-${project.color}-500/20 rounded-lg hover:border-${project.color}-500/50 transition-all duration-300 h-full flex flex-col hover:transform hover:scale-105`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 bg-${project.color}-500/10 rounded-lg`}>
                        <Icon className={`w-6 h-6 text-${project.color}-400`} />
                      </div>
                      <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors">
                        <ExternalLink className={`w-5 h-5 text-gray-400 group-hover:text-${project.color}-400 transition-colors`} />
                      </button>
                    </div>

                    <h3 className="text-gray-100 mb-1">{project.title}</h3>
                    <p className={`text-${project.color}-400 text-sm mb-3 font-mono`}>{project.subtitle}</p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-gray-800/50 rounded text-xs text-gray-400 font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* GitHub Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <a
              href="https://github.com/abhigna"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 hover:bg-emerald-500/20 transition-all duration-300 group"
            >
              <FolderGit2 className="w-5 h-5" />
              <span className="font-mono">View More Projects on GitHub</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
