import { motion } from "motion/react";
import { Briefcase, Award } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      title: "Cyber Security Intern",
      company: "NIIT Foundation",
      type: "Internship",
      period: "2024",
      description: "Gained hands-on experience in cybersecurity practices and tools."
    },
    {
      title: "AICTE VOIS Intern",
      company: "Edunet Foundation",
      type: "Internship",
      period: "2024",
      description: "Worked on industry-relevant projects and enhanced technical skills."
    },
    {
      title: "AI & Cloud Intern",
      company: "Edunet Foundation",
      type: "Internship",
      period: "2024",
      description: "Explored AI technologies and cloud computing platforms."
    }
  ];

  const certifications = [
    "Python with ML – Udemy",
    "Getting started in cyber security - Fortinet",
    "Getting started with Artificial Intelligence - IBM",
    "Cybersecurity course - 12 weeks, NIELIT Calicut",
    "Java online course - 4 weeks, Geeks For Geeks",
    "TechA Python programming achievement - Infosys Springboard",
    "Introduction to cyber-Security - Cisco Networking",
    "Wireshark for network monitoring - VOIS",
    "Abstract & Participation — IBM-Z Datathon (2024)",
    "Participation & completion — IBM-Z Datathon (2025)"
  ];

  return (
    <section id="experience" className="py-20 bg-black relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-500 via-transparent to-transparent"></div>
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
              <span className="text-emerald-400 font-mono">04.</span>
              <h2 className="text-emerald-400">Work Experience</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/50 to-transparent"></div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-16">
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative pl-8 border-l-2 border-emerald-500/30"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-emerald-500 rounded-full animate-pulse"></div>
                  <div className="p-6 bg-gray-900/50 border border-cyan-500/20 rounded-lg hover:border-cyan-500/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-gray-100 mb-1">{exp.title}</h3>
                        <p className="text-cyan-400 font-mono text-sm">{exp.company}</p>
                      </div>
                      <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded text-xs text-emerald-400 font-mono">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">{exp.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-emerald-400 font-mono">05.</span>
              <h2 className="text-emerald-400">Certifications & Achievements</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/50 to-transparent"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-start gap-3 p-4 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5 border border-emerald-500/20 rounded-lg hover:border-emerald-500/40 transition-colors group"
              >
                <Award className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <p className="text-gray-300 text-sm">{cert}</p>
              </motion.div>
            ))}
          </div>

          {/* Download Resume Button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-black rounded-lg hover:from-emerald-400 hover:to-cyan-400 transition-all duration-300 group">
              <Briefcase className="w-5 h-5" />
              <span>Download Resume</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
