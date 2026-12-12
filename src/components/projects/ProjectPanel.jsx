import { Link } from 'react-router-dom';
import { Badge } from '../common/Dashboard';
import Icon from '../common/Icon';
import TechTagList from '../common/TechTags';
import { loadProjectPage } from '../../lib/loadProjectPage';
import { projectBadges, projectMetricsFor, projectSubtitle, projectTitle } from '../../lib/projectStats';

export default function ProjectPanel({ project, motionIndex }) {
  const title = projectTitle(project);
  const cover = project.screenshots?.[0];
  const metrics = projectMetricsFor(project.slug);
  const headingId = `project-${project.slug}`;
  const tech = project.cardTechnologies || project.technologies.slice(0, 6);

  return (
    <article
      className="project-panel"
      data-project={project.slug}
      style={{ '--i': motionIndex }}
      aria-labelledby={headingId}
      onPointerEnter={loadProjectPage}
      onFocus={loadProjectPage}
    >
      {cover && (
        <Link to={`/projects/${project.slug}`} className="project-thumb" tabIndex={-1} aria-hidden="true">
          <img src={cover.src} alt="" loading="lazy" decoding="async" width="640" height="440" />
        </Link>
      )}

      <div className="project-panel-body">
        <h3 id={headingId}>
          <Link to={`/projects/${project.slug}`}>{title}</Link>
        </h3>
        <p className="project-subtitle">{projectSubtitle(project)}</p>
        <details className="work-more">
          <summary aria-label={`Project details for ${title}`}>
            <span>Project details</span>
            <span aria-hidden="true" className="plus" />
          </summary>
          <div className="project-panel-top">
            <div className="badges">
              {projectBadges(project).map((b) => (
                <Badge key={b.label} {...b} />
              ))}
            </div>
          </div>

          <p className="project-summary">{project.cardSummary}</p>

          {metrics.length > 0 && (
            <dl className="metric-row">
              {metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd className="mono">
                    {m.value}
                    {m.unit && <span className="kpi-unit">{m.unit}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <TechTagList items={tech} label={`${title} technologies`} />
        </details>
      </div>

      <div className="project-panel-footer">
        <Link to={`/projects/${project.slug}`} className="link-strong">
          Case study<span className="sr-only">: {title}</span>
        </Link>
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-muted"
            title="Opens the deployed live website in a new tab"
          >
            Live demo
            <span className="sr-only"> of {title}: opens the deployed live website in a new tab</span>
            <Icon name="globe" size={15} />
          </a>
        )}
        {project.repositoryUrl && (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-muted"
            title="Opens the source code on GitHub in a new tab"
          >
            Source code<span className="sr-only"> for {title}: opens the GitHub repository in a new tab</span>
            <Icon name="github" size={14} />
          </a>
        )}
      </div>
    </article>
  );
}
