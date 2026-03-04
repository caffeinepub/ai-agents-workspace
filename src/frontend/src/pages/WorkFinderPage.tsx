import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clock, DollarSign, ExternalLink, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAppContext } from "../store/AppContext";
import type { AgentType, JobListing } from "../store/dataStore";

const FILTER_TABS: { label: string; value: string }[] = [
  { label: "All", value: "all" },
  { label: "Translation", value: "Translation" },
  { label: "Data Entry", value: "DataEntry" },
  { label: "Medical Coding", value: "MedicalCoding" },
  { label: "Research", value: "Research" },
  { label: "Content", value: "ContentWriting" },
  { label: "Scraping", value: "DataScraping" },
  { label: "Transcription", value: "Transcription" },
  { label: "SEO", value: "SEO" },
];

const CATEGORY_COLORS: Record<AgentType, string> = {
  Translation: "bg-blue-100 text-blue-700",
  DataEntry: "bg-indigo-100 text-indigo-700",
  MedicalCoding: "bg-red-100 text-red-700",
  Research: "bg-violet-100 text-violet-700",
  ContentWriting: "bg-pink-100 text-pink-700",
  DataScraping: "bg-cyan-100 text-cyan-700",
  Transcription: "bg-orange-100 text-orange-700",
  SEO: "bg-emerald-100 text-emerald-700",
};

const PLATFORM_COLORS: Record<string, string> = {
  Upwork: "text-green-700",
  Fiverr: "text-emerald-600",
  Direct: "text-blue-600",
  Freelancer: "text-orange-600",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export function WorkFinderPage() {
  const { agents, addTask } = useAppContext();
  const [filter, setFilter] = useState("all");
  const [assignJob, setAssignJob] = useState<JobListing | null>(null);
  const [selectedAgentId, setSelectedAgentId] = useState<string>("");

  const activeAgents = agents.filter((a) => a.status === "Active");
  const allJobs: JobListing[] = useAppContext().jobListings;

  const filteredJobs =
    filter === "all" ? allJobs : allJobs.filter((j) => j.category === filter);

  const handleAssign = () => {
    if (!assignJob || !selectedAgentId) return;
    const agent = agents.find((a) => a.id === selectedAgentId);
    if (!agent) return;

    addTask({
      id: `task-${Date.now()}`,
      agentId: agent.id,
      agentName: agent.name,
      title: assignJob.title,
      category: assignJob.category,
      status: "InProgress",
      earnings: assignJob.estimatedEarnings,
      workflowStep: "Find",
      createdAt: new Date().toISOString(),
    });

    toast.success(
      `"${assignJob.title}" assigned to ${agent.name}. Workflow started!`,
    );
    setAssignJob(null);
    setSelectedAgentId("");
  };

  return (
    <div data-ocid="workfinder.page" className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-1">
          <Search className="w-5 h-5 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Work Finder
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {allJobs.length} jobs available across {activeAgents.length} active
          agents.
        </p>
      </motion.div>

      {/* Filter tabs */}
      <Tabs value={filter} onValueChange={setFilter} className="mb-5">
        <TabsList
          data-ocid="workfinder.tab"
          className="flex flex-wrap h-auto gap-1 bg-muted/60 p-1"
        >
          {FILTER_TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="text-xs">
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Job listings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filteredJobs.map((job, i) => (
          <motion.div
            key={job.id}
            data-ocid={`workfinder.item.${i + 1}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
          >
            <Card className="border-border shadow-card card-hover">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground leading-tight truncate">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${CATEGORY_COLORS[job.category]}`}
                      >
                        {job.category}
                      </span>
                      <span
                        className={`text-xs font-medium flex items-center gap-0.5 ${PLATFORM_COLORS[job.platform] ?? "text-muted-foreground"}`}
                      >
                        <ExternalLink className="w-2.5 h-2.5" />
                        {job.platform}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="flex items-center gap-1 text-success font-bold text-sm">
                      <DollarSign className="w-3.5 h-3.5" />
                      {job.estimatedEarnings}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                  {job.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {timeAgo(job.postedAt)}
                  </div>
                  <Button
                    size="sm"
                    className="text-xs h-7 px-3"
                    data-ocid={`workfinder.assign_button.${i + 1}`}
                    onClick={() => {
                      setAssignJob(job);
                      setSelectedAgentId(
                        activeAgents.find((a) => a.type === job.category)?.id ??
                          activeAgents[0]?.id ??
                          "",
                      );
                    }}
                  >
                    Assign to Agent
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Assign modal */}
      <Dialog
        open={!!assignJob}
        onOpenChange={(open) => {
          if (!open) {
            setAssignJob(null);
            setSelectedAgentId("");
          }
        }}
      >
        <DialogContent
          data-ocid="workfinder.assign_modal.dialog"
          className="max-w-md"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-base">
              Assign Job to Agent
            </DialogTitle>
          </DialogHeader>

          {assignJob && (
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-3">
                <p className="text-sm font-medium text-foreground">
                  {assignJob.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className="text-xs">
                    {assignJob.category}
                  </Badge>
                  <span className="text-xs text-success font-semibold">
                    ${assignJob.estimatedEarnings}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-foreground mb-2">
                  Select Agent
                </p>
                {agents.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No agents available. Activate an agent first.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {agents.map((agent) => (
                      <label
                        key={agent.id}
                        className={`flex items-center gap-3 p-2.5 rounded-lg border cursor-pointer transition-colors ${
                          selectedAgentId === agent.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:bg-muted/50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="agent"
                          value={agent.id}
                          checked={selectedAgentId === agent.id}
                          onChange={() => setSelectedAgentId(agent.id)}
                          className="text-primary"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">
                            {agent.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {agent.status} · {agent.tasksCompleted} tasks done
                          </p>
                        </div>
                        {agent.status === "Active" && (
                          <span className="text-xs text-success font-medium">
                            ● Active
                          </span>
                        )}
                      </label>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              data-ocid="workfinder.cancel_button"
              onClick={() => {
                setAssignJob(null);
                setSelectedAgentId("");
              }}
            >
              Cancel
            </Button>
            <Button
              data-ocid="workfinder.confirm_button"
              onClick={handleAssign}
              disabled={!selectedAgentId}
            >
              Assign & Start
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
