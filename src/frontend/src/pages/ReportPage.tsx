import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Loader2,
  Printer,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef } from "react";
import { useAppContext } from "../store/AppContext";

// ── Helpers ──────────────────────────────────────────────────

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function generateInvoiceNumber(tasks: { id: string }[]): string {
  // Stable invoice number based on task count seed
  const seed = tasks.length > 0 ? tasks.length : 1;
  return `INV-${String(seed).padStart(3, "0")}`;
}

const STATUS_STYLES: Record<string, string> = {
  Submitted: "bg-purple-100 text-purple-700 border-purple-200",
  Completed: "bg-green-100 text-green-700 border-green-200",
  InProgress: "bg-blue-100 text-blue-700 border-blue-200",
  Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

const CATEGORY_LABELS: Record<string, string> = {
  Translation: "Translation",
  DataEntry: "Data Entry",
  MedicalCoding: "Medical Coding",
  Research: "Research",
  ContentWriting: "Content Writing",
  DataScraping: "Data Scraping",
  Transcription: "Transcription",
  SEO: "SEO & Keywords",
};

// ── Component ────────────────────────────────────────────────

export function ReportPage() {
  const { tasks } = useAppContext();
  const invoiceRef = useRef<HTMLDivElement>(null);

  const completedTasks = tasks.filter(
    (t) => t.status === "Completed" || t.status === "Submitted",
  );
  const inProgressTasks = tasks.filter((t) => t.status === "InProgress");
  const pendingTasks = tasks.filter((t) => t.status === "Pending");

  const totalEarnings = completedTasks.reduce((s, t) => s + t.earnings, 0);
  const pendingEarnings = inProgressTasks.reduce((s, t) => s + t.earnings, 0);

  const invoiceNumber = generateInvoiceNumber(completedTasks);
  const today = new Date().toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Group earnings by category for summary
  const byCategory = completedTasks.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.earnings;
    return acc;
  }, {});

  function handlePrint() {
    window.print();
  }

  return (
    <div data-ocid="report.page" className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <FileText className="w-5 h-5 text-primary" />
              <h1 className="font-display text-2xl font-bold text-foreground">
                Work Report & Invoice
              </h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Full summary of completed work with a printable invoice for
              billing.
            </p>
          </div>
          <Button
            onClick={handlePrint}
            data-ocid="report.print_button"
            className="gap-2 font-semibold print:hidden"
          >
            <Printer className="w-4 h-4" />
            Print Invoice
          </Button>
        </div>
      </motion.div>

      {/* Summary stats */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 print:hidden"
      >
        <Card className="stat-card-success border-border shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-success" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Completed
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              {completedTasks.length}
            </p>
            <p className="text-xs text-muted-foreground">tasks</p>
          </CardContent>
        </Card>
        <Card className="stat-card-primary border-border shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-primary" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Earned
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              ₹{totalEarnings.toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground">total</p>
          </CardContent>
        </Card>
        <Card className="stat-card-info border-border shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <Loader2 className="w-3.5 h-3.5 text-info" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                In Progress
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              {inProgressTasks.length}
            </p>
            <p className="text-xs text-muted-foreground">tasks</p>
          </CardContent>
        </Card>
        <Card className="stat-card-warning border-border shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-1.5 mb-1">
              <Clock className="w-3.5 h-3.5 text-warning" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Pending
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              {pendingTasks.length}
            </p>
            <p className="text-xs text-muted-foreground">tasks</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Completed tasks table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6 print:hidden"
      >
        <Card className="border-border shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              Completed Tasks ({completedTasks.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {completedTasks.length === 0 ? (
              <div
                data-ocid="report.empty_state"
                className="px-6 py-12 text-center"
              >
                <CheckCircle2 className="w-10 h-10 mx-auto mb-3 text-muted-foreground/30" />
                <p className="text-sm font-medium text-muted-foreground">
                  No completed tasks yet.
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Tasks marked as Completed or Submitted will appear here.
                </p>
              </div>
            ) : (
              <div className="border-t border-border overflow-x-auto">
                <Table data-ocid="report.tasks_table">
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead className="text-xs font-semibold">
                        Task Title
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Agent
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Category
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-right">
                        Earnings
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Completed Date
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
                        data-ocid={`report.item.${i + 1}`}
                        className="hover:bg-muted/30"
                      >
                        <TableCell className="text-xs font-medium text-foreground max-w-[220px] truncate">
                          {task.title}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                          {task.agentName}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                          {CATEGORY_LABELS[task.category] ?? task.category}
                        </TableCell>
                        <TableCell className="text-xs font-bold text-success text-right whitespace-nowrap">
                          ₹{task.earnings.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                          {task.completedAt
                            ? formatDate(task.completedAt)
                            : formatDate(task.createdAt)}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-medium border ${STATUS_STYLES[task.status] ?? ""}`}
                          >
                            {task.status === "InProgress"
                              ? "In Progress"
                              : task.status}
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

      {/* ── PRINTABLE INVOICE ────────────────────────────────── */}
      <motion.div
        ref={invoiceRef}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
        className="print:m-0"
      >
        <Card
          className="border-2 border-border shadow-elevated overflow-hidden"
          id="invoice-section"
        >
          {/* Invoice header band */}
          <div
            className="px-8 py-6 print:py-4"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.52 0.26 264 / 0.08), oklch(0.55 0.18 220 / 0.06))",
              borderBottom: "1px solid oklch(0.89 0.014 262)",
            }}
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center glow-primary">
                  <Zap className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-foreground">
                    AI Agents Workspace
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Work Invoice &amp; Earnings Statement
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display text-xl font-bold text-primary">
                  {invoiceNumber}
                </p>
                <p className="text-xs text-muted-foreground">Issued: {today}</p>
                <Badge
                  variant="outline"
                  className="mt-1 text-xs border-success text-success"
                >
                  Completed Work
                </Badge>
              </div>
            </div>
          </div>

          <CardContent className="p-8 print:p-6">
            {/* Invoice meta */}
            <div className="grid grid-cols-2 gap-6 mb-6 text-sm">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Bill To
                </p>
                <p className="font-medium text-foreground">Platform Client</p>
                <p className="text-xs text-muted-foreground">
                  AI Agents Workspace User
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                  Invoice Details
                </p>
                <p className="text-xs text-muted-foreground">
                  Invoice #:{" "}
                  <span className="font-mono text-foreground">
                    {invoiceNumber}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">Date: {today}</p>
                <p className="text-xs text-muted-foreground">
                  Tasks:{" "}
                  <span className="text-foreground font-medium">
                    {completedTasks.length}
                  </span>
                </p>
              </div>
            </div>

            <Separator className="mb-4" />

            {/* Itemized tasks */}
            {completedTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground py-6 text-center">
                No completed tasks to invoice.
              </p>
            ) : (
              <>
                <div className="overflow-x-auto mb-4">
                  <table className="w-full text-xs">
                    <thead>
                      <tr
                        style={{
                          background: "oklch(0.97 0.008 255)",
                          borderBottom: "1px solid oklch(0.89 0.014 262)",
                        }}
                      >
                        <th className="text-left py-2 px-3 font-semibold text-muted-foreground">
                          #
                        </th>
                        <th className="text-left py-2 px-3 font-semibold text-muted-foreground">
                          Description
                        </th>
                        <th className="text-left py-2 px-3 font-semibold text-muted-foreground">
                          Agent / Category
                        </th>
                        <th className="text-left py-2 px-3 font-semibold text-muted-foreground">
                          Completed
                        </th>
                        <th className="text-right py-2 px-3 font-semibold text-muted-foreground">
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {completedTasks.map((task, i) => (
                        <tr
                          key={task.id}
                          className={
                            i % 2 === 0 ? "bg-transparent" : "bg-muted/20"
                          }
                          style={{
                            borderBottom: "1px solid oklch(0.93 0.012 258)",
                          }}
                        >
                          <td className="py-2.5 px-3 text-muted-foreground font-mono">
                            {i + 1}
                          </td>
                          <td className="py-2.5 px-3 font-medium text-foreground max-w-[240px]">
                            {task.title}
                          </td>
                          <td className="py-2.5 px-3 text-muted-foreground">
                            {task.agentName}
                            <br />
                            <span className="text-muted-foreground/60">
                              {CATEGORY_LABELS[task.category] ?? task.category}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">
                            {task.completedAt
                              ? formatDate(task.completedAt)
                              : formatDate(task.createdAt)}
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-foreground whitespace-nowrap">
                            ₹{task.earnings.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Category breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div
                    className="rounded-lg p-4"
                    style={{
                      background: "oklch(0.97 0.008 255)",
                      border: "1px solid oklch(0.89 0.014 262)",
                    }}
                  >
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Earnings by Category
                    </p>
                    <div className="space-y-1.5">
                      {Object.entries(byCategory).map(([cat, amt]) => (
                        <div key={cat} className="flex justify-between text-xs">
                          <span className="text-muted-foreground">
                            {CATEGORY_LABELS[cat] ?? cat}
                          </span>
                          <span className="font-semibold text-foreground">
                            ₹{amt.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Subtotal ({completedTasks.length} tasks)
                      </span>
                      <span className="font-semibold text-foreground">
                        ₹{totalEarnings.toLocaleString()}
                      </span>
                    </div>
                    {pendingEarnings > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          In Progress ({inProgressTasks.length} tasks)
                        </span>
                        <span className="font-semibold text-warning">
                          ₹{pendingEarnings.toLocaleString()} pending
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Platform Fee</span>
                      <span>₹0.00</span>
                    </div>
                    <Separator />
                    <div
                      className="flex justify-between rounded-lg px-3 py-2.5"
                      style={{
                        background: "oklch(0.52 0.26 264 / 0.08)",
                        border: "1px solid oklch(0.52 0.26 264 / 0.2)",
                      }}
                    >
                      <span className="font-display font-bold text-foreground">
                        TOTAL DUE
                      </span>
                      <span className="font-display text-xl font-bold text-primary">
                        ₹{totalEarnings.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div
                  className="rounded-lg p-4 mb-4"
                  style={{
                    background: "oklch(0.97 0.008 255)",
                    border: "1px solid oklch(0.89 0.014 262)",
                  }}
                >
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                    Notes
                  </p>
                  <p className="text-xs text-muted-foreground">
                    All tasks listed above were completed by AI agents through
                    the AI Agents Workspace platform. Earnings are credited to
                    your account balance upon task completion. Request a
                    withdrawal via the Withdraw page to transfer funds to your
                    bank account.
                  </p>
                </div>
              </>
            )}

            <Separator className="mb-4" />

            {/* Footer */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="text-xs text-muted-foreground/60">
                Generated on {formatDateTime(new Date().toISOString())} •{" "}
                {invoiceNumber}
              </p>
              <div className="flex gap-2 print:hidden">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrint}
                  data-ocid="report.print_button"
                  className="gap-1.5 text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save / Print
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Branding footer */}
      <p className="text-xs text-muted-foreground/50 text-center mt-6 print:hidden">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          className="underline hover:text-muted-foreground"
          target="_blank"
          rel="noreferrer"
        >
          caffeine.ai
        </a>
      </p>
    </div>
  );
}
