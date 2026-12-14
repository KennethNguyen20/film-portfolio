import React from 'react';
import './ProjectDetails.css';
import AlexandriaLaurel from '../assets/images/Festival Laurels/Alexandria_Black.png';
import CharlottesvilleLaurel from '../assets/images/Festival Laurels/Charlottesville_Black.png';
import VirginiaFilmFestivalLaurel from '../assets/images/Festival Laurels/2026 VAFF Laurels_Black.png';
import VirginiaStudentFilmFestivalLaurel from '../assets/images/Festival Laurels/OFFICIAL SELECTION - Virginia Student Film Festival - 2026 Black.png';
import RichmondFilmNetworkLaurel from '../assets/images/Festival Laurels/RFN IF Laurels Black (1).png';
import AdrenalineFilmPremiereLaurel from '../assets/images/Festival Laurels/BEST ACTOR - Adrenaline Film Premiere - 2025.png';
import TokyoInternationalLaurel from '../assets/images/Festival Laurels/Official Selection - Tokyo International Short Film Festival - 2024.png';
import CinemaRoyaleLaurel from '../assets/images/Festival Laurels/Official Selection - Cinma Royale International Film Festival - 2024.png';

const festivalLaurels = {
  'Alexandria Film Festival 2026': AlexandriaLaurel,
  'Charlottesville Indie Film Festival 2026': CharlottesvilleLaurel,
  'Virginia Film Festival 2026': VirginiaFilmFestivalLaurel,
  'Virginia Student Film Festival 2026': VirginiaStudentFilmFestivalLaurel,
  'Richmond Film Network 2025': RichmondFilmNetworkLaurel,
  'Adrenaline Film Premiere 2025': AdrenalineFilmPremiereLaurel,
  'Tokyo International Short Film Festival 2024': TokyoInternationalLaurel,
  'Cinéma Royale International Film Festival 2024': CinemaRoyaleLaurel,
};

function ProjectDetails({
  festivals = [],
  credits = [],
  cast = [],
  festivalHeading = 'FESTIVALS & RECOGNITION',
  castHeading = 'CAST',
}) {
  const hasPeople = credits.length > 0 || cast.length > 0;

  const renderRows = (items) => items.map((item, index) => {
    const name = item.names ? item.names.join(', ') : item.name;
    const displayName = name.replace(/\b[A-Z]+\b/g, (word) => (
      word.charAt(0) + word.slice(1).toLowerCase()
    ));

    return (
      <div
        key={`${item.role || 'name'}-${name}-${index}`}
        className={`project-detail-row${item.role ? '' : ' project-detail-row-names-only'}`}
      >
        {item.role && <div>{item.role}</div>}
        <div>{displayName}</div>
      </div>
    );
  });

  return (
    <section className={`project-details${festivals.length > 0 && hasPeople ? ' project-details-split' : ''}`}>
      {festivals.length > 0 && (
        <div className="project-festival-column">
          <h2 className="project-details-heading">{festivalHeading}</h2>
          <div className="project-festival-list">
            {festivals.map((festival, index) => {
              const name = typeof festival === 'string' ? festival : festival.name;
              const note = typeof festival === 'string' ? 'Official Selection' : festival.note;
              const laurel = festivalLaurels[name];

              return (
                <div className="project-festival-item" key={`${name}-${index}`}>
                  {laurel ? (
                    <img src={laurel} alt={`${name}, ${note}`} />
                  ) : (
                    <div className="project-festival-text">
                      <span>{name}</span>
                      {note && <em>{note}</em>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {hasPeople && (
        <div className="project-credits-column">
          {credits.length > 0 && (
            <>
              <h2 className="project-details-heading">CREDITS</h2>
              {renderRows(credits)}
            </>
          )}
          {cast.length > 0 && (
            <>
              <h2 className="project-details-heading project-cast-heading">{castHeading}</h2>
              {renderRows(cast)}
            </>
          )}
        </div>
      )}
    </section>
  );
}

export default ProjectDetails;
