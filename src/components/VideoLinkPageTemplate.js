import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import ProjectDetails from './ProjectDetails';
import './VideoLinkPageTemplate.css';

const filmProjects = [
  { path: '/off-the-deck', title: 'Off the Deck' },
  { path: '/to-whom-i-let-go', title: 'To Whom I Let Go' },
  { path: '/please-hold', title: 'Please Hold' },
  { path: '/breathe', title: 'Breathe' },
  { path: '/i-see-you', title: 'I See You' },
  { path: '/i-want-my-vmag', title: 'I Want My VMAG' },
];

const commercialProjects = [
  { path: '/hotel-fiction', title: 'Hotel Fiction' },
  { path: '/jetsweat', title: 'Jetsweat' },
  { path: '/themoth', title: 'The Moth' },
  { path: '/fish-out-of-water', title: 'Fish Out of Water' },
];

function VideoLinkPageTemplate({
  title,
  subtitle,
  description,
  videoSrc,
  imageSrc,
  festivals,
  credits = [],
  cast = [],
  festivalHeading,
  castHeading,
}) {
  const { pathname } = useLocation();
  const isCommercial = commercialProjects.some((project) => project.path === pathname);
  const projects = [...filmProjects, ...commercialProjects];
  const currentIndex = projects.findIndex((project) => project.path === pathname);
  const previousProject = currentIndex >= 0
    ? projects[(currentIndex - 1 + projects.length) % projects.length]
    : null;
  const nextProject = currentIndex >= 0
    ? projects[(currentIndex + 1) % projects.length]
    : null;

  return (
    <section className="project-page">
      <div className="project-page-shell">
        <Link
          to={isCommercial ? '/#commercial' : '/#films'}
          className="project-page-back"
        >
          &larr; {isCommercial ? 'All Commercial' : 'All Films'}
        </Link>

        <article className="project-page-content">
          <header className="project-page-heading">
            <h1>{title}</h1>
            {subtitle && <p className="project-page-subtitle">{subtitle}</p>}
          </header>

          <div className="project-page-media">
            {imageSrc ? (
              <img src={imageSrc} alt={title} className="project-page-media-frame" />
            ) : (
              <iframe
                title={title}
                src={videoSrc}
                allowFullScreen
                className="project-page-media-frame"
              />
            )}
          </div>

          {description && <p className="project-page-description">{description}</p>}

          {(festivals?.length > 0 || credits.length > 0 || cast.length > 0) && (
            <ProjectDetails
              festivals={festivals}
              credits={credits}
              cast={cast}
              festivalHeading={festivalHeading}
              castHeading={castHeading}
            />
          )}
        </article>

        {currentIndex >= 0 && (
          <nav className="project-page-pagination" aria-label="Project navigation">
            <Link to={previousProject.path} aria-label={`Previous project: ${previousProject.title}`}>
              &larr; Previous
            </Link>
            <Link to={nextProject.path} aria-label={`Next project: ${nextProject.title}`}>
              Next &rarr;
            </Link>
          </nav>
        )}
      </div>
    </section>
  );
}

export default VideoLinkPageTemplate;
