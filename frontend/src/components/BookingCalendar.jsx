import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function BookingCalendar({ onSelect }) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState(null);

  const slots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
    "5:00 PM",
    "6:00 PM",
    "7:00 PM"
  ];

  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const isPastSlot = (slot) => {
    const now = new Date();

    const [time, modifier] = slot.split(" ");
    let [hours, minutes] = time.split(":");
    hours = parseInt(hours);
    minutes = parseInt(minutes);

    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    const slotTime = new Date(selectedDate);
    slotTime.setHours(hours, minutes, 0, 0);

    return (
      selectedDate.toDateString() === now.toDateString() &&
      slotTime < now
    );
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
    onSelect(selectedDate, slot); // ✅ send data to parent
  };

  const isWeekend = (date) => {
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  return day === 0 || day === 6;
};


  return (
    <div style={{ display: "flex", gap: "40px", marginTop: "20px" }}>
      
      {/* LEFT: CALENDAR */}
      <Calendar
        onChange={(date) => {
          setSelectedDate(date);
          setSelectedSlot(null);
          onSelect(null, null); // reset parent state
        }}
        value={selectedDate}
        tileDisabled={({ date }) => isPastDate(date)}
      />

      {/* RIGHT: TIME SLOTS */}
      <div>
        <h4>{selectedDate.toDateString()}</h4>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 120px)",
            gap: "12px",
          }}
        >
          {slots.map((slot) => {
            const disabled = isWeekend(selectedDate) || isPastSlot(slot);


            return (
              <button
                key={slot}
                disabled={disabled}
                onClick={() => handleSlotSelect(slot)}
                style={{
                  padding: "10px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  backgroundColor:
                    selectedSlot === slot ? "#0A66C2" : "#fff",
                  color: disabled
                    ? "#999"
                    : selectedSlot === slot
                    ? "#fff"
                    : "#000",
                  cursor: disabled ? "not-allowed" : "pointer",
                  opacity: disabled ? 0.6 : 1,
                }}
              >
                {slot}
              </button>
            );
          })}
        </div>

        {selectedSlot && (
          <p style={{ marginTop: "10px", color: "green" }}>
            Selected: {selectedSlot}
          </p>
        )}
      </div>
    </div>
  );
}

export default BookingCalendar;
