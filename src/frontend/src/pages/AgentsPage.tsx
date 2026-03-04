import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Bot,
  Code2,
  Database,
  Globe,
  Mic,
  PauseCircle,
  PenTool,
  PlayCircle,
  Search,
  Settings,
  Stethoscope,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useAppContext } from "../store/AppContext";
import type { AgentType } from "../store/dataStore";

const AGENT_ICONS: Record<AgentType, React.ElementType> = {
  Translation: Globe,
  DataEntry: Database,
  MedicalCoding: Stethoscope,
  Research: Search,
  ContentWriting: PenTool,
  DataScraping: Code2,
  Transcription: Mic,
  SEO: TrendingUp,
};

// Per-agent OKLCH color values (raw, not wrapped) — used inline for precision
const AGENT_PALETTE: Record<
  AgentType,
  { icon: string; iconBg: string; accent: string; toolBorder: string }
> = {
  Translation: {
    icon: "oklch(0.46 0.24 264)",
    iconBg: "oklch(0.52 0.26 264 / 0.1)",
    accent: "oklch(0.52 0.26 264)",
    toolBorder: "oklch(0.52 0.26 264 / 0.25)",
  },
  DataEntry: {
    icon: "oklch(0.44 0.22 278)",
    iconBg: "oklch(0.48 0.22 278 / 0.1)",
    accent: "oklch(0.48 0.22 278)",
    toolBorder: "oklch(0.48 0.22 278 / 0.25)",
  },
  MedicalCoding: {
    icon: "oklch(0.52 0.22 18)",
    iconBg: "oklch(0.577 0.245 27 / 0.1)",
    accent: "oklch(0.577 0.245 27)",
    toolBorder: "oklch(0.577 0.245 27 / 0.25)",
  },
  Research: {
    icon: "oklch(0.48 0.24 300)",
    iconBg: "oklch(0.52 0.24 300 / 0.1)",
    accent: "oklch(0.52 0.24 300)",
    toolBorder: "oklch(0.52 0.24 300 / 0.25)",
  },
  ContentWriting: {
    icon: "oklch(0.52 0.22 328)",
    iconBg: "oklch(0.55 0.22 328 / 0.1)",
    accent: "oklch(0.55 0.22 328)",
    toolBorder: "oklch(0.55 0.22 328 / 0.25)",
  },
  DataScraping: {
    icon: "oklch(0.5 0.2 198)",
    iconBg: "oklch(0.56 0.2 198 / 0.1)",
    accent: "oklch(0.56 0.2 198)",
    toolBorder: "oklch(0.56 0.2 198 / 0.25)",
  },
  Transcription: {
    icon: "oklch(0.56 0.2 50)",
    iconBg: "oklch(0.62 0.2 50 / 0.1)",
    accent: "oklch(0.62 0.2 50)",
    toolBorder: "oklch(0.62 0.2 50 / 0.25)",
  },
  SEO: {
    icon: "oklch(0.5 0.2 148)",
    iconBg: "oklch(0.58 0.19 148 / 0.1)",
    accent: "oklch(0.58 0.19 148)",
    toolBorder: "oklch(0.58 0.19 148 / 0.25)",
  },
};

const STATUS_CONFIG = {
  Active: {
    variant: "default" as const,
    dotColor: "oklch(0.58 0.19 148)",
    label: "Active",
    pulse: true,
  },
  Idle: {
    variant: "secondary" as const,
    dotColor: "oklch(0.7 0.01 264)",
    label: "Idle",
    pulse: false,
  },
  Paused: {
    variant: "destructive" as const,
    dotColor: "oklch(0.577 0.245 27)",
    label: "Paused",
    pulse: false,
  },
};

export function AgentsPage() {
  const { agents, updateAgentStatus } = useAppContext();

  const handleActivate = (agentId: string, agentName: string) => {
    updateAgentStatus(agentId, "Active");
    toast.success(`${agentName} is now active and looking for work.`);
  };

  const handlePause = (agentId: string, agentName: string) => {
    updateAgentStatus(agentId, "Paused");
    toast(`${agentName} paused.`);
  };

  const handleConfigure = (agentName: string) => {
    toast(`Configure ${agentName} — settings panel coming soon.`);
  };

  const activeCount = agents.filter((a) => a.status === "Active").length;

  return (
    <div data-ocid="agents.page">
      {/* Page header */}
      <div className="page-header-band px-6 py-5">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="flex items-center gap-2.5 mb-0.5">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{
                    background: "oklch(0.52 0.26 264)",
                    boxShadow: "0 2px 10px oklch(0.52 0.26 264 / 0.35)",
                  }}
                >
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
                <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
                  AI Agents
                </h1>
              </div>
              <p className="text-sm text-muted-foreground pl-0.5">
                8 specialized agents — each powered by a dedicated AI tool
                suite.
              </p>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: "oklch(0.58 0.19 148 / 0.1)",
                border: "1px solid oklch(0.58 0.19 148 / 0.25)",
                color: "oklch(0.44 0.18 148)",
              }}
            >
              <Zap className="w-3 h-3" />
              {activeCount} active
            </div>
          </div>
        </motion.div>
      </div>

      {/* Agents grid */}
      <div className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {agents.map((agent, i) => {
            const Icon = AGENT_ICONS[agent.type];
            const palette = AGENT_PALETTE[agent.type];
            const statusCfg = STATUS_CONFIG[agent.status];
            const isActive = agent.status === "Active";

            return (
              <motion.div
                key={agent.id}
                data-ocid={`agents.item.${i + 1}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.055, duration: 0.32 }}
              >
                <Card
                  className={`border-border shadow-card card-hover h-full flex flex-col overflow-hidden ${isActive ? "agent-card-active" : ""}`}
                >
                  {/* Colored accent bar */}
                  <div
                    className="h-0.5 w-full"
                    style={{ background: palette.accent }}
                  />

                  <CardContent className="flex-1 flex flex-col p-4 gap-3">
                    {/* Header row */}
                    <div className="flex items-start gap-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: palette.iconBg,
                          border: `1.5px solid ${palette.toolBorder}`,
                        }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: palette.icon }}
                        />
                      </div>
                      <div className="flex-1 min-w-0 pt-0.5">
                        <p className="font-display text-sm font-bold text-foreground leading-tight">
                          {agent.name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusCfg.pulse ? "animate-pulse" : ""}`}
                            style={{ background: statusCfg.dotColor }}
                          />
                          <Badge
                            variant={statusCfg.variant}
                            className="text-xs h-[18px] px-1.5 leading-none"
                          >
                            {statusCfg.label}
                          </Badge>
                        </div>
                      </div>
                      {/* Stats mini */}
                      <div className="text-right shrink-0">
                        <p
                          className="font-display text-base font-extrabold tabular-nums leading-none"
                          style={{ color: palette.icon }}
                        >
                          ${agent.totalEarned}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {agent.tasksCompleted} tasks
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {agent.description}
                    </p>

                    {/* AI Tools */}
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-foreground mb-1.5 uppercase tracking-wide">
                        AI Tools
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {agent.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs px-2 py-0.5 rounded font-medium"
                            style={{
                              background: palette.iconBg,
                              border: `1px solid ${palette.toolBorder}`,
                              color: palette.icon,
                            }}
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex gap-2 pt-1 border-t border-border mt-auto">
                      {agent.status !== "Active" ? (
                        <Button
                          size="sm"
                          className="flex-1 gap-1.5 text-xs h-8"
                          style={{
                            background: palette.accent,
                            boxShadow: `0 2px 8px ${palette.accent}40`,
                          }}
                          data-ocid={`agents.activate_button.${i + 1}`}
                          onClick={() => handleActivate(agent.id, agent.name)}
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          Activate
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="flex-1 gap-1.5 text-xs h-8"
                          data-ocid={`agents.activate_button.${i + 1}`}
                          onClick={() => handlePause(agent.id, agent.name)}
                        >
                          <PauseCircle className="w-3.5 h-3.5" />
                          Pause
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1.5 text-xs h-8 px-3"
                        data-ocid={`agents.configure_button.${i + 1}`}
                        onClick={() => handleConfigure(agent.name)}
                      >
                        <Settings className="w-3.5 h-3.5" />
                        Config
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
