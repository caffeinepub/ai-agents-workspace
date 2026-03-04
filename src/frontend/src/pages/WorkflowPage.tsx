import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  CheckCircle2,
  Circle,
  Cpu,
  Eye,
  GitBranch,
  Loader2,
  Search,
  Send,
} from "lucide-react";
import { motion } from "motion/react";
import { useAppContext } from "../store/AppContext";
import type { WorkflowStep } from "../store/dataStore";

const WORKFLOW_STEPS: {
  id: WorkflowStep;
  label: string;
  description: string;
  icon: React.ElementType;
}[] = [
  {
    id: "Find",
    label: "Find Work",
    description: "Agent scans platforms for matching jobs",
    icon: Search,
  },
  {
    id: "Process",
    label: "Process",
    description: "Agent runs AI tools to complete the task",
    icon: Cpu,
  },
  {
    id: "Review",
    label: "Review",
    description: "Quality check before submission",
    icon: Eye,
  },
  {
    id: "Submit",
    label: "Submit",
    description: "Sends completed work to client",
    icon: Send,
  },
];

const STEP_ORDER: WorkflowStep[] = ["Find", "Process", "Review", "Submit"];

function getStepIndex(step: WorkflowStep): number {
  return STEP_ORDER.indexOf(step);
}

function getProgressPercent(step: WorkflowStep, status: string): number {
  if (status === "Submitted") return 100;
  if (status === "Completed") return 100;
  const idx = getStepIndex(step);
  return Math.round(((idx + 0.5) / STEP_ORDER.length) * 100);
}

const STATUS_BADGE: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  InProgress: "bg-blue-100 text-blue-700",
  Completed: "bg-green-100 text-green-700",
  Submitted: "bg-purple-100 text-purple-700",
};

export function WorkflowPage() {
  const { tasks } = useAppContext();
  const activeTasks = tasks.filter(
    (t) => t.status === "InProgress" || t.status === "Pending",
  );

  return (
    <div data-ocid="workflow.page" className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-1">
          <GitBranch className="w-5 h-5 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Workflow
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {activeTasks.length} active task{activeTasks.length !== 1 ? "s" : ""}{" "}
          in progress.
        </p>
      </motion.div>

      {/* Workflow legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-border shadow-card mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-sm font-semibold text-foreground">
              Workflow Stages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {WORKFLOW_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    data-ocid={`workflow.step.${i + 1}`}
                    className="flex flex-col items-center text-center gap-2"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        {step.label}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {step.description}
                      </p>
                    </div>
                    {i < WORKFLOW_STEPS.length - 1 && (
                      <div className="hidden md:block absolute" />
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Active task workflows */}
      {activeTasks.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <GitBranch className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">No active workflows.</p>
          <p className="text-xs mt-1">
            Assign a job in Work Finder to start a workflow.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeTasks.map((task, i) => {
            const currentStepIdx = getStepIndex(task.workflowStep);
            const progress = getProgressPercent(task.workflowStep, task.status);

            return (
              <motion.div
                key={task.id}
                data-ocid={`workflow.item.${i + 1}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Card className="border-border shadow-card">
                  <CardContent className="p-5">
                    {/* Task header */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-foreground leading-tight">
                          {task.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {task.agentName} ·{" "}
                          <span className="font-medium text-success">
                            ${task.earnings}
                          </span>
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_BADGE[task.status]}`}
                      >
                        {task.status === "InProgress"
                          ? "In Progress"
                          : task.status}
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-1.5" />
                    </div>

                    {/* Steps */}
                    <div className="flex items-center gap-1">
                      {WORKFLOW_STEPS.map((step, si) => {
                        const isCompleted = si < currentStepIdx;
                        const isActive = si === currentStepIdx;

                        return (
                          <div
                            key={step.id}
                            className="flex items-center flex-1"
                          >
                            <div className="flex flex-col items-center flex-1">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                                  isCompleted
                                    ? "bg-success/20 text-success"
                                    : isActive
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4" />
                                ) : isActive ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Circle className="w-4 h-4" />
                                )}
                              </div>
                              <p
                                className={`text-xs mt-1 font-medium text-center ${
                                  isActive
                                    ? "text-primary"
                                    : isCompleted
                                      ? "text-success"
                                      : "text-muted-foreground"
                                }`}
                              >
                                {step.label}
                              </p>
                            </div>
                            {si < WORKFLOW_STEPS.length - 1 && (
                              <div
                                className={`h-0.5 flex-1 mt-[-16px] ${
                                  si < currentStepIdx
                                    ? "bg-success/40"
                                    : "bg-border"
                                }`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* AI Tools running */}
                    {task.status === "InProgress" && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <p className="text-xs text-muted-foreground">
                          <Badge variant="secondary" className="text-xs mr-1">
                            AI
                          </Badge>
                          Running:{" "}
                          {WORKFLOW_STEPS[currentStepIdx]?.description ??
                            "Processing"}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
