
import { useState } from "react";

function CalendarPage({ documents }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ];

  function parseDate(value) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m, d] = value.split("-").map(Number);
      return new Date(y, m - 1, d);
    }

    return new Date(value);
  }

  function getDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;
  }

  function getDocumentsForDay(day) {
    const date = getDateKey(new Date(year, month, day));

    return documents.filter((doc) => {
      return getDateKey(parseDate(doc.expiry_date)) === date;
    });
  }

  const selectedDocuments = selectedDate
    ? getDocumentsForDay(selectedDate.getDate())
    : [];

  function changeMonth(direction) {
    setCurrentMonth(
      new Date(year, month + direction, 1)
    );
    setSelectedDate(null);
  }

  return (
    <div className="calendar-page">

      <div className="calendar-header">
        <div>
          <h1>Expiry Calendar</h1>
          <p>Keep track of your document expiration dates.</p>
        </div>

        <div className="month-navigation">
          <button onClick={() => changeMonth(-1)}>‹</button>

          <h2>
            {currentMonth.toLocaleDateString("en-IN", {
              month: "long",
              year: "numeric"
            })}
          </h2>

          <button onClick={() => changeMonth(1)}>›</button>
        </div>
      </div>

      <div className="calendar-container">

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div className="calendar-weekday" key={day}>
              {day}
            </div>
          ))}

          {days.map((day, index) => {
            if (!day) {
              return <div key={`empty-${index}`} />;
            }

            const dayDocuments = getDocumentsForDay(day);

            const isSelected =
              selectedDate &&
              selectedDate.getDate() === day &&
              selectedDate.getMonth() === month &&
              selectedDate.getFullYear() === year;

            return (
              <button
                key={day}
                className={`calendar-day ${isSelected ? "selected-day" : ""}`}
                onClick={() =>
                  setSelectedDate(new Date(year, month, day))
                }
              >
                <span>{day}</span>

                {dayDocuments.map((doc) => (
                  <span
                    key={doc.id}
                    className={`calendar-dot ${doc.status.toLowerCase().replace(" ", "-")}`}
                    title={doc.name}
                  />
                ))}
              </button>
            );
          })}
        </div>

      </div>

      <div className="calendar-details">
        <h3>
          {selectedDate
            ? selectedDate.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
              })
            : "Select a date"}
        </h3>

        {selectedDate && selectedDocuments.length === 0 && (
          <p>No documents expire on this date.</p>
        )}

        {selectedDocuments.map((doc) => (
          <div className="calendar-document" key={doc.id}>
            <div>
              <strong>{doc.name}</strong>
              <p>{doc.category}</p>
            </div>

            <span className={`status ${doc.status.toLowerCase().replace(" ", "-")}`}>
              {doc.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}

export default CalendarPage;
