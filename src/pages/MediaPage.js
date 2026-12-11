import React from "react";
import NavigationTabs from "../components/shared/navigationTabs/NavigationTabs";
import Header from "../components/shared/header/Header";
import Strings from "../data/strings/Strings";
import Media from "../components/Media/media";
import "../components/shared/navigationTabs/NavigationTabs.scss";
import "../App.scss";

const MediaPage = () => {
  const header = Strings.media.header;
  return (
    <div className="backgroundImage autocross">
      <NavigationTabs />
      <Header title={header} />
      <Media />
    </div>
  );
};

export default MediaPage;