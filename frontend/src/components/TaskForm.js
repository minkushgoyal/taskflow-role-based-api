import { CalendarDays, Check, FileText, Flag, Send, X } from "lucide-react";
import { useEffect, useState } from "react";

const initialForm = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  dueDate: ""
};

const TaskForm = ({ selectedTask, resetKey = 0, onSubmit, onCancel }) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (selectedTask) {
      setForm({
        title: selectedTask.title || "",
        description: selectedTask.description || "",
        status: selectedTask.status || "pending",
        priority: selectedTask.priority || "medium",
        dueDate: selectedTask.dueDate ? selectedTask.dueDate.slice(0, 10) : ""
      });
    } else {
      setForm(initialForm);
    }
  }, [selectedTask, resetKey]);

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
    if (!selectedTask) setForm(initialForm);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <span className="eyebrow">{selectedTask ? "Edit mode" : "New task"}</span>
        <h2><FileText size={21} /> {selectedTask ? "Update task" : "Create task"}</h2>
      </div>

      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          minLength="2"
          maxLength="120"
          placeholder="Prepare internship assignment"
          required
        />
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          maxLength="1000"
          rows="4"
          placeholder="Add details, blockers, or next steps"
        />
      </div>

      <div>
        <label htmlFor="status">Status</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option value="pending">Pending</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="form-row">
        <div>
          <label htmlFor="priority"><Flag size={15} /> Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="dueDate"><CalendarDays size={15} /> Due date</label>
          <input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
        </div>
      </div>

      <div className="form-actions">
        <button className="icon-text-button" type="submit">
          {selectedTask ? <Check size={17} /> : <Send size={17} />}
          {selectedTask ? "Update task" : "Add task"}
        </button>
        {selectedTask && (
          <button className="secondary icon-text-button" type="button" onClick={onCancel}>
            <X size={17} />
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
