import React from "react";
import {
  acceptMeeting,
  rejectMeeting
} from "./meetingService";

export default function MeetingCard({ meeting, userRole }) {

  const handleAccept = async () => {
    await acceptMeeting(meeting.id);
  };

  const handleReject = async () => {
    await rejectMeeting(meeting.id);
  };

  return (
    <div className="meeting-card">

      <h3>{meeting.title}</h3>

      <p><strong>Date:</strong> {meeting.date}</p>

      <p>
        <strong>Time:</strong> {meeting.startTime} - {meeting.endTime}
      </p>

      <p>
        <strong>Status:</strong> {meeting.status}
      </p>

      {userRole === "Investor" && meeting.status === "Pending" && (
        <div className="meeting-actions">

          <button onClick={handleAccept}>
            Accept
          </button>

          <button onClick={handleReject}>
            Reject
          </button>

        </div>
      )}

    </div>
  );
}