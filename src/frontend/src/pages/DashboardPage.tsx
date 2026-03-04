import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  DollarSign,
  GitBranch,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "../store/AppContext";

const STATUS_COLORS: Record<string, string> = {
  Submitted: "bg-purple-100 text-purple-700 border-purple-200",
  Completed: "bg-green-100 text-green-700 border-green-200",
  InProgress: "bg-blue-100 text-blue-700 border-blue-200",
  Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

const STATUS_LABELS: Record<string, string> = {
  Submitted: "Submitted",
  Completed: "Completed",
  InProgress: "In Progress",
  Pending: "Pending",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function DashboardPage() {
  const navigate = useNavigate();
  const { agents, tasks } = useAppContext();

  const activeAgents = agents.filter((a) => a.status === "Active").length;
  const completedTasks = tasks.filter(
    (t) => t.status === "Completed" || t.status === "Submitted",
  ).length;
  const inProgressTasks = tasks.filter((t) => t.status === "InProgress").length;
  const totalEarnings = tasks
    .filter((t) => t.status === "Completed" || t.status === "Submitted")
    .reduce((sum, t) => sum + t.earnings, 0);

  const recentActivity = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  const stats = [
    {
      label: "Active Agents",
      value: activeAgents,
      icon: Bot,
      iconColor: "oklch(0.52 0.26 264)",
      iconBg: "oklch(0.52 0.26 264 / 0.12)",
      cardClass: "stat-card-primary",
      delta: "+2 this week",
      deltaUp: true,
    },
    {
      label: "Tasks Completed",
      value: completedTasks,
      icon: CheckCircle2,
      iconColor: "oklch(0.52 0.19 148)",
      iconBg: "oklch(0.58 0.19 148 / 0.12)",
      cardClass: "stat-card-success",
      delta: "+5 today",
      deltaUp: true,
    },
    {
      label: "In Progress",
      value: inProgressTasks,
      icon: Clock,
      iconColor: "oklch(0.48 0.21 224)",
      iconBg: "oklch(0.56 0.21 224 / 0.12)",
      cardClass: "stat-card-info",
      delta: "Running now",
      deltaUp: false,
    },
    {
      label: "Total Earnings",
      value: `$${totalEarnings}`,
      icon: DollarSign,
      iconColor: "oklch(0.58 0.19 58)",
      iconBg: "oklch(0.72 0.19 58 / 0.12)",
      cardClass: "stat-card-warning",
      delta: "+$45 today",
      deltaUp: true,
    },
  ];

  return (
    <div data-ocid="dashboard.page">
      {/* Page header banner */}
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
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
                  Dashboard
                </h1>
              </div>
              <p className="text-sm text-muted-foreground pl-0.5">
                Your AI agents are working — here's what's happening right now.
              </p>
            </div>
            <div
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                background: "oklch(0.52 0.26 264 / 0.08)",
                border: "1px solid oklch(0.52 0.26 264 / 0.2)",
                color: "oklch(0.42 0.22 264)",
              }}
            >
              <Sparkles className="w-3 h-3" />
              {activeAgents} agent{activeAgents !== 1 ? "s" : ""} online
            </div>
          </div>
        </motion.div>
      </div>

      <div className="p-6 max-w-6xl mx-auto">
        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.07, duration: 0.35 }}
              >
                <Card
                  className={`border-border shadow-card card-hover overflow-hidden ${stat.cardClass}`}
                >
                  <CardContent className="p-4 pt-4">
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: stat.iconBg,
                          border: `1px solid ${stat.iconColor}30`,
                        }}
                      >
                        <Icon
                          className="w-5 h-5"
                          style={{ color: stat.iconColor }}
                        />
                      </div>
                      {stat.deltaUp && (
                        <ArrowUpRight
                          className="w-3.5 h-3.5 mt-0.5"
                          style={{ color: "oklch(0.58 0.19 148)" }}
                        />
                      )}
                    </div>
                    <p
                      className="font-display text-3xl font-extrabold leading-none mb-1.5 tabular-nums"
                      style={{ color: "oklch(0.16 0.025 264)" }}
                    >
                      {stat.value}
                    </p>
                    <p className="text-xs font-semibold text-muted-foreground mb-0.5 tracking-wide uppercase">
                      {stat.label}
                    </p>
                    <p className="text-xs text-muted-foreground/60">
                      {stat.delta}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 }}
            className="lg:col-span-2"
          >
            <Card className="border-border shadow-card overflow-hidden">
              <CardHeader className="pb-0 pt-4 px-5">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-display text-sm font-semibold text-foreground">
                    Recent Activity
                  </CardTitle>
                  <button
                    type="button"
                    onClick={() => navigate({ to: "/tasks" })}
                    className="text-xs font-medium flex items-center gap-1 transition-colors"
                    style={{ color: "oklch(0.52 0.26 264)" }}
                  >
                    View all
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="p-0 mt-3">
                {recentActivity.length === 0 ? (
                  <div className="px-6 py-8 text-center text-sm text-muted-foreground">
                    No activity yet. Activate an agent to start working.
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {recentActivity.map((task) => (
                      <div
                        key={task.id}
                        className="px-5 py-3 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div
                            className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center"
                            style={{
                              background: "oklch(0.52 0.26 264 / 0.1)",
                            }}
                          >
                            <Bot
                              className="w-3.5 h-3.5"
                              style={{ color: "oklch(0.52 0.26 264)" }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {task.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {task.agentName} · {formatDate(task.createdAt)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          <span
                            className="text-sm font-bold tabular-nums"
                            style={{ color: "oklch(0.52 0.19 148)" }}
                          >
                            ${task.earnings}
                          </span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium border ${STATUS_COLORS[task.status]}`}
                          >
                            {STATUS_LABELS[task.status]}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Right column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38 }}
            className="space-y-4"
          >
            {/* Quick Actions */}
            <Card className="border-border shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-sm font-semibold text-foreground">
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                <Button
                  className="w-full justify-start gap-3 h-auto py-2.5 text-sm"
                  data-ocid="dashboard.find_work_button"
                  onClick={() => navigate({ to: "/work-finder" })}
                >
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                    <Search className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold leading-tight">
                      Find New Work
                    </p>
                    <p className="text-xs opacity-70">Browse job listings</p>
                  </div>
                </Button>

                <Button
                  variant="secondary"
                  className="w-full justify-start gap-3 h-auto py-2.5"
                  data-ocid="dashboard.view_agents_button"
                  onClick={() => navigate({ to: "/agents" })}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.52 0.26 264 / 0.1)" }}
                  >
                    <Bot
                      className="w-3.5 h-3.5"
                      style={{ color: "oklch(0.52 0.26 264)" }}
                    />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground leading-tight">
                      View Agents
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Manage your AI team
                    </p>
                  </div>
                </Button>

                <Button
                  variant="secondary"
                  className="w-full justify-start gap-3 h-auto py-2.5"
                  data-ocid="dashboard.earnings_button"
                  onClick={() => navigate({ to: "/earnings" })}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.72 0.19 58 / 0.12)" }}
                  >
                    <DollarSign
                      className="w-3.5 h-3.5"
                      style={{ color: "oklch(0.58 0.19 58)" }}
                    />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground leading-tight">
                      Track Earnings
                    </p>
                    <p className="text-xs text-muted-foreground">
                      View revenue stats
                    </p>
                  </div>
                </Button>

                <Button
                  variant="secondary"
                  className="w-full justify-start gap-3 h-auto py-2.5"
                  onClick={() => navigate({ to: "/workflow" })}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "oklch(0.56 0.21 224 / 0.12)" }}
                  >
                    <GitBranch
                      className="w-3.5 h-3.5"
                      style={{ color: "oklch(0.48 0.21 224)" }}
                    />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground leading-tight">
                      Active Workflows
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {inProgressTasks} task
                      {inProgressTasks !== 1 ? "s" : ""} running
                    </p>
                  </div>
                </Button>
              </CardContent>
            </Card>

            {/* Agent status */}
            <Card className="border-border shadow-card">
              <CardHeader className="pb-2">
                <CardTitle className="font-display text-sm font-semibold text-foreground">
                  Agent Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                {agents.slice(0, 5).map((agent) => (
                  <div
                    key={agent.id}
                    className="flex items-center justify-between py-0.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          agent.status === "Active" ? "animate-pulse" : ""
                        }`}
                        style={{
                          background:
                            agent.status === "Active"
                              ? "oklch(0.58 0.19 148)"
                              : agent.status === "Paused"
                                ? "oklch(0.577 0.245 27.325)"
                                : "oklch(0.7 0.01 264)",
                        }}
                      />
                      <span className="text-xs text-foreground truncate">
                        {agent.name}
                      </span>
                    </div>
                    <Badge
                      variant={
                        agent.status === "Active"
                          ? "default"
                          : agent.status === "Paused"
                            ? "destructive"
                            : "secondary"
                      }
                      className="text-xs shrink-0"
                    >
                      {agent.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
