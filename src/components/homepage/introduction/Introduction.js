import "./Introduction.scss";
import { Link } from "react-router-dom";
import Strings from "../../../data/strings/Strings";

const Introduction = () => {
  return (
    <div className="introductionContainer">
      <h3 className="introductionText">{Strings.introduction.content}</h3>

      <div className="seasonPreviewCard">
        <h2 className="seasonTitle">2027 Autocross Season</h2>
        <p className="weekendCallout">{Strings.autocross.weekendNote}</p>

        <div className="scheduleGrid">
          {Strings.autocross.eventsList.map((event) => (
            <div className="scheduleItem" key={event.index}>
              <span className="eventDate">{event.date}</span>
              <span className="eventName">{event.name}</span>
              <span className="eventLocation">{event.location}</span>
            </div>
          ))}
        </div>

        <div className="beginnerStrip">
          <span><strong>First-Timers Welcome:</strong> No racing experience needed</span>
          <span>•</span>
          <span><strong>Street Cars Ready:</strong> Drive what you brought</span>
          <span>•</span>
          <span><strong>Maximum Seat Time:</strong> Fun, low-pressure competition</span>
        </div>
        <p className="registrationNotice">
          {Strings.autocross.pageStrings.registrationNote}
        </p>

        <div className="ctaButtonRow">
          <a
            href={Strings.scoreKeeper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ctaBtn primaryBtn"
          >
            Register on Scorekeeper
          </a>
          <Link to="/autocross" className="ctaBtn secondaryBtn">
            Rules, Info &amp; Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Introduction;