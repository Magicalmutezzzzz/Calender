import { useState, useEffect } from "react";
import "./App.css";

function Header({ month, prevMonth, nextMonth, appointments }) {
  return (
    <>
      <div className="topBar">

        <div className="logoSection">
          <div className="logo">🦷</div>

          <div>
            <h1>Dentist Calendar</h1>
            <p>Healthy Smile • Better Care</p>
          </div>
        </div>

        <div className="stats">

          <div className="statCard">
            <h2>{appointments.length}</h2>
            <span>Total Appointments</span>
          </div>

          <div className="statCard">
            <h2>{new Date().getDate()}</h2>
            <span>Today's Date</span>
          </div>

          <div className="statCard">
            <h2>100%</h2>
            <span>Patient Care</span>
          </div>

        </div>

      </div>

      <div className="calendarHeader">

        <button
          onClick={prevMonth}
          aria-label="Previous Month"
        >
          ◀
        </button>

        <h2>
          {month.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <button
          onClick={nextMonth}
          aria-label="Next Month"
        >
          ▶
        </button>

      </div>
    </>
  );
}

function Calendar({
  month,
  selectedDate,
  setSelectedDate,
}) {

  const year = month.getFullYear();
  const currentMonth = month.getMonth();

  const firstDay = new Date(year, currentMonth, 1).getDay();

  const totalDays = new Date(
    year,
    currentMonth + 1,
    0
  ).getDate();

  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= totalDays; i++) {
    days.push(new Date(year, currentMonth, i));
  }

  return (
    <div className="calendarContainer">

      <div className="weekdays">

        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>

      </div>

      <div className="calendarGrid">

        {days.map((day, index) => (

          day ? (

            <button
              key={index}
              className={`day ${
                selectedDate &&
                day.toDateString() ===
                  selectedDate.toDateString()
                  ? "active"
                  : ""
              }`}
              onClick={() => {
                setSelectedDate(day);
                console.log(
                  "[Analytics] Date Selected"
                );
              }}
            >
              {day.getDate()}
            </button>

          ) : (

            <div
              key={index}
              className="emptyDay"
            ></div>

          )

        ))}

      </div>

    </div>
  );
}

function AppointmentForm({
  selectedDate,
  appointments,
  setAppointments,
}) {
  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");

  const sanitize = (text) =>
    text.replace(/[<>]/g, "").trim();

  const addAppointment = () => {
    if (!patient || !doctor || !time) {
      setError("Please fill all fields.");
      return;
    }

    const safePatient = sanitize(patient);
    const safeDoctor = sanitize(doctor);

    const newAppointment = {
      id: Date.now(),
      patient: safePatient,
      doctor: safeDoctor,
      time,
      date: selectedDate.toDateString(),
    };

    setAppointments([...appointments, newAppointment]);

    console.log("[Analytics] Appointment Added");

    setPatient("");
    setDoctor("");
    setTime("");
    setError("");
  };

  return (
    <div className="formCard">

      <h3>
        Appointment
      </h3>

      <p className="selectedDate">
        {selectedDate.toDateString()}
      </p>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <input
        type="text"
        placeholder="Patient Name"
        value={patient}
        onChange={(e) =>
          setPatient(e.target.value)
        }
        aria-label="Patient Name"
      />

      <input
        type="text"
        placeholder="Doctor Name"
        value={doctor}
        onChange={(e) =>
          setDoctor(e.target.value)
        }
        aria-label="Doctor Name"
      />

      <input
        type="time"
        value={time}
        onChange={(e) =>
          setTime(e.target.value)
        }
        aria-label="Appointment Time"
      />

      <button onClick={addAppointment}>
        Add Appointment
      </button>

    </div>
  );
}

function AppointmentList({
  appointments,
  selectedDate,
  setAppointments,
}) {

  const filteredAppointments =
    appointments.filter(
      (item) =>
        item.date ===
        selectedDate.toDateString()
    );

  const deleteAppointment = (id) => {

    setAppointments(
      appointments.filter(
        (item) => item.id !== id
      )
    );

    console.log(
      "[Analytics] Appointment Deleted"
    );
  };

  return (
    <div className="appointmentCard">

      <h3>
        Appointments
      </h3>

      {filteredAppointments.length === 0 ? (

        <div className="emptyState">

          <h2>🗓️</h2>

          <p>
            No appointments scheduled.
          </p>

        </div>

      ) : (

        filteredAppointments.map((item) => (

          <div
            key={item.id}
            className="appointmentItem"
          >

            <div>

              <h4>
                {item.patient}
              </h4>

              <p>
                Dr. {item.doctor}
              </p>

              <small>
                🕒 {item.time}
              </small>

            </div>

            <button
              className="deleteBtn"
              onClick={() =>
                deleteAppointment(item.id)
              }
            >
              ✕
            </button>

          </div>

        ))

      )}

    </div>
  );
}

export default function App() {

  const [month, setMonth] = useState(new Date());

  const [selectedDate, setSelectedDate] = useState(new Date());

  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    console.log("[Analytics] Dentist Calendar Loaded");

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);

  }, []);

  const prevMonth = () => {

    setMonth(
      new Date(
        month.getFullYear(),
        month.getMonth() - 1,
        1
      )
    );

    console.log("[Analytics] Previous Month");

  };

  const nextMonth = () => {

    setMonth(
      new Date(
        month.getFullYear(),
        month.getMonth() + 1,
        1
      )
    );

    console.log("[Analytics] Next Month");

  };

  if (loading) {

    return (

      <div className="loadingScreen">

        <div className="loader"></div>

        <h1>Loading Dentist Calendar...</h1>

      </div>

    );

  }

  return (

    <div className="container">

      <Header
        month={month}
        prevMonth={prevMonth}
        nextMonth={nextMonth}
        appointments={appointments}
      />

      <div className="mainContent">

        <div className="leftPanel">

          <Calendar
            month={month}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />

        </div>

        <div className="rightPanel">

          <AppointmentForm
            selectedDate={selectedDate}
            appointments={appointments}
            setAppointments={setAppointments}
          />

          <AppointmentList
            appointments={appointments}
            selectedDate={selectedDate}
            setAppointments={setAppointments}
          />

        </div>

      </div>

    </div>

  );

}

