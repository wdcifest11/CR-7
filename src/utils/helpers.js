export const getDaysLeft = (deadline) => {
  const today = new Date("2026-03-05");
  const d = new Date(deadline);
  return Math.ceil((d - today) / (1000 * 60 * 60 * 24));
};

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric", month: "short", year: "numeric",
  });

export const priorityConfig = {
  high:   { label: "High",   color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
  medium: { label: "Medium", color: "#F59E0B", bg: "rgba(245,158,11,0.1)" },
  low:    { label: "Low",    color: "#10B981", bg: "rgba(16,185,129,0.1)" },
};

export const statusConfig = {
  pending:     { label: "Pending",    color: "#6B7280", bg: "rgba(107,114,128,0.1)" },
  "in-progress": { label: "Dikerjakan", color: "#7C3AED", bg: "rgba(124,58,237,0.1)" },
  completed:   { label: "Selesai",    color: "#10B981", bg: "rgba(16,185,129,0.1)" },
};