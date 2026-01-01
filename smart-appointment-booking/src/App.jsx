import { useState, useEffect } from "react";

function App() {

  function deleteAppointment(id) {
    const filteredAppointments = appointments.filter(
      (item) => item.id !== id
    );

    setAppointments(filteredAppointments);
  }


  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [appointments, setAppointments] = useState(() => {
  const saved = localStorage.getItem("appointments");
  return saved ? JSON.parse(saved) : [];
});
 

useEffect(() => {
  localStorage.setItem(
    "appointments",
    JSON.stringify(appointments)
  )
}, [appointments]);


  function handleSubmit(e) {
    e.preventDefault(); 

    if (!service || !date || !time) {
      alert("Please fill all fields");
      return;
    }

   const isBooked = appointments.some(
    (item) => item.date === date && item.time === time
   );

   if (isBooked) {
    alert("This time slot is alerady booked");
    return;
   }
 
    const id =crypto.randomUUID();
    const newAppointment = {
      id,
      service,
      date,
      time,
    };

    setAppointments([...appointments, newAppointment]);

    setService("");
    setDate("");
    setTime("");
  }

  return (
    <div>
      <h1>Smart Appointment Booking</h1>

      <form onSubmit={handleSubmit}>
        <label>Service</label>
        <input
          type="text"
          value={service}
          onChange={(e) => setService(e.target.value)}
        />

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <label>Time</label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <button>Add Appointment</button>
      </form>

      <hr />

      
      <h2>Appointments</h2>

      {appointments.length === 0 && <p>No appointments yet</p>}

      {appointments.map((item) => (
        <div key={item.id}>
          <p>
            {item.service} – {item.date} at {item.time}
          </p>

          <button onClick={() => deleteAppointment(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
