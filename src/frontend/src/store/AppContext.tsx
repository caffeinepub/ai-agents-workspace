import {
  type ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import {
  type Agent,
  type AgentStatus,
  INITIAL_JOB_LISTINGS,
  type JobListing,
  type Task,
  type TaskStatus,
  loadAgents,
  loadTasks,
  saveAgents,
  saveTasks,
} from "./dataStore";

interface AppContextType {
  agents: Agent[];
  tasks: Task[];
  jobListings: JobListing[];
  updateAgentStatus: (agentId: string, status: AgentStatus) => void;
  addTask: (task: Task) => void;
  updateTaskStatus: (taskId: string, status: TaskStatus) => void;
  deleteTask: (taskId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [agents, setAgents] = useState<Agent[]>(loadAgents);
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [jobListings] = useState<JobListing[]>(INITIAL_JOB_LISTINGS);

  const updateAgentStatus = useCallback(
    (agentId: string, status: AgentStatus) => {
      setAgents((prev) => {
        const updated = prev.map((a) =>
          a.id === agentId ? { ...a, status } : a,
        );
        saveAgents(updated);
        return updated;
      });
    },
    [],
  );

  const addTask = useCallback((task: Task) => {
    setTasks((prev) => {
      const updated = [task, ...prev];
      saveTasks(updated);
      return updated;
    });
  }, []);

  const updateTaskStatus = useCallback((taskId: string, status: TaskStatus) => {
    setTasks((prev) => {
      const updated = prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              status,
              completedAt:
                status === "Completed" || status === "Submitted"
                  ? new Date().toISOString()
                  : t.completedAt,
            }
          : t,
      );
      saveTasks(updated);
      return updated;
    });
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setTasks((prev) => {
      const updated = prev.filter((t) => t.id !== taskId);
      saveTasks(updated);
      return updated;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        agents,
        tasks,
        jobListings,
        updateAgentStatus,
        addTask,
        updateTaskStatus,
        deleteTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextType {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}
