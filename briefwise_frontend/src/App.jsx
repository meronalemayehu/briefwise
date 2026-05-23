import { useEffect, useState } from "react";
import "./App.css";

const API_BASE = "http://127.0.0.1:8000/api";

function App() {
  const [title, setTitle] = useState("");
  const [sourceType, setSourceType] = useState("Meeting Notes");
  const [rawText, setRawText] = useState("");
  const [actionItems, setActionItems] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
const [editForm, setEditForm] = useState({
  task: "",
  owner: "",
  due_date: "",
  priority: "Medium",
});

  const fetchDocuments = () => {
    fetch(`${API_BASE}/documents/`)
      .then((res) => res.json())
      .then(setDocuments)
      .catch(console.error);
  };

  const fetchActionItems = () => {
    fetch(`${API_BASE}/action-items/`)
      .then((res) => res.json())
      .then(setActionItems)
      .catch(console.error);
  };

  useEffect(() => {
    fetchDocuments();
    fetchActionItems();
  }, []);

  const handleExtract = async () => {
    if (!rawText.trim()) {
      alert("Please paste meeting notes or document text first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/extract-actions/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title || "Untitled Document",
          source_type: sourceType,
          raw_text: rawText,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Backend error:", errorText);
        throw new Error(errorText || "Extraction failed.");
      }

      const data = await response.json();

      setActionItems((prev) => [...data.action_items, ...prev]);
      fetchDocuments();

      setTitle("");
      setRawText("");
    } catch (error) {
      console.error("Extraction error:", error);
      alert(error.message || "Something went wrong while extracting action items.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (item, newStatus) => {
    const response = await fetch(`${API_BASE}/action-items/${item.id}/`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        status: newStatus,
      }),
    });

    const updated = await response.json();

    setActionItems((prev) =>
      prev.map((action) => (action.id === updated.id ? updated : action))
    );
  };

  const deleteActionItem = async (id) => {
    try {
      await fetch(`${API_BASE}/action-items/${id}/`, {
        method: "DELETE",
      });

      setActionItems((prev) => {
        const updatedItems = prev.filter((item) => item.id !== id);

        if (updatedItems.length === 0) {
          setDocuments([]);
        }

        return updatedItems;
      });
    } catch (error) {
      console.error(error);
      alert("Failed to delete action item.");
    }
  };

const startEditing = (item) => {
  setEditingId(item.id);
  setEditForm({
    task: item.task,
    owner: item.owner || "",
    due_date: item.due_date || "",
    priority: item.priority,
  });
};

const cancelEditing = () => {
  setEditingId(null);
  setEditForm({
    task: "",
    owner: "",
    due_date: "",
    priority: "Medium",
  });
};

const saveEdit = async (item) => {
  try {
    const response = await fetch(`${API_BASE}/action-items/${item.id}/`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editForm),
    });

    const updated = await response.json();

    setActionItems((prev) =>
      prev.map((action) => (action.id === updated.id ? updated : action))
    );

    cancelEditing();
  } catch (error) {
    console.error(error);
    alert("Failed to update action item.");
  }
};

  const inProgressCount = actionItems.filter(
    (item) => item.status === "In Progress"
  ).length;

  const completeCount = actionItems.filter(
    (item) => item.status === "Complete"
  ).length;

  const highPriorityCount = actionItems.filter(
    (item) => item.priority === "High"
  ).length;

const filteredActionItems =
  statusFilter === "All"
    ? actionItems
    : actionItems.filter((item) => item.status === statusFilter);

const visibleDocuments = documents.filter(
  (doc) => (doc.action_items?.length || 0) > 0
);

  return (
    <div className="app">
      <header className="hero">
        <p className="eyebrow">Workflow Intelligence</p>
        <h1 className="brand-title">BriefWise</h1>
        <p className="hero-subtitle">
          Turn meeting notes, emails, and project updates into structured action items.
        </p>
      </header>

      <section className="stats-grid">
        <div className="stat-card stat-total">
          <div className="stat-icon">☑</div>
          <div>
            <span>Total Actions</span>
            <strong>{actionItems.length}</strong>
          </div>
        </div>
        <div className="stat-card stat-pending">
          <div className="stat-icon">⏱</div>
          <div>
            <span>In Progress</span>
            <strong>{inProgressCount}</strong>
          </div>
        </div>
        <div className="stat-card stat-complete">
          <div className="stat-icon">✓</div>
          <div>
            <span>Complete</span>
            <strong>{completeCount}</strong>
          </div>
        </div>
        <div className="stat-card stat-high">
          <div className="stat-icon">↗</div>
          <div>
            <span>High Priority</span>
            <strong>{highPriorityCount}</strong>
          </div>
        </div>
      </section>

      <main className="layout">
        <section className="panel">
          <h2>Extract Action Items</h2>
          <p className="muted">
            Paste meeting notes or project updates below. BriefWise will extract
            action items automatically.
          </p>

          <label>Document Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Weekly Operations Meeting"
          />

          <label>Source Type</label>
          <select
            value={sourceType}
            onChange={(e) => setSourceType(e.target.value)}
          >
            <option>Meeting Notes</option>
            <option>Email</option>
            <option>Project Update</option>
            <option>Client Call</option>
          </select>

          <label>Raw Text</label>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder="Paste notes here..."
          />

          <button
            className="secondary-btn"
            type="button"
            onClick={() =>
              setRawText(
                "Meron will finalize the client dashboard by Thursday.\nJay should review the proposal draft before Friday.\nTeam needs to follow up with procurement urgently."
              )
            }
          >
            Load Sample Notes
          </button>

          <button onClick={handleExtract} disabled={loading || !rawText.trim()}>
            {loading ? "Extracting..." : "Extract Actions"}
          </button>
        </section>

        <section className="panel">
          <h2>Recent Documents</h2>

          {visibleDocuments.length === 0 ? (
            <p className="muted">No documents processed yet.</p>
          ) : (
            <div className="document-list">
              {visibleDocuments.slice(0, 5).map((doc) => (
                <div className="document-card" key={doc.id}>
                  <div className="doc-icon">▣</div>

                  <div className="doc-main">
                    <strong>{doc.title}</strong>
                    <span>{doc.source_type || "Document"}</span>
                  </div>

                  <div className="doc-count">
                    <strong>{doc.action_items?.length || 0}</strong>
                    <span>actions</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="panel action-panel">
        <h2>Action Dashboard</h2>
          <div className="toolbar">
            <span>Filter by status</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All</option>
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Complete</option>
            </select>
          </div>
        {filteredActionItems.length === 0 ? (
          <p className="muted">No action items yet.</p>
        ) : (
          <div className="action-list">
            {filteredActionItems.map((item) => (
              <div className="action-card" key={item.id}>
                {editingId === item.id ? (
                  <>
                    <div className="edit-fields">
                      <label>Task</label>
                      <input
                        value={editForm.task}
                        onChange={(e) =>
                          setEditForm({ ...editForm, task: e.target.value })
                        }
                      />

                      <label>Owner</label>
                      <input
                        value={editForm.owner}
                        onChange={(e) =>
                          setEditForm({ ...editForm, owner: e.target.value })
                        }
                      />

                      <label>Due Date</label>
                      <input
                        value={editForm.due_date}
                        onChange={(e) =>
                          setEditForm({ ...editForm, due_date: e.target.value })
                        }
                      />

                      <label>Priority</label>
                      <select
                        value={editForm.priority}
                        onChange={(e) =>
                          setEditForm({ ...editForm, priority: e.target.value })
                        }
                      >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                      </select>
                    </div>

                    <div className="action-controls">
                      <button onClick={() => saveEdit(item)}>Save</button>
                      <button className="secondary-btn" onClick={cancelEditing}>
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="action-row-grid">
                      <span className={`priority priority-fixed ${item.priority.toLowerCase()}`}>
                        {item.priority}
                      </span>

                      <div className="task-cell">
                        <h3>{item.task}</h3>
                      </div>

                      <div className="meta-cell">
                        <span className="meta-icon">👤</span>
                        <span>{item.owner || "Unassigned"}</span>
                      </div>

                      <div className="meta-cell">
                        <span className="meta-icon">📅</span>
                        <span>{item.due_date || "No due date"}</span>
                      </div>

                      <select
                        value={item.status}
                        onChange={(e) => updateStatus(item, e.target.value)}
                      >
                        <option>Not Started</option>
                        <option>In Progress</option>
                        <option>Complete</option>
                      </select>

                      <button
                        className="icon-btn edit-icon"
                        onClick={() => startEditing(item)}
                        aria-label="Edit action item"
                        title="Edit"
                      >
                        ✎
                      </button>

                      <button
                        className="icon-btn delete-icon"
                        onClick={() => deleteActionItem(item.id)}
                        aria-label="Delete action item"
                        title="Delete"
                      >
                        🗑
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
      </main>

    </div>
  );
}

export default App;