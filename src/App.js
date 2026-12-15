import "./App.scss";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Autocross from "./pages/Autocross";
import AutocrossResultsPage from "./pages/AutocrossResultsPage";
import Membership from "./pages/Membership";
import ShowNShine from "./pages/ShowNShine";
import ExternalLinks from "./pages/Links";
import ImportantDocuments from "./pages/ImportantDocumentsPage";
import MediaPage from "./pages/MediaPage";

function App() {
  return (
    <Router>
      {/* Routes to different pages */}
      <Routes>
        {/* Home page */}
        <Route exact path="/" element={<Homepage />}></Route>
        {/* Autocross*/}
        <Route exact path="/autocross" element={<Autocross />}></Route>
        <Route path="/autocross/results/:year" element={<AutocrossResultsPage />}></Route>
        {/* Media */}
        <Route exact path="/media" element={<MediaPage />}></Route>
        {/* Membership */}
        <Route exact path="/membership" element={<Membership />}></Route>
        {/* Competition Code */}
        <Route exact path="/competitioncode" element={<ShowNShine />}></Route>
        {/* External Links*/}
        <Route exact path="/externallinks" element={<ExternalLinks />}></Route>
        {/* External Links*/}
        <Route
          exact
          path="/importantdocuments"
          element={<ImportantDocuments />}
        ></Route>
      </Routes>
    </Router>
  );
}

export default App;
