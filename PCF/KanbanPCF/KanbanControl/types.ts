export interface TaskRecord {
    taskId: string;
    taskTitle: string;
    statusName: string;
    statusColor: string;
    priorityName: string;
    priorityColor: string;
    assignedToName: string;
    dueDate: string | null;
}

export interface KanbanColumn {
    statusName: string;
    statusColor: string;
    tasks: TaskRecord[];
}

export interface KanbanBoardProps {
    columns: KanbanColumn[];
    onTaskClick: (taskId: string) => void;
    onStatusChange: (taskId: string, newStatus: string) => void;
}

export interface KanbanCardProps {
    task: TaskRecord;
    onCardClick: (taskId: string) => void;
}