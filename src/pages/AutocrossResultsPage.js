import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import NavigationTabs from "../components/shared/navigationTabs/NavigationTabs";
import Header from "../components/shared/header/Header";
import resultsData from "../data/strings/resultsData";
import "./AutocrossResults.scss";

const AutocrossResultsPage = () => {
  const { year } = useParams();
  const activeYear = resultsData.seasons[year] ? year : "2026";
  const season = resultsData.seasons[activeYear];

  const hasEvents = season.events && season.events.length > 0;
  const [activeTab, setActiveTab] = useState(hasEvents ? "events" : "championship");
  const [selectedEventIdx, setSelectedEventIdx] = useState(hasEvents ? season.events.length - 1 : 0);

  useEffect(() => {
    const eventsAvailable = season.events && season.events.length > 0;
    setActiveTab(eventsAvailable ? "events" : "championship");
    setSelectedEventIdx(eventsAvailable ? season.events.length - 1 : 0);
  }, [activeYear, season]);

  const currentEvent = hasEvents ? season.events[selectedEventIdx] : null;

  return (
    <div className="backgroundImage autocross">
      <NavigationTabs />
      <Header title={`${activeYear} Autocross Results`} />

      <div className="resultsPageContainer">
        {/* Top Navigation: Back Button + Year Switcher Pills */}
        <div className="resultsCard topControlBar">
          <Link to="/autocross" className="backBtn">
            &larr; Back to Autocross
          </Link>

          <div className="yearSwitchRow">
            {resultsData.years.map((yr) => (
              <Link
                key={yr}
                to={`/autocross/results/${yr}`}
                className={`yearPill ${yr === activeYear ? "activeYear" : ""}`}
              >
                {yr}
              </Link>
            ))}
          </div>
        </div>

        {/* Season Header & View Mode Tabs (or Scorekeeper Link for Archive Years) */}
        <div className="resultsCard">
          {hasEvents ? (
            <>
              <h2 className="seasonHeading">{season.title}</h2>
              <p className="seasonSubheading">{season.subtitle}</p>

              <div className="modeTabsRow">
                <button
                  type="button"
                  className={`modeTab ${activeTab === "events" ? "activeMode" : ""}`}
                  onClick={() => setActiveTab("events")}
                >
                  Event Results &amp; Weekend Recaps
                </button>
                <button
                  type="button"
                  className={`modeTab ${activeTab === "championship" ? "activeMode" : ""}`}
                  onClick={() => setActiveTab("championship")}
                >
                  Championship Standings
                </button>
              </div>

              {activeTab === "events" && (
                <div className="eventPillsRow">
                  {season.events.map((ev, idx) => (
                    <button
                      type="button"
                      key={ev.id}
                      className={`eventPill ${idx === selectedEventIdx ? "activeEvent" : ""}`}
                      onClick={() => setSelectedEventIdx(idx)}
                    >
                      {ev.name}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="scorekeeperArchiveBox">
              <p className="scorekeeperArchiveText">
                Individual {activeYear} Event Results Available On Scorekeeper Results Page
              </p>
              <a
                href={`https://scorekeeper.wwscc.org/results/nwacc${activeYear}/champ`}
                target="_blank"
                rel="noopener noreferrer"
                className="scorekeeperArchiveBtn"
              >
                View {activeYear} Event Results on Scorekeeper &rarr;
              </a>
            </div>
          )}
        
        </div>

        {/* VIEW 1: Event Recap + Event Results Tables */}
        {activeTab === "events" && currentEvent && (
          <>
            {/* Weekend Review Card */}
            <div className="resultsCard recapCard">
              <div className="eventMeta">{currentEvent.location}</div>
              <h2 className="recapTitle">{currentEvent.recapTitle}</h2>

              {currentEvent.recapSections.map((sec, i) => (
                <div className="recapSection" key={i}>
                  <h3>{sec.heading}</h3>
                  {sec.body && <p>{sec.body}</p>}
                  {sec.bullets && (
                    <ul>
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Event Results by Class */}
            <div className="resultsCard">
              <h2 className="sectionHeading">
                {currentEvent.name} – Official Class Results
              </h2>
              <p className="tableFootnote">
                * Indicates best raw run included cone/off-course penalty; official points reflect Scorekeeper ranking.
              </p>

              {currentEvent.classes.map((cls, cIdx) => (
                <div className="classTableBlock" key={cIdx}>
                  <h3 className="classHeader">{cls.className}</h3>
                  <div className="tableWrapper">
                    <table className="resultsTable">
                      <thead>
                        <tr>
                          <th>Pos</th>
                          <th>Car #</th>
                          <th>Driver</th>
                          <th>Vehicle</th>
                          <th>Best Time</th>
                          <th>Points</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cls.results.map((row) => (
                          <tr key={row.pos} className={row.pos === 1 ? "firstPlaceRow" : ""}>
                            <td className="posCell">{row.pos}</td>
                            <td>{row.num}</td>
                            <td className="driverCell">{row.driver}</td>
                            <td>{row.car}</td>
                            <td className="timeCell">{row.bestTime}s</td>
                            <td className="pointsCell">{row.points}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* VIEW 2: Championship Standings */}
        {activeTab === "championship" && (
          <div className="resultsCard">
            <h2 className="sectionHeading">{activeYear} Championship Standings</h2>
            {season.championshipNote && (
              <p className="championshipRuleNote">{season.championshipNote}</p>
            )}
            {season.championship.map((cls, idx) => (
              <div className="classTableBlock" key={idx}>
                <h3 className="classHeader">{cls.className}</h3>
                <div className="tableWrapper">
                  <table className="resultsTable">
                    <thead>
                      <tr>
                        <th>Pos</th>
                        <th>Driver</th>
                        <th>Attend</th>
                        <th>E1</th>
                        <th>E2</th>
                        <th>E3</th>
                        <th>E4</th>
                        <th>E5</th>
                        <th>Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cls.standings.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            row.pos === 1
                              ? "firstPlaceRow"
                              : row.pos === "-"
                              ? "nonQualifierRow"
                              : ""
                          }
                        >
                          <td className="posCell">{row.pos}</td>
                          <td className="driverCell">{row.driver}</td>
                          <td>{row.attend}</td>
                          <td>{row.e1}</td>
                          <td>{row.e2}</td>
                          <td>{row.e3}</td>
                          <td>{row.e4}</td>
                          <td>{row.e5}</td>
                          <td className="pointsCell">{row.total}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
           </div>
        )}
      </div>
    </div>
  );
};

export default AutocrossResultsPage;