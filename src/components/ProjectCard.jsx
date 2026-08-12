function ProjectCard({
  title,
  description,
  icon,
  link
}) {

  return (
    <div className="card h-100 project-card">

      <div className="card-body">

        <div className="mb-3">
          <i className={`bi ${icon} fs-2 text-primary`}></i>
        </div>

        <h5 className="card-title">
          {title}
        </h5>

        <p className="card-text text-muted">
          {description}
        </p>

        <a
          href={link}
          className="btn btn-outline-primary"
        >
          Open Project
        </a>

      </div>

    </div>
  );
}

export default ProjectCard;