"use client";

import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { assets, events } from "./details";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const days = Array.from({ length: 31 }, (_, index) => index + 1);
const decemberStart = new Date(Date.UTC(2026, 11, 1)).getUTCDay();
const weddingDays = events.map((event) => Number(event.dateTime.slice(8, 10)));

export function PersonalLetter() {
  return (
    <section className="ff-letter-scene ff-scene" data-ff-scene aria-labelledby="ff-letter-title">
      <div className="ff-wrap">
        <h2 id="ff-letter-title" data-ff-reveal>A letter for you</h2>
        <details className="ff-personal-letter">
          <summary>
            <span className="ff-envelope" aria-hidden="true"><span className="ff-envelope-flap" /><span className="ff-envelope-wax">F&amp;F</span></span>
            <span className="ff-letter-open">Open our letter</span>
            <span className="ff-letter-fold">Fold our letter</span>
          </summary>
          <div className="ff-letter-paper">
            <p>Dear family and friends,</p>
            <p>To share this day with the people who have loved and guided us would mean more than we can say. We would be honoured to have you with us as we begin our life together.</p>
            <p>Please keep us in your duas.</p>
            <p className="ff-signature">Farhan &amp; Fathima</p>
          </div>
        </details>
      </div>
    </section>
  );
}

export function WeddingCalendar() {
  const [selected, setSelected] = useState(0);
  const event = events[selected];

  return (
    <section className="ff-wedding-calendar" aria-label="Wedding calendar" data-ff-reveal>
      <h3>December <span>2026</span></h3>
      <div className="ff-calendar-days">
        {weekdays.map((day) => <span className="ff-calendar-weekday" key={day} aria-hidden="true">{day}</span>)}
        {Array.from({ length: decemberStart }, (_, index) => <span key={-index - 1} aria-hidden="true" />)}
        {days.map((day) => {
          const index = weddingDays.indexOf(day);
          return index < 0 ? <span key={day} aria-hidden="true">{day}</span> : (
            <button key={day} type="button" aria-label={events[index].name + ", " + events[index].date}
              aria-pressed={index === selected} onClick={() => setSelected(index)}
            >{day}</button>
          );
        })}
      </div>
      <div className="ff-calendar-note">
        <p aria-live="polite"><strong>{event.name}</strong><span>{event.date}{event.time ? " · " + event.time : ""}</span></p>
        <a href={assets + "/" + event.calendar} className="ff-stationery-link" download><CalendarPlus aria-hidden="true" size={15} />Save {event.name}</a>
      </div>
    </section>
  );
}
