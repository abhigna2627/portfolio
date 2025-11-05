import { Terminal, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-emerald-500/20 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/abhigna"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-emerald-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/abhigna"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-400 hover:text-emerald-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:abhigna2324@gmail.com"
              className="p-2 text-gray-400 hover:text-emerald-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Terminal Command */}
          <div className="font-mono text-sm text-gray-500">
            <span className="text-emerald-400">abhigna@portfolio</span>
            <span>:</span>
            <span className="text-cyan-400">~</span>
            <span>$ </span>
            <span className="text-gray-400">echo "Thanks for visiting"</span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <p>
              © {currentYear} Abhigna M N. Designed & Built with{" "}
              <span className="text-emerald-400">React</span> &{" "}
              <span className="text-cyan-400">Motion</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
