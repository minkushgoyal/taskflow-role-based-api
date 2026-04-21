import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  LayoutGrid,
  Layers3,
  List,
  Plus,
  RefreshCw,
  Search,
  SlidersHorizontal,
  TimerReset,
  Zap,
  X
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Message from "../components/Message";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { createTask, deleteTask, getTasks, updateTask } from "../services/taskService";

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("list");
  const [pendingDelete, setPendingDelete] = useState(null);
  const [actionId, setActionId] = useState("");
  const [formResetKey, setFormResetKey] = useState(0);
  const formRef = useRef(null);
  const completedCount = tasks.filter((task) => task.status === "completed").length;
  const activeCount = tasks.filter((task) => task.status !== "completed").length;
  const inProgressCount = tasks.filter((task) => task.status === "in-progress").length;
  const pendingCount = tasks.filter((task) => task.status === "pending").length;
  const filteredTasks = tasks
    .filter((task) => statusFilter === "all" || task.status === statusFilter)
    .filter((task) => {
      const query = searchTerm.trim().toLowerCase();
      if (!query) return true;

      return `${task.title} ${task.description}`.toLowerCase().includes(query);
    })
    .sort((taskA, taskB) => {
      if (sortBy === "oldest") {
        return new Date(taskA.createdAt) - new Date(taskB.createdAt);
      }

      if (sortBy === "title") {
        return taskA.title.localeCompare(taskB.title);
      }

      return new Date(taskB.createdAt) - new Date(taskA.createdAt);
    });

  const loadTasks = async () => {
    setLoading(true);

    try {
      const data = await getTasks();
      setTasks(data.tasks || []);
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSubmit = async (payload) => {
    setMessage({ type: "", text: "" });

    try {
      const data = selectedTask
        ? await updateTask(selectedTask._id, payload)
        : await createTask(payload);

      setMessage({ type: "success", text: data.message });
      setSelectedTask(null);
      await loadTasks();
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;

    setMessage({ type: "", text: "" });
    setActionId(pendingDelete._id);

    try {
      const data = await deleteTask(pendingDelete._id);
      setMessage({ type: "success", text: data.message });
      setPendingDelete(null);
      await loadTasks();
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setActionId("");
    }
  };

  const handleMarkCompleted = async (task) => {
    setMessage({ type: "", text: "" });
    setActionId(task._id);

    try {
      const data = await updateTask(task._id, {
        title: task.title,
        description: task.description,
        status: "completed",
        priority: task.priority || "medium",
        dueDate: task.dueDate || ""
      });

      setMessage({ type: "success", text: data.message });
      await loadTasks();
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setActionId("");
    }
  };

  const handleNewTask = () => {
    setSelectedTask(null);
    setFormResetKey((current) => current + 1);
    requestAnimationFrame(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      formRef.current?.querySelector("#title")?.focus();
    });
  };

  return (
    <main className="dashboard">
      <section className="dashboard-header">
        <div>
          <span className="eyebrow">Workspace</span>
          <h1>Tasks</h1>
          <p>{user.role === "admin" ? "Admin view shows every task." : "Manage your personal task list."}</p>
        </div>
        <div className="header-actions">
          <button className="ghost-light-button icon-text-button" type="button" onClick={loadTasks}>
            <RefreshCw size={17} />
            Refresh
          </button>
          <span className="count-pill">{tasks.length} total</span>
        </div>
      </section>

      <Message type={message.type}>{message.text}</Message>

      <section className="stats-row">
        <div className="stat-tile stat-total">
          <span><Layers3 size={17} /> Total tasks</span>
          <strong>{tasks.length}</strong>
        </div>
        <div className="stat-tile stat-active">
          <span><Zap size={17} /> Active</span>
          <strong>{activeCount}</strong>
        </div>
        <div className="stat-tile stat-pending">
          <span><TimerReset size={17} /> Pending</span>
          <strong>{pendingCount}</strong>
        </div>
        <div className="stat-tile stat-progress">
          <span><Clock3 size={17} /> In progress</span>
          <strong>{inProgressCount}</strong>
        </div>
        <div className="stat-tile stat-completed">
          <span><CheckCircle2 size={17} /> Completed</span>
          <strong>{completedCount}</strong>
        </div>
      </section>

      <section className="dashboard-grid">
        <div ref={formRef}>
          <TaskForm
            selectedTask={selectedTask}
            resetKey={formResetKey}
            onSubmit={handleSubmit}
            onCancel={() => setSelectedTask(null)}
          />
        </div>
        <section className="task-board">
          <div className="board-toolbar">
            <div>
              <span className="eyebrow">Task board</span>
              <h2>Current workload</h2>
              <p>{filteredTasks.length} shown from {tasks.length} tasks</p>
            </div>
            <div className="board-actions">
              <div className="view-toggle" aria-label="Switch task view">
                <button
                  className={viewMode === "list" ? "active" : ""}
                  type="button"
                  onClick={() => setViewMode("list")}
                >
                  <List size={16} />
                  List
                </button>
                <button
                  className={viewMode === "kanban" ? "active" : ""}
                  type="button"
                  onClick={() => setViewMode("kanban")}
                >
                  <LayoutGrid size={16} />
                  Board
                </button>
              </div>
              <button className="ghost-light-button icon-text-button" type="button" onClick={handleNewTask}>
                <Plus size={17} />
                New
              </button>
            </div>
          </div>
          <div className="board-controls">
            <div className="search-field">
              <Search size={18} />
              <input
                aria-label="Search tasks"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search title or description"
              />
              {searchTerm && (
                <button type="button" onClick={() => setSearchTerm("")} aria-label="Clear search">
                  <X size={15} />
                </button>
              )}
            </div>
            <div className="sort-field">
              <SlidersHorizontal size={18} />
              <select aria-label="Sort tasks" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A-Z</option>
              </select>
            </div>
          </div>
          <div className="filter-tabs" aria-label="Filter tasks by status">
            <button className={statusFilter === "all" ? "active" : ""} type="button" onClick={() => setStatusFilter("all")}>
              All
            </button>
            <button className={statusFilter === "pending" ? "active" : ""} type="button" onClick={() => setStatusFilter("pending")}>
              Pending
            </button>
            <button className={statusFilter === "in-progress" ? "active" : ""} type="button" onClick={() => setStatusFilter("in-progress")}>
              In progress
            </button>
            <button className={statusFilter === "completed" ? "active" : ""} type="button" onClick={() => setStatusFilter("completed")}>
              Completed
            </button>
          </div>
          <TaskList
            tasks={filteredTasks}
            loading={loading}
            onEdit={setSelectedTask}
            onDelete={setPendingDelete}
            onMarkCompleted={handleMarkCompleted}
            filter={statusFilter}
            searchTerm={searchTerm}
            actionId={actionId}
            viewMode={viewMode}
          />
        </section>
      </section>

      {pendingDelete && (
        <div className="modal-backdrop" role="presentation">
          <section className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="delete-title">
            <div className="confirm-icon"><AlertTriangle size={22} /></div>
            <h2 id="delete-title">Delete this task?</h2>
            <p>"{pendingDelete.title}" will be permanently removed from your workspace.</p>
            <div className="dialog-actions">
              <button className="ghost-light-button" type="button" onClick={() => setPendingDelete(null)} disabled={Boolean(actionId)}>
                Cancel
              </button>
              <button className="danger" type="button" onClick={confirmDelete} disabled={Boolean(actionId)}>
                {actionId ? "Deleting..." : "Delete task"}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
};

export default Dashboard;
