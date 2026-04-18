import { useState } from "react";
import { FaPlus, FaTrash, FaRegCalendarAlt } from "react-icons/fa";
import './Projects.css';

function Projects() {

  const getStatusClass = (status) => {
    if(status === "Active") return "status-active";
    if(status === "Pending") return "status-pending";
    if(status === "Completed") return "status-completed";
    return "status-completed";
  };

  const getInitials = (name) => {
    if (!name) return "X";
    const parts = name.split(" ");
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const [projects, setProjects] = useState([
    {name: "Engine Development", status: "Active", owner: "John Doe", date: "Apr 12, 2026"},
    {name: "PCB Manufacturing", status: "Pending", owner: "David Smith", date: "Apr 15, 2026"},
    {name: "Motor Design", status: "Completed", owner: "Sarah Connor", date: "Mar 28, 2026"}
  ]);

  const [name, setName] = useState("");
  const [status, setStatus] = useState("Active");
  const [owner, setOwner] = useState("");

  const addProject = () => {
    if (name && owner) {
      const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      setProjects([{name, status, owner, date: today}, ...projects]);
      setName("");
      setOwner("");
      setStatus("Active");
    }
  };

  const deleteProject = (index) => {
    const updatedProjects = projects.filter((_, i) => i !== index);
    setProjects(updatedProjects);
  };

  return (
    <div className="projects-container">
      
      <div className="projects-header">
        <div className="projects-title">
          <h1>Projects Management</h1>
          <p>Organize, track, and manage factory projects.</p>
        </div>
      </div>

      {/* Add Project Form Bar */}
      <div className="project-form-card">
        <h3>Create New Project</h3>
        <div className="form-grid">
          <input
            className="form-input"
            placeholder="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          
          <select
            className="form-input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Active</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
          
          <input
            className="form-input"
            placeholder="Lead Owner Name"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
          />
          
          <button className="btn-add" onClick={addProject}>
            <FaPlus /> Add Project
          </button>
        </div>
      </div>

      {/* Project Cards Grid */}
      <div className="projects-grid">
        {projects.map((p, index) => (
          <div key={index} className="project-card">
            
            <div className="card-header">
              <h4 className="project-name">{p.name}</h4>
              <span className={`status-badge ${getStatusClass(p.status)}`}>
                {p.status}
              </span>
            </div>
            
            <div className="card-body">
              <div className="owner-info">
                <div className="owner-avatar">
                  {getInitials(p.owner)}
                </div>
                <div className="owner-name">
                  Lead Director <span>{p.owner}</span>
                </div>
              </div>
            </div>

            <div className="card-footer">
              <div className="project-date">
                <FaRegCalendarAlt style={{marginRight: '8px', fontSize:'14px'}} />
                {p.date}
              </div>
              <button className="btn-delete" onClick={() => deleteProject(index)} title="Delete Project">
                <FaTrash />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Projects;