import { motion } from "motion/react";
import { GraduationCap, Award, Target } from "lucide-react";

import { FloatingIcons } from "./FloatingIcons";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] bg-[size:2rem_2rem]"></div>
      </div>
      
      {/* Floating Icons */}
      <div className="absolute inset-0 opacity-30">
        <FloatingIcons />
      </div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-cyan-500/10 rounded-full filter blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-emerald-400 font-mono">01.</span>
              <h2 className="text-emerald-400">About Me</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-emerald-400/50 to-transparent"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="mb-6 p-6 bg-gray-900/50 border border-emerald-500/20 rounded-lg backdrop-blur-sm">
                <Target className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-gray-100 mb-3">Summary</h3>
                <p className="text-gray-400 leading-relaxed">
                  A motivated Computer Science student with a strong foundation in Python, Java, C, and frontend web development. 
                  Combines a solid grasp of software fundamentals with a keen interest in cybersecurity, demonstrated through 
                  hands-on labs and continuous learning. Seeking a challenging internship to apply technical skills and contribute 
                  to real-world projects.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/30 rounded-lg">
                <GraduationCap className="w-8 h-8 text-cyan-400 mb-4" />
                <h3 className="text-gray-100 mb-4">Education</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-start justify-between mb-1">
                      <p className="text-emerald-400">B.E. in Computer Science and Engineering</p>
                      <span className="text-cyan-400 font-mono text-sm">9.35 GPA</span>
                    </div>
                    <p className="text-gray-400 text-sm">Global Academy of Technology, Bangalore</p>
                    <p className="text-gray-500 text-sm font-mono">Sep 2023 – Jul 2027</p>
                  </div>

                  <div className="h-px bg-emerald-500/20"></div>

                  <div>
                    <div className="flex items-start justify-between mb-1">
                      <p className="text-emerald-400">2nd PUC</p>
                      <span className="text-cyan-400 font-mono text-sm">97.0%</span>
                    </div>
                    <p className="text-gray-400 text-sm">Sharada PU College, Mangalore</p>
                    <p className="text-gray-500 text-sm font-mono">2021 – 2023</p>
                  </div>

                  <div className="h-px bg-emerald-500/20"></div>

                  <div>
                    <div className="flex items-start justify-between mb-1">
                      <p className="text-emerald-400">10th Standard</p>
                      <span className="text-cyan-400 font-mono text-sm">99.64%</span>
                    </div>
                    <p className="text-gray-400 text-sm">Poornaprajna Education Centre, Chikkamagalur</p>
                    <p className="text-gray-500 text-sm font-mono">2020 – 2021</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gray-900/50 border border-cyan-500/20 rounded-lg">
                <Award className="w-8 h-8 text-emerald-400 mb-4" />
                <h3 className="text-gray-100 mb-3">Achievements</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">▸</span>
                    <p className="text-gray-400">District level Badminton - Gold</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">▸</span>
                    <p className="text-gray-400">District level Volleyball - Gold</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-400">▸</span>
                    <p className="text-gray-400">NCC - Army Wing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
