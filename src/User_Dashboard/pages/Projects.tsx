import { Briefcase, CalendarDays, IndianRupee } from "lucide-react";
import { projects } from "../data/mockData";

const Projects = () => {

  return (
    <div className="wd-page">

      <div className="wd-page-header">
        <div>
          <h1>My Projects</h1>
          <p>Track your ongoing and completed projects.</p>
        </div>
      </div>

      <div className="wd-project-grid">

        {projects.map((project) => (
          <div className="wd-project-card" key={project.id}>

            <div className="wd-project-top">
              <div className="wd-project-icon">
                <Briefcase size={21} />
              </div>

              <span className={`wd-status ${project.status.toLowerCase().replace(" ", "-")}`}>
                {project.status}
              </span>
            </div>

            <span className="wd-project-id">{project.id}</span>

            <h3>{project.name}</h3>
            <p>{project.client}</p>

            <div className="wd-project-info">
              <span><IndianRupee size={15} /> ₹{project.budget.toLocaleString("en-IN")}</span>
              <span><CalendarDays size={15} /> {project.deadline}</span>
            </div>

            <div className="wd-project-footer">
              <span>{project.category}</span>
              <button>View Details →</button>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Projects;