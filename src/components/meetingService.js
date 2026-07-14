import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
    onSnapshot,
 orderBy,
  query,
  where
} from "firebase/firestore";

import { db } from "./FirebaseConfig";

const meetingRef = collection(db, "meetings");

// Schedule Meeting
export const scheduleMeeting = async (meeting) => {

  const q = query(
    meetingRef,
    where("investorId", "==", meeting.investorId),
    where("date", "==", meeting.date)
  );

  const snapshot = await getDocs(q);

  let conflict = false;

  snapshot.forEach((item) => {

    const data = item.data();

    if (data.startTime === meeting.startTime) {
      conflict = true;
    }

  });

  if (conflict) {

    alert("Time slot already booked");

    return;
  }

  await addDoc(meetingRef, {

    ...meeting,

    status: "Pending"

  });

};

// Get Meetings
export const subscribeToMeetings = (callback) => {

  const q = query(
    meetingRef,
    orderBy("date", "asc")
  );

  return onSnapshot(q, (snapshot) => {

    const meetings = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    callback(meetings);

  });

};

// Accept
export const acceptMeeting = async(id)=>{

    await updateDoc(
        doc(db,"meetings",id),
        {
            status:"Accepted"
        }
    )

}

// Reject
export const rejectMeeting = async(id)=>{

    await updateDoc(
        doc(db,"meetings",id),
        {
            status:"Rejected"
        }
    )

}
export const getInvestors = async () => {

  const q = query(
    collection(db, "users"),
    where("role", "==", "investor")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

};