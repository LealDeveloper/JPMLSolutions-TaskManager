import * as React from "react";
import { KanbanCardProps } from "./types";

const priorityColors: Record<string, { bg: string; text: string; border: string }> = {
    High:   { bg: "#FEF2F2", text: "#991B1B", border: "#FECACA" },
    Medium: { bg: "#FFFBEB", text: "#92400E", border: "#FDE68A" },
    Low:    { bg: "#F0FDF4", text: "#166534", border: "#BBF7D0" },
};

const getInitials = (name: string): string => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

const isOverdue = (dueDate: string | null): boolean => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
};

const formatDate = (dueDate: string | null): string => {
    if (!dueDate) return "";
    return new Date(dueDate).toLocaleDateString("pt-PT", {
        day: "2-digit",
        month: "short",
    });
};

export const KanbanCard = ({ task, onCardClick }: KanbanCardProps): JSX.Element => {
    const overdue = isOverdue(task.dueDate);
    const priorityStyle = priorityColors[task.priorityName] ?? {
        bg: "#F9FAFB", text: "#374151", border: "#E5E7EB"
    };

    return (
        <div
            draggable
            onClick={() => onCardClick(task.taskId)}
            onDragStart={(e) => {
                e.dataTransfer.setData("taskId", task.taskId);
                e.dataTransfer.setData("sourceStatus", task.statusName);
            }}
            style={{
                background: "#FFFFFF",
                border: "0.5px solid #E2E8F0",
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "8px",
                cursor: "grab",
                userSelect: "none",
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                transition: "box-shadow 0.15s",
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
            }}
        >
            {/* Title */}
            <div style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#1E293B",
                marginBottom: "8px",
                lineHeight: "1.4",
            }}>
                {task.taskTitle}
            </div>

            {/* Priority pill */}
            {task.priorityName && (
                <div style={{
                    display: "inline-flex",
                    alignItems: "center",
                    padding: "2px 8px",
                    borderRadius: "99px",
                    fontSize: "11px",
                    fontWeight: 600,
                    marginBottom: "10px",
                    background: priorityStyle.bg,
                    color: priorityStyle.text,
                    border: `0.5px solid ${priorityStyle.border}`,
                }}>
                    {task.priorityName}
                </div>
            )}

            {/* Footer: assignee + due date */}
            <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: "8px",
            }}>
                {/* Assignee initials */}
                <div style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: "#2563EB",
                    color: "#FFFFFF",
                    fontSize: "10px",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                }}>
                    {getInitials(task.assignedToName)}
                </div>

                {/* Due date */}
                {task.dueDate && (
                    <div style={{
                        fontSize: "11px",
                        fontWeight: 500,
                        color: overdue ? "#991B1B" : "#64748B",
                        background: overdue ? "#FEF2F2" : "transparent",
                        padding: overdue ? "2px 6px" : "0",
                        borderRadius: "4px",
                    }}>
                        {overdue ? "⚠ " : ""}{formatDate(task.dueDate)}
                    </div>
                )}
            </div>
        </div>
    );
};