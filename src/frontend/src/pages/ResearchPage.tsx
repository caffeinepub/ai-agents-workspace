import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, FlaskConical, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

type TrendBadge = "Hot" | "Emerging" | "Future";

interface ResearchCard {
  id: number;
  title: string;
  description: string;
  opportunity: string;
  timeline: string;
  trend: TrendBadge;
  icon: string;
}

const RESEARCH_CARDS: ResearchCard[] = [
  {
    id: 1,
    title: "Autonomous Multi-Agent Orchestration",
    description:
      "Build networks of specialized agents that collaborate on complex, multi-step tasks. Each agent handles a domain while a master orchestrator coordinates outputs, error handling, and retries.",
    opportunity: "Market growing at 45% CAGR through 2028",
    timeline: "Now — 2026",
    trend: "Hot",
    icon: "🕸️",
  },
  {
    id: 2,
    title: "Freelance Platform API Integration",
    description:
      "Direct API connections to Upwork, Fiverr, Toptal, and Freelancer. Automate bid generation, proposal writing, client communication, and work submission without touching the UI.",
    opportunity: "Access to $455B global freelance market",
    timeline: "2025 — 2026",
    trend: "Hot",
    icon: "🔌",
  },
  {
    id: 3,
    title: "Voice-to-Action Agents",
    description:
      "Convert spoken natural language instructions into automated workflows. Users speak their requirements; agents interpret intent and execute multi-step processes end-to-end.",
    opportunity: "Voice AI market reaching $50B by 2026",
    timeline: "2025 — 2027",
    trend: "Emerging",
    icon: "🎙️",
  },
  {
    id: 4,
    title: "Healthcare AI Certification Paths",
    description:
      "HIPAA-compliant medical coding agents covering prior authorization, clinical documentation improvement, and revenue cycle management. Enterprise-grade audit trails and compliance reporting.",
    opportunity: "$4.5B healthcare AI automation market",
    timeline: "2025 — 2026",
    trend: "Hot",
    icon: "🏥",
  },
  {
    id: 5,
    title: "Agent Monetization Strategies",
    description:
      "Sell agent templates as SaaS subscriptions, offer agent-as-a-service per-task pricing, implement revenue sharing with creators who build specialized agents on your platform.",
    opportunity: "Agent marketplace projected at $28B by 2030",
    timeline: "Now — 2025",
    trend: "Emerging",
    icon: "💰",
  },
  {
    id: 6,
    title: "Real-Time Collaboration Agents",
    description:
      "Agents that work alongside humans in real-time, suggesting next actions, auto-completing repetitive patterns, and augmenting productivity by 10x on complex knowledge work.",
    opportunity: "Productivity software market $87B opportunity",
    timeline: "2026 — 2027",
    trend: "Emerging",
    icon: "🤝",
  },
  {
    id: 7,
    title: "Cross-Platform Data Sync Agents",
    description:
      "Agents that maintain consistent, real-time data across CRMs, ERPs, databases, and SaaS tools automatically. Eliminates manual data entry and ensures single source of truth.",
    opportunity: "Enterprise data integration market $19B",
    timeline: "2025 — 2027",
    trend: "Emerging",
    icon: "🔄",
  },
  {
    id: 8,
    title: "AI Quality Assurance Agents",
    description:
      "Specialized agents that review, validate, score, and flag issues in other agents' outputs. Critical for enterprise adoption where accuracy and compliance requirements are strict.",
    opportunity: "AI governance market growing 52% annually",
    timeline: "2026 — 2028",
    trend: "Future",
    icon: "✅",
  },
];

const TREND_STYLES: Record<TrendBadge, string> = {
  Hot: "bg-red-100 text-red-700 border-red-200",
  Emerging: "bg-amber-100 text-amber-700 border-amber-200",
  Future: "bg-violet-100 text-violet-700 border-violet-200",
};

const TREND_ICONS: Record<TrendBadge, string> = {
  Hot: "🔥",
  Emerging: "⚡",
  Future: "🔭",
};

export function ResearchPage() {
  const handleLearnMore = (title: string) => {
    toast(`Research brief: "${title}" — Full report coming soon.`);
  };

  return (
    <div data-ocid="research.page" className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-1">
          <FlaskConical className="w-5 h-5 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Future of AI Agents
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Research roadmap — opportunities, market trends, and what to build
          next with AI agents.
        </p>
      </motion.div>

      {/* Legend */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        {(Object.keys(TREND_STYLES) as TrendBadge[]).map((trend) => (
          <span
            key={trend}
            className={`text-xs px-2.5 py-1 rounded-full font-medium border ${TREND_STYLES[trend]}`}
          >
            {TREND_ICONS[trend]} {trend}
          </span>
        ))}
        <span className="text-xs text-muted-foreground">
          — Market trend indicators
        </span>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {RESEARCH_CARDS.map((card, i) => (
          <motion.div
            key={card.id}
            data-ocid={`research.item.${i + 1}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Card className="border-border shadow-card card-hover h-full flex flex-col">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{card.icon}</span>
                    <CardTitle className="font-display text-sm font-semibold text-foreground leading-tight">
                      {card.title}
                    </CardTitle>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium border shrink-0 ${TREND_STYLES[card.trend]}`}
                  >
                    {TREND_ICONS[card.trend]} {card.trend}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col gap-3">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {card.description}
                </p>

                {/* Metrics */}
                <div className="bg-muted/50 rounded-lg p-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-3.5 h-3.5 text-success" />
                    <span className="text-xs font-medium text-foreground">
                      {card.opportunity}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      📅 Timeline: {card.timeline}
                    </span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 text-xs mt-auto"
                  data-ocid={`research.learn_more_button.${i + 1}`}
                  onClick={() => handleLearnMore(card.title)}
                >
                  <ExternalLink className="w-3 h-3" />
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* CTA section */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8"
      >
        <Card
          className="border-border shadow-elevated"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.5 0.22 264 / 0.08), oklch(0.55 0.18 220 / 0.05))",
          }}
        >
          <CardContent className="p-6 text-center">
            <h2 className="font-display text-xl font-bold text-foreground mb-2">
              Start Building Today
            </h2>
            <p className="text-sm text-muted-foreground mb-4 max-w-lg mx-auto">
              The AI agent economy is in its early stages. Activate your agents,
              find work, and position yourself at the forefront of autonomous
              work automation.
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Button size="sm" className="gap-2">
                <FlaskConical className="w-3.5 h-3.5" />
                Activate Agents
              </Button>
              <Button size="sm" variant="outline" className="gap-2">
                <TrendingUp className="w-3.5 h-3.5" />
                View Earnings
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
