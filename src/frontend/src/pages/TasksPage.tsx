import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckSquare, Filter, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAppContext } from "../store/AppContext";
import type { TaskStatus } from "../store/dataStore";

const STATUS_STYLES: Record<TaskStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  InProgress: "bg-blue-100 text-blue-700 border-blue-200",
  Completed: "bg-green-100 text-green-700 border-green-200",
  Submitted: "bg-purple-100 text-purple-700 border-purple-200",
};

const STATUS_LABELS: Record<TaskStatus, string> = {
  Pending: "Pending",
  InProgress: "In Progress",
  Completed: "Completed",
  Submitted: "Submitted",
};

const FILTER_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "Pending" },
  { label: "In Progress", value: "InProgress" },
  { label: "Completed", value: "Completed" },
  { label: "Submitted", value: "Submitted" },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function TasksPage() {
  const { tasks, deleteTask } = useAppContext();
  const [filter, setFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const handleDelete = () => {
    if (!deleteId) return;
    deleteTask(deleteId);
    toast("Task deleted.");
    setDeleteId(null);
  };

  return (
    <div data-ocid="tasks.page" className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-1">
          <CheckSquare className="w-5 h-5 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Tasks
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {tasks.length} total tasks across all agents.
        </p>
      </motion.div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-5">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList data-ocid="tasks.filter.tab" className="h-8">
            {FILTER_OPTIONS.map((opt) => (
              <TabsTrigger
                key={opt.value}
                value={opt.value}
                className="text-xs h-7"
              >
                {opt.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {sorted.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <CheckSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No tasks found.</p>
          </div>
        ) : (
          <div className="border border-border rounded-lg overflow-hidden shadow-card">
            <Table data-ocid="tasks.table">
              <TableHeader>
                <TableRow className="bg-muted/40">
                  <TableHead className="text-xs font-semibold">
                    Task Name
                  </TableHead>
                  <TableHead className="text-xs font-semibold">Agent</TableHead>
                  <TableHead className="text-xs font-semibold">
                    Category
                  </TableHead>
                  <TableHead className="text-xs font-semibold">
                    Status
                  </TableHead>
                  <TableHead className="text-xs font-semibold text-right">
                    Earnings
                  </TableHead>
                  <TableHead className="text-xs font-semibold">
                    Started
                  </TableHead>
                  <TableHead className="text-xs font-semibold">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sorted.map((task, i) => (
                  <TableRow
                    key={task.id}
                    data-ocid={`tasks.item.${i + 1}`}
                    className="hover:bg-muted/30"
                  >
                    <TableCell className="text-xs font-medium text-foreground max-w-[200px] truncate">
                      {task.title}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {task.agentName}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {task.category}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium border ${STATUS_STYLES[task.status]}`}
                      >
                        {STATUS_LABELS[task.status]}
                      </span>
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-success text-right">
                      ${task.earnings}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {formatDate(task.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                        data-ocid={`tasks.delete_button.${i + 1}`}
                        onClick={() => setDeleteId(task.id)}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </motion.div>

      {/* Delete confirmation */}
      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this task? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="tasks.cancel_button"
              onClick={() => setDeleteId(null)}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="tasks.confirm_button"
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
