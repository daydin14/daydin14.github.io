import { FaCode, FaGithub, FaPlay, FaServer } from 'react-icons/fa';
import { trackEvent } from '../../lib/analytics';

function TextLink({ href, label, children, variant, eventName, projectTitle }) {
  if (!href) return null;

  return (
    <a
      className={`btn btn-sm ${variant}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        event.stopPropagation();
        if (eventName) {
          trackEvent(eventName, {
            project_title: projectTitle,
            link_url: href,
          });
        }
      }}
    >
      {children}
      {label}
    </a>
  );
}

export default function ProjectLinks({ project }) {
  return (
    <>
      <TextLink href={project.githubRepoLinks?.frontend} label="Frontend" variant="btn-outline" eventName="project_repo_click" projectTitle={project.title}>
        <FaCode aria-hidden="true" />
      </TextLink>
      <TextLink href={project.githubRepoLinks?.backend} label="Backend" variant="btn-outline" eventName="project_repo_click" projectTitle={project.title}>
        <FaServer aria-hidden="true" />
      </TextLink>
      <TextLink href={project.githubRepoLink} label="GitHub" variant="btn-outline" eventName="project_repo_click" projectTitle={project.title}>
        <FaGithub aria-hidden="true" />
      </TextLink>
      <TextLink href={project.liveDemoLink} label="Live Demo" variant="btn-primary" eventName="project_demo_click" projectTitle={project.title}>
        <FaPlay aria-hidden="true" />
      </TextLink>
    </>
  );
}
