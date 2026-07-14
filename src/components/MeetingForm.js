import { useState,useEffect } from "react";

import {
     scheduleMeeting,
    getInvestors
 } from "./meetingService";
import { getAuth } from "firebase/auth";
const auth = getAuth();

export default function MeetingForm(){

const [meeting, setMeeting] = useState({
  title: "",
  investorId: "",
  entrepreneurId: auth.currentUser?.uid || "",
  date: "",
  startTime: "",
  endTime: ""
});

const [investors, setInvestors] = useState([]);

useEffect(() => {
  loadInvestors();
}, []);

const loadInvestors = async () => {
  const data = await getInvestors();

  console.log(data);

  setInvestors(data);
};
const handleChange=(e)=>{

setMeeting({

...meeting,

[e.target.name]:e.target.value

})

}

const handleSubmit=async(e)=>{

e.preventDefault();

await scheduleMeeting(meeting);

alert("Meeting Scheduled");

}

return(

<form
className="meeting-form"
onSubmit={handleSubmit}
>

<input
name="title"
placeholder="Meeting Title"
onChange={handleChange}
/>
<select
  name="investorId"
  value={meeting.investorId}
  onChange={handleChange}
>

  <option value="">
    Select Investor
  </option>

  {

    investors.map((investor)=>(

      <option
        key={investor.id}
        value={investor.id}
      >

        {investor.name}

      </option>

    ))

  }

</select>

<input
type="date"
name="date"
onChange={handleChange}
/>

<input
type="time"
name="startTime"
onChange={handleChange}
/>

<input
type="time"
name="endTime"
onChange={handleChange}
/>

<button>

Schedule Meeting

</button>

</form>

)

}

