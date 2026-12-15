import "./AboutUs.scss";
import Strings from "../../../data/strings/Strings";

const AboutUs = () => {
  return(
    <>
      <div className="aboutUsContainer">
        <div className="peopleHeader">{Strings.people}</div>
        <div className="peopleContainer">
          <div className="officersContainer">
            <div className="officersHeader">{Strings.officersString}</div>
            <div className="officersInnerContainer">
              {Strings.officers.map((officer) => {
                return (
                  <h3 className="officer" key={officer.index}>
                    {officer.title}
                    <img
                      src={officer.picture}
                      alt={`A headshot of ${officer.name}`}
                      className="peopleImage"
                    />
                    {officer.name}
                  </h3>
                );
              })}
            </div>
          </div>
          <div className="committeesContainer">
            <div className="committeesHeader">{Strings.committeesString}</div>
            <div className="committeesInnerContainer">
              {Strings.committees.map((committee) => {
                return (
                  <h3 className="committee" key={committee.index}>
                    {committee.title}
                    <img
                      src={committee.picture}
                      alt={`A headshot of ${committee.name}`}
                      className="peopleImage"
                    />
                    {committee.name}
                  </h3>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <h2 className="importantLinksContainer">Contact Us</h2>
      <div className="contactUsCard">
        <div className="contactGroup">
          {Strings.officers.map((person) => (
            <p key={person.index}>
              <strong>{person.title}</strong> – {person.name}
              {person.phone && (
                <> – <a href={`tel:${person.phone.replace(/-/g, "")}`}>{person.phone}</a></>
              )}
              {person.email && (
                <> – <a href={`mailto:${person.email}`}>{person.email}</a></>
              )}
            </p>
          ))}
        </div>
        <div className="contactGroup">
          {Strings.committees.map((person) => (
            <p key={person.index}>
              <strong>{person.title}</strong> – {person.name}
              {person.phone && (
                <> – <a href={`tel:${person.phone.replace(/-/g, "")}`}>{person.phone}</a></>
              )}
              {person.email && (
                <> – <a href={`mailto:${person.email}`}>{person.email}</a></>
              )}
            </p>
          ))}
        </div>
      </div>

    </>
  );
};

export default AboutUs;
