import "./NavigationTabs.scss";
import Strings from "../../../data/strings/Strings";
import Collapsible from "react-collapsible";
import { NavLink as Link } from "react-router-dom";

const NavigationTabs = () => {
  return (
    <>
      <Collapsible triggerClassName="mobileMenu">
        <div className="navigationTabsContainer">
          {Strings.pages.map((page) => {
            return (
              <Link className="navigationLink" to={page.path} key={page.index}>
                {page.name}
              </Link>
            );
          })}

          {/* Scorekeeper Registration Link */}
          <a
            className="navigationLink"
            href={Strings.scoreKeeper.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {Strings.scoreKeeper.label}
          </a>

          {/* Facebook Link */}
          <a
            className="navigationLink"
            href={Strings.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {Strings.facebook.label}
          </a>
        </div>
      </Collapsible>

      {/* Hide vertical collapsible on desktop, hide this comp when on mobile */}
      <div className="navigationTabsContainer nonMobile">
        {Strings.pages.map((page) => {
          return (
            <Link className="navigationLink" to={page.path} key={page.index}>
              {page.name}
            </Link>
          );
        })}

        {/* Scorekeeper Registration Link */}
        <a
          className="navigationLink"
          href={Strings.scoreKeeper.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {Strings.scoreKeeper.label}
        </a>

        {/* Facebook Link */}
        <a
          className="navigationLink"
          href={Strings.facebook.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {Strings.facebook.label}
        </a>
      </div>
    </>
  );
};

export default NavigationTabs;