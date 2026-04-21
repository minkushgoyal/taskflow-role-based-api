import { CalendarDays, CheckCircle2, Flag, Pencil, Trash2 } from "lucide-react";

const statusColumns = [
  { key: "pending", label: "Pending" },
  { key: "in-progress", label: "In progress" },
  { key: "completed", label: "Completed" }
];

const formatDate = (value) => {
  if (!value) return "Recently";

  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(new Date(value));
};

const getDueMeta = (task) => {
  if (!task.dueDate) {
    return { label: "No due date", tone: "neutral" };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(task.dueDate);
  dueDate.setHours(0, 0, 0, 0);

  if (task.status !== "completed" && dueDate < today) {
    return { label: `Overdue ${formatDate(task.dueDate)}`, tone: "danger" };
  }

  if (dueDate.getTime() === today.getTime()) {
    return { label: "Due today", tone: "warning" };
  }

  return { label: `Due ${formatDate(task.dueDate)}`, tone: "neutral" };
};

const TaskCard = ({ task, onEdit, onDelete, onMarkCompleted, actionId }) => {
  const dueMeta = getDueMeta(task);

  return (
    <article className={`task-card priority-${task.priority || "medium"}`}>
      <div className="task-card-top">
        <div>
          <h3>{task.title}</h3>
          <small>{task.createdBy?.name ? `Created by ${task.createdBy.name}` : "Personal task"}</small>
        </div>
        <span className={`status status-${task.status}`}>{task.status}</span>
      </div>

      {task.description && <p>{task.description}</p>}

      <div className="task-meta">
        <span><CalendarDays size={15} /> {formatDate(task.createdAt)}</span>
        <span className={`due-chip due-${dueMeta.tone}`}><CalendarDays size={15} /> {dueMeta.label}</span>
        <span className={`priority-chip priority-chip-${task.priority || "medium"}`}><Flag size={15} /> {task.priority || "medium"}</span>
      </div>

      <div className="card-actions">
        {task.status !== "completed" && (
          <button
            className="complete-button icon-text-button"
            type="button"
            onClick={() => onMarkCompleted(task)}
            disabled={actionId === task._id}
          >
            <CheckCircle2 size={16} />
            {actionId === task._id ? "Updating..." : "Mark as completed"}
          </button>
        )}
        <button className="icon-text-button" type="button" onClick={() => onEdit(task)}>
          <Pencil size={16} />
          Edit
        </button>
        <button className="danger icon-text-button" type="button" onClick={() => onDelete(task)}>
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </article>
  );
};

const TaskList = ({
  tasks,
  onEdit,
  onDelete,
  onMarkCompleted,
  loading,
  filter = "all",
  searchTerm = "",
  actionId = "",
  viewMode = "list"
}) => {
  if (loading) {
    return (
      <div className="task-list">
        {[1, 2, 3].map((item) => (
          <article className="task-card skeleton-card" key={item}>
            <span />
            <strong />
            <p />
          </article>
        ))}
      </div>
    );
  }

  if (!tasks.length) {
    const emptyTitle = searchTerm
      ? "No matching tasks found"
      : `No ${filter === "all" ? "" : filter.replace("-", " ")} tasks found`;

    return (
      <div className="empty-state">
        <strong>{emptyTitle}</strong>
        <span>{searchTerm ? "Try a different keyword or clear search." : "Create a task or switch to another status filter."}</span>
      </div>
    );
  }

  if (viewMode === "kanban") {
    return (
      <div className="kanban-board">
        {statusColumns.map((column) => {
          const columnTasks = tasks.filter((task) => task.status === column.key);

          return (
            <section className="kanban-column" key={column.key}>
              <div className="kanban-column-header">
                <span>{column.label}</span>
                <strong>{columnTasks.length}</strong>
              </div>

              <div className="kanban-stack">
                {columnTasks.length ? (
                  columnTasks.map((task) => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onMarkCompleted={onMarkCompleted}
                      actionId={actionId}
                    />
                  ))
                ) : (
                  <p className="kanban-empty">No tasks</p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onMarkCompleted={onMarkCompleted}
          actionId={actionId}
        />
      ))}
    </div>
  );
};

export default TaskList;
