import { Link } from "react-router-dom";
import "./Autocross.scss";
import Strings from "../../data/strings/Strings";
import resultsData from "../../data/strings/resultsData";
const Autocross = () => {
  const { pageStrings, weekendNote, eventsList, entryFees, documents } =
    Strings.autocross;

  return (
    <div className="autocrossContainer">
      {/* Top Strip: Past Results & Recaps Glass Tiles */}
   <div className="autocrossCard resultsBarCard">
     <div className="resultsBarLabel">Past Results &amp; Weekend Recaps:</div>
     <div className="yearTilesRow">
       {resultsData.years.map((yr) => (
         <Link
           key={yr}
           to={`/autocross/results/${yr}`}
           className="yearGlassTile"
         >
           {yr}
         </Link>
       ))}
     </div>
   </div>
      {/* Section 1: How Autocross Works & Sanderson Airfield Spotlight */}
      <div className="autocrossCard">
        <h2 className="sectionTitle">{pageStrings.howItWorksHeader}</h2>
        <p className="bodyCopy">{pageStrings.howItWorksIntro}</p>
         <div className="venueCallout">{pageStrings.venueHighlight}</div>

        {pageStrings.videoUrl && (
          <div className="videoWrapper">
            <iframe
              src={pageStrings.videoUrl}
              title="NWACC Autocross Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </div>

      {/* Section 2: 2027 Schedule + Viper Club NW Weekend Note */}
      <div className="autocrossCard">
        <h2 className="sectionTitle">{pageStrings.eventsHeader}</h2>
        <p className="weekendCallout">{weekendNote}</p>

        <div className="scheduleGrid">
          {eventsList.map((event) => (
            <div className="scheduleItem" key={event.index}>
              <span className="eventDate">{event.date}</span>
              <span className="eventName">{event.name}</span>
              <span className="eventLocation">{event.location}</span>
            </div>
          ))}
        </div>
        <p className="registrationNotice">{pageStrings.registrationNote}</p>

        <div className="ctaButtonRow">
          <a
            href={Strings.scoreKeeper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ctaBtn primaryBtn"
          >
            Register on Scorekeeper
          </a>
        </div>
      </div>

      {/* Section 3: 2027 Entry Fees */}
      <div className="autocrossCard">
        <h2 className="sectionTitle">{pageStrings.feesHeader}</h2>
        <div className="feesGrid">
          {entryFees.map((fee) => (
            <div className="feeBox" key={fee.index}>
              <div className="feePrice">{fee.price}</div>
              <div className="feeTier">{fee.tier}</div>
              <div className="feeDetail">{fee.detail}</div>
            </div>
          ))}
        </div>
        <p className="feesNote">{pageStrings.feesNote}</p>
      </div>

      {/* Section 4: Compact Document Links */}
      <div className="autocrossCard documentsCard">
        <h2 className="sectionTitle">{pageStrings.documentsHeader}</h2>
        <div className="docLinksRow">
          {documents.map((doc) => (
            <a
              key={doc.index}
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="docTextLink"
            >
              {doc.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Autocross;