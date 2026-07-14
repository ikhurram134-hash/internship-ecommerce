import React, { useEffect, useState } from "react";
import MeetingCard from "./MeetingCard";
import { subscribeToMeetings } from "./meetingService";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { format, parse, startOfWeek, getDay } from "date-fns";
import { enUS } from "date-fns/locale";

export default function MeetingList() {

  const [meetings, setMeetings] = useState([]);

  useEffect(() => {

    // Listen for real-time changes
    const unsubscribe = subscribeToMeetings((data) => {
      setMeetings(data);
    });

    // Cleanup listener when component unmounts
    return () => unsubscribe();

  }, []);
  const events = meetings
  .filter((meeting) => meeting.status === "Accepted")
  .map((meeting) => ({
    title: meeting.title,
    start: new Date(`${meeting.date}T${meeting.startTime}`),
    end: new Date(`${meeting.date}T${meeting.endTime}`),
  }));
const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

 return (
  <>

    <div className="meeting-list">

      {meetings.length === 0 ? (

        <p className="no-meetings">
          No meetings scheduled.
        </p>

      ) : (

        meetings.map((meeting) => (

          <MeetingCard
            key={meeting.id}
            meeting={meeting}
          />

        ))

      )}

    </div>

    <h2 className="schedule-heading">
      Your Schedule
    </h2>

    <div className="calendar-container">

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 550 }}
      />

    </div>

  </>
);

}