import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Zap, Code2, Users, Brain } from "lucide-react";

interface LoadingScreenProps {
  isVisible: boolean;
  progress?: number;
}

export function LoadingScreen({ isVisible, progress = 0 }: LoadingScreenProps) {
  const [displayProgress, setDisplayProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + Math.random() * 30;
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress > 0) {
      setDisplayProgress(progress);
    }
  }, [progress]);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-gradient-to-b from-background via-background to-card/50 flex items-center justify-center overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl"
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center space-y-8 max-w-md px-4"
      >
        {/* Logo and title */}
        <motion.div className="space-y-4">
          <motion.div
            className="flex justify-center gap-2 mb-6"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <Zap className="h-6 w-6 text-white" />
            </motion.div>
          </motion.div>

          <h1 className="text-4xl font-bold gradient-text">CoreStaff AI</h1>
          <p className="text-muted-foreground text-lg">Initializing Recruitment System</p>
        </motion.div>

        {/* Animated icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center gap-6 py-8"
        >
          {[
            { Icon: Code2, label: "Backend" },
            { Icon: Brain, label: "AI Engine" },
            { Icon: Users, label: "Database" },
          ].map((item, index) => (
            <motion.div
              key={index}
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
              className="flex flex-col items-center gap-2"
            >
              <motion.div
                className="w-14 h-14 bg-card border border-accent/50 rounded-lg flex items-center justify-center neon-glow"
                whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(155, 89, 182, 0.6)" }}
              >
                <item.Icon className="h-6 w-6 text-accent" />
              </motion.div>
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          <div className="w-full h-2 bg-card border border-border/50 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-accent to-primary rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${Math.min(displayProgress, 100)}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {Math.round(Math.min(displayProgress, 100))}%
          </p>
        </motion.div>

        {/* Loading text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center gap-1"
        >
          <span className="text-muted-foreground">Loading</span>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-accent"
          >
            .
          </motion.span>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
            className="text-accent"
          >
            .
          </motion.span>
          <motion.span
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
            className="text-accent"
          >
            .
          </motion.span>
        </motion.div>

        {/* Footer text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xs text-muted-foreground/60 pt-4"
        >
          © 2026 GayarCraft.Mc | Powered by AI
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
