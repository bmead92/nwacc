import "./Membership.scss";
import Strings from "../../data/strings/Strings";
import PdfRenderer from "../shared/pdf/PdfRenderer";

const Membership = () => {
  return (
    <div className="mainContainer">
      <div className="membershipContainer">
        {Strings.membership.documents
          .filter((doc) => doc.name !== "Contact Us")
          .map((doc) => {
            return (
              <div key={doc.index}>
                <h2 className="membershipLinksContainer">{doc.name}</h2>
                <PdfRenderer url={doc.url} />
                <a className="membershipLinks" href={doc.url} download>
                  {Strings.pdfDownload}
                </a>
              </div>
            );
          })}

        <h2 className="membershipLinksContainer">Contact Us</h2>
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
      </div>
    </div>
  );
};

export default Membership;