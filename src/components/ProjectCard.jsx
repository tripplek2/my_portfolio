export default function ProjectCard({ project }) {
  const caseStudy = project.caseStudy;

  return (
    <article className="project-card">
      {project.image ? (
        <img
          className="project-card__image"
          src={project.image}
          alt={project.imageAlt || `${project.title} preview`}
          loading="lazy"
        />
      ) : (
        <div className="project-card__image-placeholder" aria-hidden="true">
          Project preview
        </div>
      )}

      <div className="project-card__content">
        <div className="project-card__meta">
          <span>{project.category}</span>
          <span>{project.period}</span>
        </div>

        <div className="project-card__heading">
          <h3>{project.title}</h3>
          {project.status && (
            <span className="project-card__status">{project.status}</span>
          )}
        </div>

        <p className="project-card__description">{project.description}</p>

        <ul className="project-card__technologies" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        {caseStudy && (
          <details className="project-card__details">
            <summary>
              <span>View project details</span>
              <span className="project-card__details-icon" aria-hidden="true">
                +
              </span>
            </summary>

            <div className="project-card__detail-content">
              <h4>Overview</h4>
              <p>{caseStudy.overview}</p>

              {caseStudy.contributions?.length > 0 && (
                <>
                  <h4>My contributions</h4>
                  <ul>
                    {caseStudy.contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </>
              )}

              {(project.liveUrl || project.repoUrl) && (
                <div className="project-card__links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live site
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code
                    </a>
                  )}
                </div>
              )}
            </div>
          </details>
        )}
      </div>
    </article>
  );
}