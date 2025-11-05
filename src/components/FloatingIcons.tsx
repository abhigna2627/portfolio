import { motion } from "motion/react";
import { 
  Shield, 
  Lock, 
  Terminal, 
  Code, 
  FileCode, 
  Network, 
  ShieldCheck, 
  Key, 
  Fingerprint, 
  Eye, 
  Wifi, 
  Server,
  Bug,
  ShieldAlert,
  Binary
} from "lucide-react";

export function FloatingIcons() {
  const icons = [
    { Icon: Shield, delay: 0, duration: 20, x: "10%", y: "20%" },
    { Icon: Lock, delay: 2, duration: 25, x: "80%", y: "10%" },
    { Icon: Terminal, delay: 1, duration: 22, x: "15%", y: "70%" },
    { Icon: Code, delay: 3, duration: 18, x: "70%", y: "80%" },
    { Icon: FileCode, delay: 1.5, duration: 24, x: "50%", y: "15%" },
    { Icon: Network, delay: 2.5, duration: 21, x: "90%", y: "50%" },
    { Icon: ShieldCheck, delay: 0.5, duration: 23, x: "25%", y: "40%" },
    { Icon: Key, delay: 3.5, duration: 19, x: "60%", y: "60%" },
    { Icon: Fingerprint, delay: 1, duration: 26, x: "5%", y: "50%" },
    { Icon: Eye, delay: 2, duration: 20, x: "85%", y: "75%" },
    { Icon: Wifi, delay: 0.8, duration: 22, x: "40%", y: "85%" },
    { Icon: Server, delay: 2.8, duration: 24, x: "95%", y: "30%" },
    { Icon: Bug, delay: 1.2, duration: 21, x: "30%", y: "10%" },
    { Icon: ShieldAlert, delay: 3.2, duration: 23, x: "75%", y: "40%" },
    { Icon: Binary, delay: 0.3, duration: 25, x: "45%", y: "55%" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((item, index) => {
        const Icon = item.Icon;
        return (
          <motion.div
            key={index}
            className="absolute opacity-10"
            style={{
              left: item.x,
              top: item.y,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, -15, 0],
              rotate: [0, 10, -10, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon 
              className="w-12 h-12 md:w-16 md:h-16 text-emerald-400" 
              strokeWidth={1}
            />
          </motion.div>
        );
      })}
      
      {/* Additional smaller floating particles */}
      {[...Array(20)].map((_, index) => (
        <motion.div
          key={`particle-${index}`}
          className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
