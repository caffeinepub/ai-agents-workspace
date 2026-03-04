import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle2, Clock, DollarSign, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAppContext } from "../store/AppContext";

function getWeekLabel(weeksAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - weeksAgo * 7);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// Generate simulated weekly earnings data
function buildWeeklyData(
  tasks: ReturnType<typeof useAppContext>["tasks"],
): { week: string; earnings: number }[] {
  const weeks = Array.from({ length: 8 }, (_, i) => ({
    week: getWeekLabel(7 - i),
    earnings: 0,
  }));

  // Fill with real data + simulated base
  const bases = [45, 120, 85, 200, 165, 240, 180, 0];
  weeks.forEach((w, i) => {
    w.earnings = bases[i] ?? 0;
  });

  // Add real completed task earnings to the last bucket
  const completedTasks = tasks.filter(
    (t) => t.status === "Completed" || t.status === "Submitted",
  );
  weeks[7].earnings = completedTasks.reduce((sum, t) => sum + t.earnings, 0);

  return weeks;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function EarningsPage() {
  const { tasks } = useAppContext();

  const completedTasks = tasks.filter(
    (t) => t.status === "Completed" || t.status === "Submitted",
  );
  const pendingTasks = tasks.filter(
    (t) => t.status === "InProgress" || t.status === "Pending",
  );

  const totalEarned = completedTasks.reduce((sum, t) => sum + t.earnings, 0);
  const pendingEarnings = pendingTasks.reduce((sum, t) => sum + t.earnings, 0);
  const totalHistorical = 1035 + totalEarned; // simulated past earnings
  const paidOut = totalHistorical - totalEarned;

  const weeklyData = buildWeeklyData(tasks);

  const summaryStats = [
    {
      label: "Total Earned",
      value: `$${totalHistorical}`,
      icon: DollarSign,
      color: "text-success",
      bg: "bg-success/10",
    },
    {
      label: "This Week",
      value: `$${completedTasks.reduce((s, t) => s + t.earnings, 0)}`,
      icon: TrendingUp,
      color: "text-primary",
      bg: "bg-primary/8",
    },
    {
      label: "Pending",
      value: `$${pendingEarnings}`,
      icon: Clock,
      color: "text-warning",
      bg: "bg-warning/10",
    },
    {
      label: "Paid Out",
      value: `$${paidOut}`,
      icon: CheckCircle2,
      color: "text-info",
      bg: "bg-info/10",
    },
  ];

  return (
    <div data-ocid="earnings.page" className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-1">
          <DollarSign className="w-5 h-5 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Earnings
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Revenue from all completed and submitted AI agent tasks.
        </p>
      </motion.div>

      {/* Big number */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <Card
          className="border-border shadow-elevated"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.5 0.22 264 / 0.08), oklch(0.55 0.18 220 / 0.06))",
          }}
        >
          <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                All-Time Earnings
              </p>
              <p className="font-display text-5xl font-bold text-foreground">
                ${totalHistorical.toLocaleString()}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {summaryStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div
                      className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center mx-auto mb-1`}
                    >
                      <Icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <p className="text-sm font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Bar chart */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-border shadow-card mb-6">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-base font-semibold text-foreground">
              Weekly Earnings (Last 8 Weeks)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48" data-ocid="earnings.chart_point">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData} barCategoryGap="35%">
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(0.9 0.01 260)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="week"
                    tick={{ fontSize: 11, fill: "oklch(0.5 0.02 260)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "oklch(0.5 0.02 260)" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${v}`}
                  />
                  <Tooltip
                    formatter={(value: number) => [`$${value}`, "Earnings"]}
                    contentStyle={{
                      fontSize: 12,
                      border: "1px solid oklch(0.9 0.01 260)",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar
                    dataKey="earnings"
                    fill="oklch(0.5 0.22 264)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Earnings table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="border-border shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base font-semibold text-foreground">
              Earnings Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {completedTasks.length === 0 ? (
              <div className="px-6 py-8 text-center text-sm text-muted-foreground">
                No completed tasks yet.
              </div>
            ) : (
              <div className="border-t border-border overflow-hidden">
                <Table data-ocid="earnings.table">
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead className="text-xs font-semibold">
                        Task
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Agent
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-right">
                        Amount
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Date
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Status
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {completedTasks.map((task, i) => (
                      <TableRow
                        key={task.id}
                        data-ocid={`earnings.item.${i + 1}`}
                        className="hover:bg-muted/30"
                      >
                        <TableCell className="text-xs font-medium text-foreground max-w-[180px] truncate">
                          {task.title}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {task.agentName}
                        </TableCell>
                        <TableCell className="text-xs font-bold text-success text-right">
                          ${task.earnings}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          {formatDate(task.completedAt ?? task.createdAt)}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
                              task.status === "Submitted"
                                ? "bg-purple-100 text-purple-700 border-purple-200"
                                : "bg-green-100 text-green-700 border-green-200"
                            }`}
                          >
                            {task.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
