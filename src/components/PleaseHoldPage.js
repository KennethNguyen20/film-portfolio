import React from 'react';
import VideoLinkPageTemplate from './VideoLinkPageTemplate';
import PleaseHoldImage from '../assets/images/PleaseHoldStill.jpg';

function Breathe() {
  const title = "PLEASE HOLD";
  const subtitle = "Short Film · 6 min · 2025";
  const description = "After waking up in a desolate field, a man follows a strange series of rotary phones that lead him through corporate hotlines and empty pleasantries, forcing him to confront his work-driven identity.";
  const imageSrc = PleaseHoldImage;

  const credits = [
    { role: "Directors and Editors", name: "KENNETH NGUYEN, REESE ROBERS" },
    { role: "Writers", name: "KENNETH NGUYEN, REESE ROBERS, ARYAN MEDAM" },
    { role: "Music and Sound", name: "ARYAN MEDAM" },
    
  ];

  const keycast = [
    { role: "Mike", name: "AARON HOFFMAN" },
    { role: "Sandra", name: "MARISSA MIDDLETON" }

  ];

  const festivals = [
    { name: "Adrenaline Film Premiere 2025", note: "Best Lead Actor" }
  ];

  return (
    <div>
      <VideoLinkPageTemplate
        title={title}
        subtitle={subtitle}
        description={description}
        imageSrc={imageSrc} // Pass the image source instead of the video.
        festivals={festivals}
        credits={credits}
        cast={keycast}
        festivalHeading="AWARDS"
      />
    </div>
  );
}

export default Breathe;
