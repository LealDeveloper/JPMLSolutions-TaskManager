import { IInputs, IOutputs } from "./generated/ManifestTypes";
import { KanbanBoard } from "./KanbanBoard";
import { KanbanColumn, TaskRecord } from "./types";
import * as React from "react";

export class KanbanControl implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private selectedTaskId = "";

    constructor() {
        // PCF required constructor
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        context.mode.trackContainerResize(true);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        const json = context.parameters.tasksJson.raw ?? "[]";
        let allTasks: Record<string, string>[] = [];

        try {
            allTasks = JSON.parse(json) as Record<string, string>[];
        } catch {
            allTasks = [];
        }

        const columns = this.buildColumnsFromJson(allTasks);

        return React.createElement(KanbanBoard, {
            columns,
            onTaskClick: (taskId: string) => {
                this.selectedTaskId = taskId;
                this.notifyOutputChanged();
            },
            onStatusChange: (taskId: string, newStatus: string) => {
                void taskId;
                void newStatus;
            },
        });
    }

    private buildColumnsFromJson(tasks: Record<string, string>[]): KanbanColumn[] {
    const columnMap: Record<string, KanbanColumn> = {};

    tasks.forEach((t) => {
        const statusName = t.StatusName || "No Status";

        const task: TaskRecord = {
            taskId:         t.TaskId || "",
            taskTitle:      t.TaskTitle || "",
            statusName:     statusName,
            statusColor:    t.StatusColor || "",
            priorityName:   t.PriorityName || "",
            priorityColor:  t.PriorityColor || "",
            assignedToName: t.AssignedToName || "",
            dueDate:        t.DueDate || null,
        };

        if (!columnMap[statusName]) {
            columnMap[statusName] = {
                statusName:  statusName,
                statusColor: t.StatusColor || "",
                tasks:       [],
            };
        }

        columnMap[statusName].tasks.push(task);
    });

    return Object.values(columnMap);
}

    public getOutputs(): IOutputs {
        return {
            selectedTaskId: this.selectedTaskId,
        };
    }

    public destroy(): void {
        // Cleanup if needed
    }
}