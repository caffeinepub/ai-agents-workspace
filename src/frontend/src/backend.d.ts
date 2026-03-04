import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface EarningsSummary {
    total: bigint;
    pending: bigint;
    completed: bigint;
}
export interface Agent {
    id: bigint;
    status: AgentStatus;
    tools: Array<string>;
    owner: Principal;
    name: string;
    createdAt: bigint;
    agentType: AgentType;
    description: string;
}
export interface Task {
    id: bigint;
    status: TaskStatus;
    completedAt?: bigint;
    title: string;
    owner: Principal;
    createdAt: bigint;
    agentName: string;
    agentId: bigint;
    earnings: bigint;
    category: JobCategory;
    workflowStep: WorkflowStep;
}
export interface JobListing {
    id: bigint;
    title: string;
    postedAt: bigint;
    estimatedEarnings: bigint;
    isAvailable: boolean;
    description: string;
    platform: string;
    category: JobCategory;
}
export interface WithdrawalRequestInput {
    swiftCode: string;
    ifscCode: string;
    accountHolderName: string;
    bankName: string;
    accountNumber: string;
    branchName: string;
    amount: bigint;
}
export interface WithdrawalRequest {
    id: bigint;
    status: WithdrawalStatus;
    swiftCode: string;
    ifscCode: string;
    owner: Principal;
    accountHolderName: string;
    bankName: string;
    processedAt?: bigint;
    accountNumber: string;
    branchName: string;
    amount: bigint;
    requestedAt: bigint;
}
export interface UserProfile {
    name: string;
}
export enum AgentStatus {
    active = "active",
    idle = "idle",
    paused = "paused"
}
export enum JobCategory {
    seo = "seo",
    contentWriting = "contentWriting",
    research = "research",
    transcription = "transcription",
    translation = "translation",
    medicalCoding = "medicalCoding",
    dataEntry = "dataEntry",
    dataScraping = "dataScraping"
}
export enum TaskStatus {
    submitted = "submitted",
    pending = "pending",
    completed = "completed",
    inProgress = "inProgress"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum WithdrawalStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum WorkflowStep {
    review = "review",
    find = "find",
    submit = "submit",
    process = "process"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAgent(name: string, agentType: AgentType, description: string, tools: Array<string>): Promise<Agent>;
    createJobListing(title: string, description: string, category: JobCategory, estimatedEarnings: bigint, platform: string): Promise<JobListing>;
    createTask(agentId: bigint, agentName: string, title: string, category: JobCategory, earnings: bigint): Promise<Task>;
    deleteAgent(id: bigint): Promise<boolean>;
    getAllWithdrawals(): Promise<Array<WithdrawalRequest>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getJobListings(): Promise<Array<JobListing>>;
    getJobListingsByCategory(category: JobCategory): Promise<Array<JobListing>>;
    getMyAgents(): Promise<Array<Agent>>;
    getMyEarnings(): Promise<EarningsSummary>;
    getMyTasks(): Promise<Array<Task>>;
    getMyWithdrawals(): Promise<Array<WithdrawalRequest>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    requestWithdrawal(request: WithdrawalRequestInput): Promise<WithdrawalRequest>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateAgentStatus(id: bigint, status: AgentStatus): Promise<Agent | null>;
    updateJobListingAvailability(id: bigint, isAvailable: boolean): Promise<JobListing | null>;
    updateTaskStatus(id: bigint, status: TaskStatus, workflowStep: WorkflowStep): Promise<Task | null>;
    updateWithdrawalStatus(id: bigint, status: WithdrawalStatus): Promise<WithdrawalRequest | null>;
}
