import React from "react";
import Strings from "../../data/strings/Strings";
import "./ImportantDocuments.scss";
import PdfRenderer from "../shared/pdf/PdfRenderer";

const ImportantDocuments = () => {
  const displayedDocs = Strings.importantDocuments.filter(
    (doc) => doc.name !== "Expense Reimbursement Form"
  );
  const reimbursementDoc = Strings.importantDocuments.find(
    (doc) => doc.name === "Expense Reimbursement Form"
  );

  return (
    <div className="importantDocumentsPageContainer">
      {displayedDocs.map((doc) => (
        <React.Fragment key={doc.index}>
          <h2 className="importantLinksContainer">{doc.name}</h2>
          <PdfRenderer url={doc.url} />
          <a className="importantLinks" href={doc.url} download>
            {Strings.pdfDownload}
          </a>
        </React.Fragment>
      ))}

      {reimbursementDoc && (
        <div className="reimbursementLinkContainer">
          <a
            className="importantLinks"
            href={reimbursementDoc.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {reimbursementDoc.name}
          </a>
        </div>
      )}
    </div>
  );
};

export default ImportantDocuments;