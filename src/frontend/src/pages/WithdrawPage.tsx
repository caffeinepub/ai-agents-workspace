import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  AlertCircle,
  BanknoteIcon,
  Building2,
  CheckCircle2,
  CircleDollarSign,
  CreditCard,
  Hash,
  Landmark,
  MapPin,
  RefreshCw,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAppContext } from "../store/AppContext";

// ── Types ────────────────────────────────────────────────────

interface WithdrawalForm {
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  swiftCode: string;
  branchName: string;
  amount: string;
}

type WithdrawalStatus = "pending" | "approved" | "rejected";

interface WithdrawalRecord {
  id: string;
  accountHolderName: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  swiftCode: string;
  branchName: string;
  amount: number;
  status: WithdrawalStatus;
  requestedAt: string;
}

// ── localStorage helpers ─────────────────────────────────────

const WITHDRAWALS_KEY = "aiworkspace_withdrawals";

function loadWithdrawals(): WithdrawalRecord[] {
  try {
    const stored = localStorage.getItem(WITHDRAWALS_KEY);
    if (stored) return JSON.parse(stored) as WithdrawalRecord[];
  } catch {}
  return [];
}

function saveWithdrawals(records: WithdrawalRecord[]): void {
  localStorage.setItem(WITHDRAWALS_KEY, JSON.stringify(records));
}

// ── Status helpers ───────────────────────────────────────────

const STATUS_CONFIG: Record<
  WithdrawalStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Pending",
    className:
      "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  approved: {
    label: "Approved",
    className:
      "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/30 dark:text-green-400",
  },
  rejected: {
    label: "Rejected",
    className:
      "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/30 dark:text-red-400",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function maskAccount(accountNumber: string) {
  if (accountNumber.length <= 4) return accountNumber;
  return "•".repeat(accountNumber.length - 4) + accountNumber.slice(-4);
}

// ── Form Field component ─────────────────────────────────────

interface FieldProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
  required?: boolean;
  "data-ocid"?: string;
  hint?: string;
}

function FormField({
  id,
  label,
  icon,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  hint,
  ...props
}: FieldProps) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5"
      >
        {icon}
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        autoComplete="off"
        className="h-9 text-sm font-mono"
        {...props}
      />
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────

const EMPTY_FORM: WithdrawalForm = {
  accountHolderName: "",
  bankName: "",
  accountNumber: "",
  ifscCode: "",
  swiftCode: "",
  branchName: "",
  amount: "",
};

export function WithdrawPage() {
  const { tasks } = useAppContext();

  // Compute available balance from completed/submitted tasks
  const completedTasks = tasks.filter(
    (t) => t.status === "Completed" || t.status === "Submitted",
  );
  const totalEarned = completedTasks.reduce((s, t) => s + t.earnings, 0);

  const [withdrawals, setWithdrawals] =
    useState<WithdrawalRecord[]>(loadWithdrawals);
  const [form, setForm] = useState<WithdrawalForm>(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState("");

  const totalWithdrawn = withdrawals
    .filter((w) => w.status === "approved")
    .reduce((s, w) => s + w.amount, 0);
  const pendingWithdrawal = withdrawals
    .filter((w) => w.status === "pending")
    .reduce((s, w) => s + w.amount, 0);
  const availableBalance = Math.max(
    0,
    totalEarned - totalWithdrawn - pendingWithdrawal,
  );

  function setField(key: keyof WithdrawalForm) {
    return (value: string) => setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitState("idle");
    setErrorMsg("");

    const amount = Number.parseFloat(form.amount);
    if (Number.isNaN(amount) || amount < 100) {
      setSubmitState("error");
      setErrorMsg("Minimum withdrawal amount is ₹100.");
      return;
    }
    if (amount > availableBalance) {
      setSubmitState("error");
      setErrorMsg(
        `Insufficient balance. Available: ₹${availableBalance.toFixed(2)}`,
      );
      return;
    }
    if (!form.accountHolderName.trim()) {
      setSubmitState("error");
      setErrorMsg("Account holder name is required.");
      return;
    }
    if (!form.ifscCode.trim() && !form.swiftCode.trim()) {
      setSubmitState("error");
      setErrorMsg("At least one of IFSC Code or SWIFT Code is required.");
      return;
    }

    setIsSubmitting(true);
    // Simulate async submission
    await new Promise((res) => setTimeout(res, 900));

    const record: WithdrawalRecord = {
      id: `wd-${Date.now()}`,
      accountHolderName: form.accountHolderName.trim(),
      bankName: form.bankName.trim(),
      accountNumber: form.accountNumber.trim(),
      ifscCode: form.ifscCode.trim().toUpperCase(),
      swiftCode: form.swiftCode.trim().toUpperCase(),
      branchName: form.branchName.trim(),
      amount,
      status: "pending",
      requestedAt: new Date().toISOString(),
    };

    const updated = [record, ...withdrawals];
    saveWithdrawals(updated);
    setWithdrawals(updated);
    setForm(EMPTY_FORM);
    setSubmitState("success");
    setIsSubmitting(false);
    toast.success("Withdrawal request submitted successfully!");
  }

  return (
    <div data-ocid="withdraw.page" className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-2 mb-1">
          <BanknoteIcon className="w-5 h-5 text-primary" />
          <h1 className="font-display text-2xl font-bold text-foreground">
            Money Withdrawal
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Request a payout from your AI agents earnings directly to your bank
          account.
        </p>
      </motion.div>

      {/* Balance overview */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6"
      >
        <Card className="stat-card-success border-border shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <CircleDollarSign className="w-4 h-4 text-success" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Total Earned
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              ₹{totalEarned.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="stat-card-primary border-border shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Landmark className="w-4 h-4 text-primary" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Available Balance
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              ₹{availableBalance.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card className="stat-card-warning border-border shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <RefreshCw className="w-4 h-4 text-warning" />
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Pending Payout
              </p>
            </div>
            <p className="font-display text-2xl font-bold text-foreground">
              ₹{pendingWithdrawal.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Withdrawal form */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <Card className="border-border shadow-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary" />
              Bank Transfer Request
            </CardTitle>
            <CardDescription className="text-xs">
              Enter your bank details to request a payout. Processing takes 2–5
              business days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              data-ocid="withdraw.form"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Account holder info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="accountHolderName"
                  label="Account Holder Name"
                  icon={<User className="w-3 h-3" />}
                  value={form.accountHolderName}
                  onChange={setField("accountHolderName")}
                  placeholder="e.g. Krishna Sankar R"
                  required
                  data-ocid="withdraw.account_holder_input"
                />
                <FormField
                  id="bankName"
                  label="Bank Name"
                  icon={<Building2 className="w-3 h-3" />}
                  value={form.bankName}
                  onChange={setField("bankName")}
                  placeholder="e.g. IDFC FIRST Bank"
                  required
                  data-ocid="withdraw.bank_name_input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="accountNumber"
                  label="Account Number"
                  icon={<Hash className="w-3 h-3" />}
                  value={form.accountNumber}
                  onChange={setField("accountNumber")}
                  placeholder="e.g. 10209338631"
                  required
                  data-ocid="withdraw.account_number_input"
                />
                <FormField
                  id="branchName"
                  label="Branch Name"
                  icon={<MapPin className="w-3 h-3" />}
                  value={form.branchName}
                  onChange={setField("branchName")}
                  placeholder="e.g. Thiruvananthapuram Branch"
                  data-ocid="withdraw.branch_input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="ifscCode"
                  label="IFSC Code"
                  icon={<Hash className="w-3 h-3" />}
                  value={form.ifscCode}
                  onChange={setField("ifscCode")}
                  placeholder="e.g. IDFB0080693"
                  hint="Required for domestic NEFT/RTGS transfers"
                  data-ocid="withdraw.ifsc_input"
                />
                <FormField
                  id="swiftCode"
                  label="SWIFT / BIC Code"
                  icon={<Hash className="w-3 h-3" />}
                  value={form.swiftCode}
                  onChange={setField("swiftCode")}
                  placeholder="e.g. IDFBINBBMUM"
                  hint="Required for international wire transfers"
                  data-ocid="withdraw.swift_input"
                />
              </div>

              <Separator />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <FormField
                  id="amount"
                  label="Amount to Withdraw (₹)"
                  icon={<BanknoteIcon className="w-3 h-3" />}
                  type="number"
                  value={form.amount}
                  onChange={setField("amount")}
                  placeholder="Minimum ₹100"
                  required
                  hint={`Available balance: ₹${availableBalance.toLocaleString()}`}
                  data-ocid="withdraw.amount_input"
                />
                <div className="flex flex-col gap-2">
                  {/* Status feedback */}
                  {submitState === "error" && (
                    <div
                      data-ocid="withdraw.error_state"
                      className="flex items-center gap-2 p-2.5 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errorMsg}
                    </div>
                  )}
                  {submitState === "success" && (
                    <div
                      data-ocid="withdraw.success_state"
                      className="flex items-center gap-2 p-2.5 rounded-lg bg-success/10 border border-success/20 text-success text-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      Request submitted! Check history below.
                    </div>
                  )}
                  <Button
                    type="submit"
                    data-ocid="withdraw.submit_button"
                    disabled={isSubmitting}
                    className="w-full h-10 font-semibold bg-primary text-primary-foreground hover:opacity-90"
                  >
                    {isSubmitting ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      <>
                        <BanknoteIcon className="w-4 h-4 mr-2" />
                        Request Withdrawal
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>

      {/* Withdrawal history */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="border-border shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base font-semibold text-foreground flex items-center gap-2">
              <Landmark className="w-4 h-4 text-primary" />
              Withdrawal History
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {withdrawals.length === 0 ? (
              <div
                data-ocid="withdraw.empty_state"
                className="px-6 py-12 text-center"
              >
                <BanknoteIcon className="w-10 h-10 mx-auto mb-3 text-muted-foreground/30" />
                <p className="text-sm font-medium text-muted-foreground">
                  No withdrawal requests yet.
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Complete tasks and submit your first payout request above.
                </p>
              </div>
            ) : (
              <div className="border-t border-border overflow-x-auto">
                <Table data-ocid="withdraw.history_table">
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead className="text-xs font-semibold">
                        Date
                      </TableHead>
                      <TableHead className="text-xs font-semibold text-right">
                        Amount
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Bank
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Account
                      </TableHead>
                      <TableHead className="text-xs font-semibold">
                        Status
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {withdrawals.map((wd, i) => {
                      const cfg = STATUS_CONFIG[wd.status];
                      return (
                        <TableRow
                          key={wd.id}
                          data-ocid={`withdraw.item.${i + 1}`}
                          className="hover:bg-muted/30"
                        >
                          <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDate(wd.requestedAt)}
                          </TableCell>
                          <TableCell className="text-xs font-bold text-foreground text-right">
                            ₹{wd.amount.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-xs text-muted-foreground">
                            {wd.bankName || "—"}
                          </TableCell>
                          <TableCell className="text-xs font-mono text-muted-foreground">
                            {wd.accountNumber
                              ? maskAccount(wd.accountNumber)
                              : "—"}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`text-xs px-2 py-0.5 rounded-full font-medium border ${cfg.className}`}
                            >
                              {cfg.label}
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground/60 mt-3 text-center">
          Withdrawal requests are processed manually. Actual bank transfers may
          take 2–5 business days. Minimum payout is ₹100.
        </p>
      </motion.div>
    </div>
  );
}
