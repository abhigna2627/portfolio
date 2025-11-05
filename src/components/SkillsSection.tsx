import { motion } from "motion/react";
import { Code2, Wrench, Shield, Terminal } from "lucide-react";
import { FloatingIcons } from "./FloatingIcons";

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Languages",
      icon: Code2,
      skills: ["C", "Python", "JavaScript"],
      color: "emerald"
    },
    {
      title: "Frontend",
      icon: Terminal,
      skills: ["HTML5", "CSS3", "React.js"],
      color: "cyan"
    },
    {
      title: "Tools & Frameworks",
      icon: Wrench,
      skills: ["Linux", "VS Code", "Jupyter Notebook", "Flutter", "Express.js"],
      color: "emerald"
    },
    {
      title: "Cybersecurity Tools",
      icon: Shield,
      skills: ["Kali Linux", "Nmap", "Wireshark", "Burp Suite", "Metasploit", "Steganography"],
      color: "cyan"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      {/* Floating Icons */}
      <div className="absolute inset-0 opacity-20">
        <FloatingIcons />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-emerald-400 font-mono">02.</span>
              <h2 className="text-emerald-400">Technical Arsenal</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/50 to-transparent"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  className="group"
                >
                  <div className={`p-6 bg-gray-900/50 border border-${category.color}-500/20 rounded-lg hover:border-${category.color}-500/50 transition-all duration-300 h-full`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-2 bg-${category.color}-500/10 rounded-lg`}>
                        <Icon className={`w-6 h-6 text-${category.color}-400`} />
                      </div>
                      <h3 className="text-gray-100">{category.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                          className={`px-3 py-1 bg-${category.color}-500/10 border border-${category.color}-500/30 rounded text-sm text-${category.color}-400 font-mono hover:bg-${category.color}-500/20 transition-colors cursor-default`}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Terminal Command Display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 p-6 bg-black/80 border border-emerald-500/30 rounded-lg font-mono text-sm"
          >
            <div className="flex items-center gap-2 mb-3 text-gray-400">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
              <span className="text-xs">terminal</span>
            </div>
            <div className="space-y-1">
              <p className="text-emerald-400">
                <span className="text-cyan-400">abhigna@portfolio</span>
                <span className="text-gray-500">:</span>
                <span className="text-blue-400">~</span>
                <span className="text-gray-500">$ </span>
                cat skills.txt
              </p>
              <p className="text-gray-400">
                Continuously expanding knowledge in cybersecurity and software development...
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
