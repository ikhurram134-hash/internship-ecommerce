import React from "react";

import MeetingForm from "./MeetingForm";
import MeetingList from "./MeetingList";

const MeetingPage = () => {
  return (
    <div className="meeting-page">

      <h2>Meeting Scheduler</h2>

      <MeetingForm />

      <MeetingList />

    </div>
  );
};

export default MeetingPage;