import React from 'react';
import bolexPic from '../assets/images/bolex.jpg';
import HeadshotVAFF from '../assets/images/headshotVAFF.jpg';
import JammelBike from '../assets/images/JammelBike.png';
import OffTheDeckStill from '../assets/images/OfftheDeckStill.png';
import ToWhomILetGoStill from '../assets/images/ToWhomILetGoStill.jpg';
import './About.css';

const pressArticles = [
  {
    publication: 'The Cavalier Daily',
    title: 'In Kenneth Nguyen’s short film ‘To Whom I Let Go,’ a city speaks where words fall short',
    date: 'October 19, 2026',
    dateTime: '2026-10-19',
    summary: 'A feature on how Siena, memory, and solitude shape the film’s intimate story.',
    image: ToWhomILetGoStill,
    imageAlt: 'Still from To Whom I Let Go',
    url: 'https://www.cavalierdaily.com/article/2026/10/in-kenneth-nguyens-short-film-to-whom-i-let-go-a-city-speaks-where-words-fall-short',
  },
  {
    publication: 'The New Cinephile',
    title: 'To Whom I Let Go by Kenneth Nguyen – Ashes to ashes',
    date: 'November 23, 2026',
    dateTime: '2026-11-23',
    summary: 'A review of a restrained breakup story told through memory and the streets of Siena.',
    image: JammelBike,
    imageAlt: 'Jammel Yeboah on a bicycle in To Whom I Let Go',
    url: 'https://www.newcinephile.com/to-whom-i-let-go-by-kenneth-nguyen-ashes-to-ashes/',
  },
  {
    publication: 'The New Cinephile',
    title: 'Off the Deck by Kenneth Nguyen – What price fame?',
    date: 'November 22, 2026',
    dateTime: '2026-11-22',
    summary: 'A review of a rising DJ’s struggle to balance online fame with the joy of making music.',
    image: OffTheDeckStill,
    imageAlt: 'Still from Off the Deck',
    url: 'https://www.newcinephile.com/off-the-deck-by-kenneth-nguyen-what-price-fame/',
  },
];

function About() {
  return (
    <main className="about-page">
      <section className="about-intro">
        <div className="about-images">
          <figure className="about-image">
            <img src={HeadshotVAFF} alt="Kenneth Nguyen speaking at the Virginia Film Festival" />
          </figure>
          <figure className="about-image">
            <img src={bolexPic} alt="Kenneth Nguyen filming with a Bolex camera" />
          </figure>
        </div>

        <div className="about-content">
          <p>
            Kenneth Nguyen is a filmmaker based in Herndon, Virginia and a Virginia Museum of Fine
            Arts (VMFA) Fellow. A 2026 graduate of the University of Virginia, he double majored in
            Film and Computer Science, a pairing that shapes his work across film and digital media.
          </p>
          <p>
            His narrative drama shorts have screened at festivals including the Tokyo International
            Short Film Festival, Virginia Film Festival, and Alexandria Film Festival. He has also
            collaborated with the Black &amp; Indigenous Feminist Features Institute, V Magazine,
            UVA’s Karsh Institute, and The Moth: MainStage at the Paramount Theater. Kenneth
            continues to write and direct and is actively working on new projects.
          </p>
          <div className="about-links">
            <a href="mailto:kennethknguyen7@gmail.com">Email: kennethknguyen7@gmail.com</a>
          </div>
        </div>
      </section>

      <section className="press-section" aria-labelledby="press-heading">
        <header className="press-header">
          <h2 id="press-heading">PRESS</h2>
        </header>

        <div className="press-grid">
          {pressArticles.map((article) => (
            <article className="press-card" key={article.url}>
              <a
                className="press-card-image"
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read ${article.title} on ${article.publication}`}
              >
                <img src={article.image} alt={article.imageAlt} />
              </a>
              <p className="press-card-publication">{article.publication}</p>
              <h3>{article.title}</h3>
              <time dateTime={article.dateTime}>{article.date}</time>
              <p className="press-card-summary">{article.summary}</p>
              <a
                className="press-card-read-more"
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read more <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default About;
