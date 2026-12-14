import "./NavigationTabs.scss";
import Strings from "../../../data/strings/Strings";
import Collapsible from "react-collapsible";
import { NavLink as Link } from "react-router-dom";
import c1logo from "../../../assets/images/C1 emblem.png";
import c2logo from "../../../assets/images/C2 Stingray.png";
import c3logo from "../../../assets/images/C3 emblem.png";
import c3sting from "../../../assets/images/C3 Stingray.png";
import c4logo from "../../../assets/images/C4 Corvette logo.png";
import c5logo from "../../../assets/images/C5 Corvette.png";
import c6logo from "../../../assets/images/C6 Corvette.png";
import c6emblem from "../../../assets/images/C6 emblem.png";
import c7logo from "../../../assets/images/C7 Corvette.png";
import c8logo from "../../../assets/images/C8 Corvette.png";
import c8zlogo from "../../../assets/images/C8Z Corvette.png";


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
    {/* === PASTE THE NEW BANNER CODE RIGHT HERE === */}
      <div className="corvetteMarquee">
        <div className="marqueeTrack">
          <img src={c1logo} alt="C1 Corvette" />
          <img src={c2logo} alt="C2 Corvette" />
          <img src={c3logo} alt="C3 Corvette" />
          <img src={c3sting} alt="C3 Stingray Corvette" />
          <img src={c4logo} alt="C4 Corvette" />
          <img src={c5logo} alt="C5 Corvette" />
          <img src={c6logo} alt="C6 Corvette" />
          <img src={c6emblem} alt="C6 Corvette Emblem" />
          <img src={c7logo} alt="C7 Corvette" />
          <img src={c8logo} alt="C8 Corvette" />
          <img src={c8zlogo} alt="C8 Z06 Corvette" />

          {/* Duplicate set for seamless loop */}
          <img src={c1logo} alt="C1 Corvette" aria-hidden="true" />
          <img src={c2logo} alt="C2 Corvette" aria-hidden="true" />
          <img src={c3logo} alt="C3 Corvette" aria-hidden="true" />
          <img src={c3sting} alt="C3 Stingray Corvette" aria-hidden="true" />
          <img src={c4logo} alt="C4 Corvette" aria-hidden="true" />
          <img src={c5logo} alt="C5 Corvette" aria-hidden="true" />
          <img src={c6logo} alt="C6 Corvette" aria-hidden="true" />
          <img src={c6emblem} alt="C6 Corvette Emblem" aria-hidden="true" />
          <img src={c7logo} alt="C7 Corvette" aria-hidden="true" />
          <img src={c8logo} alt="C8 Corvette" aria-hidden="true" />
          <img src={c8zlogo} alt="C8 Z06 Corvette" aria-hidden="true" />
        </div>
      </div>
      {/* === END OF NEW BANNER CODE === */}

    </>
  );
};

export default NavigationTabs;