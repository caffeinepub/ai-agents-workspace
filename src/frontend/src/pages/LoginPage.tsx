import { Button } from "@/components/ui/button";
import { Bot, DollarSign, Globe, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const FEATURES = [
  { icon: Bot, label: "8 Specialized AI Agents" },
  { icon: Globe, label: "50+ Language Support" },
  { icon: DollarSign, label: "Automated Earnings" },
  { icon: Zap, label: "End-to-End Workflow" },
];

export function LoginPage() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div
          className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{ background: "oklch(0.5 0.22 264)" }}
        />
        <div
          className="absolute bottom-[-15%] left-[-8%] w-[400px] h-[400px] rounded-full opacity-[0.04]"
          style={{ background: "oklch(0.55 0.18 220)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.5 0.22 264) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="w-full max-w-md mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6"
            style={{
              background: "oklch(0.5 0.22 264)",
              boxShadow: "0 8px 32px oklch(0.5 0.22 264 / 0.3)",
            }}
          >
            <Zap className="w-8 h-8 text-white" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="font-display text-3xl font-bold text-foreground mb-2"
          >
            AI Agents Workspace
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="text-muted-foreground text-sm mb-8"
          >
            AI-Powered Work Automation Platform
          </motion.p>

          {/* Feature pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="grid grid-cols-2 gap-3 mb-8"
          >
            {FEATURES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-secondary/80 border border-border"
              >
                <Icon className="w-4 h-4 text-primary shrink-0" />
                <span className="text-xs font-medium text-foreground">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Login card */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="bg-card border border-border rounded-2xl p-6 shadow-elevated"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Connect securely with Internet Identity to access your AI agents
              and automate your freelance work pipeline.
            </p>
            <Button
              size="lg"
              className="w-full font-semibold glow-primary"
              data-ocid="login.primary_button"
              onClick={login}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <span className="animate-spin mr-2">⟳</span>
                  Connecting...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 mr-2" />
                  Connect with Internet Identity
                </>
              )}
            </Button>
            <p className="text-xs text-muted-foreground mt-3">
              Decentralized authentication — no passwords, no data shared.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
