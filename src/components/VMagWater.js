
import VideoLinkPageTemplate from './VideoLinkPageTemplate';

function VMagWater(){
    const title = "FISH OUT OF WATER";
    const subtitle = "Promotional Video · 2024";
    const description = "Out of the water, into the spotlight. Promotional video for the VMagazine Fall 2024 print issue."
    const videoSrc = "https://player.vimeo.com/video/1034844858";

    return(
        <div>
            <VideoLinkPageTemplate title={title} subtitle={subtitle} description={description} videoSrc={videoSrc} />
            {/* Media query for smaller devices */}
            <style>
                {`
                @media screen and (max-width: 767px) {
                    row {
                    display: row; /* Change display to block for smaller devices */
                    }
                    
                }
                `}
            </style>
        </div>
    )
}

export default VMagWater;
