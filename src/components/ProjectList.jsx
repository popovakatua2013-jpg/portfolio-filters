export default function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map((project, i) => (
        <div key={`${project.img}-${i}`} className="project-card">
          <img src={project.img} alt={project.category} />
        </div>
      ))}
    </div>
  );
}
