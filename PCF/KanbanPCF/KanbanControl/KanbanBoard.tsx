import * as React from "react";
import { KanbanBoardProps } from "./types";
import { KanbanCard } from "./KanbanCard";

interface KanbanBoardState {
    dragOverStatus: string | null;
}

export class KanbanBoard extends React.Component<KanbanBoardProps, KanbanBoardState> {
    constructor(props: KanbanBoardProps) {
        super(props);
        this.state = { dragOverStatus: null };
    }

    private handleDragOver = (e: React.DragEvent<HTMLDivElement>, statusName: string): void => {
        e.preventDefault();
        this.setState({ dragOverStatus: statusName });
    };

    private handleDragLeave = (): void => {
        this.setState({ dragOverStatus: null });
    };

    private handleDrop = (e: React.DragEvent<HTMLDivElement>, targetStatus: string): void => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData("taskId");
        const sourceStatus = e.dataTransfer.getData("sourceStatus");
        if (taskId && sourceStatus !== targetStatus) {
            this.props.onStatusChange(taskId, targetStatus);
        }
        this.setState({ dragOverStatus: null });
    };

    public render(): React.ReactElement {
        const { columns, onTaskClick } = this.props;
        const { dragOverStatus } = this.state;

        return (
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "12px",
                padding: "16px",
                overflowX: "auto",
                height: "100%",
                boxSizing: "border-box",
                fontFamily: "'Segoe UI', sans-serif",
            }}>
                {columns.map((column) => {
                    const isDragOver = dragOverStatus === column.statusName;

                    return (
                        <div
                            key={column.statusName}
                            onDragOver={(e) => this.handleDragOver(e, column.statusName)}
                            onDragLeave={this.handleDragLeave}
                            onDrop={(e) => this.handleDrop(e, column.statusName)}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                minWidth: "240px",
                                maxWidth: "280px",
                                flex: "1",
                                background: isDragOver ? "#EFF6FF" : "#F1F5F9",
                                border: isDragOver ? "1.5px dashed #2563EB" : "0.5px solid #E2E8F0",
                                borderRadius: "10px",
                                padding: "12px",
                                transition: "background 0.15s, border 0.15s",
                            }}
                        >
                            {/* Column header */}
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: "12px",
                            }}>
                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                }}>
                                    <div style={{
                                        width: "10px",
                                        height: "10px",
                                        borderRadius: "50%",
                                        background: column.statusColor || "#94A3B8",
                                        flexShrink: 0,
                                    }} />
                                    <span style={{
                                        fontSize: "13px",
                                        fontWeight: 600,
                                        color: "#1E293B",
                                    }}>
                                        {column.statusName}
                                    </span>
                                </div>

                                <div style={{
                                    background: "#E2E8F0",
                                    color: "#475569",
                                    borderRadius: "99px",
                                    fontSize: "11px",
                                    fontWeight: 600,
                                    padding: "2px 8px",
                                    minWidth: "20px",
                                    textAlign: "center",
                                }}>
                                    {column.tasks.length}
                                </div>
                            </div>

                            {/* Cards */}
                            <div style={{
                                flex: 1,
                                overflowY: "auto",
                                minHeight: "80px",
                            }}>
                                {column.tasks.length === 0 ? (
                                    <div style={{
                                        textAlign: "center",
                                        color: "#94A3B8",
                                        fontSize: "12px",
                                        paddingTop: "24px",
                                    }}>
                                        No tasks
                                    </div>
                                ) : (
                                    column.tasks.map((task) => (
                                        <KanbanCard
                                            key={task.taskId}
                                            task={task}
                                            onCardClick={onTaskClick}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    }
}