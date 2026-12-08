import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 307, section: "B", name: "Simran", marks: 85 },
    { id: 308, section: "A", name: "Rahul", marks: 35 },
    { id: 309, section: "B", name: "Jaspreet", marks: 92 },
  ]);

  const [sortOrder, setSortOrder] = useState("none");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    section: "",
    id: "",
    name: "",
    marks: "",
  });

  const handleSortMarks = () => {
    if (sortOrder === "none") setSortOrder("asc");
    else if (sortOrder === "asc") setSortOrder("desc");
    else setSortOrder("none");
  };

  const displayedStudents = students
    .filter((student) => {
      const query = searchQuery.trim().toLowerCase();
      if (!query) return true;
      return (
        student.name.toLowerCase().includes(query) ||
        student.section.toLowerCase().includes(query) ||
        String(student.id).includes(query)
      );
    })
    .sort((a, b) => {
      if (sortOrder === "asc") return a.marks - b.marks;
      if (sortOrder === "desc") return b.marks - a.marks;
      return 0;
    });

  const handleAddClick = () => {
    setEditId(null);
    setFormData({ section: "", id: "", name: "", marks: "" });
    setIsModalOpen(true);
  };

  const handleEditClick = (student) => {
    setEditId(student.id);
    setFormData(student);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.section || !formData.id || !formData.name || formData.marks === "") {
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((item) =>
          item.id === editId
            ? {
                ...formData,
                section: formData.section.toUpperCase(),
                id: Number(formData.id),
                marks: Number(formData.marks),
              }
            : item
        )
      );
    } else {
      setStudents([
        ...students,
        {
          ...formData,
          section: formData.section.toUpperCase(),
          id: Number(formData.id),
          marks: Number(formData.marks),
        },
      ]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="page-container">
      <nav className="navbar">
        <div className="logo">LOGO</div>
        <button className="logout-btn" onClick={() => alert("Logged out!")}>
          Logout
        </button>
      </nav>

      <main className="content">
        <div className="header-row">
          <h2>Student Examinations Result</h2>

          <div className="header-actions">
            <input
              type="text"
              className="search-input"
              placeholder="Search name, ID, section..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button className="add-btn" onClick={handleAddClick}>
              Add Record
            </button>
          </div>
        </div>

        <div className="table-wrapper">
          <div className="table-header">
            <span>Section</span>
            <span>ID</span>
            <span>Name</span>
            <span
              className="sortable-header"
              onClick={handleSortMarks}
              title="Sort by Marks"
            >
              Marks
              <span className="sort-icon">
                {sortOrder === "asc" ? "↑" : sortOrder === "desc" ? "↓" : "⇅"}
              </span>
            </span>
            <span>Actions</span>
          </div>

          <div className="table-body">
            {displayedStudents.map((student) => {
              const isPass = student.marks > 40;
              return (
                <div
                  className={`table-row ${isPass ? "row-pass" : "row-fail"}`}
                  key={student.id}
                >
                  <span>{student.section}</span>
                  <span>{student.id}</span>
                  <span>{student.name}</span>
                  <span>{student.marks}</span>
                  <div className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => handleEditClick(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editId !== null ? "Edit Record" : "Add New Record"}</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Section (e.g. A, B)"
                value={formData.section}
                onChange={(e) =>
                  setFormData({ ...formData, section: e.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="ID (e.g. 310)"
                value={formData.id}
                onChange={(e) =>
                  setFormData({ ...formData, id: e.target.value })
                }
                disabled={editId !== null}
                required
              />
              <input
                type="text"
                placeholder="Student Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="Marks"
                value={formData.marks}
                onChange={(e) =>
                  setFormData({ ...formData, marks: e.target.value })
                }
                required
              />
              <div className="modal-actions">
                <button type="submit" className="add-btn">
                  Save
                </button>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;