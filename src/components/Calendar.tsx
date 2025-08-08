import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

interface CalendarProps {
  events: any[];
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ events, className }) => {
  return (
    <div className={className} aria-label="Event calendar">
      <FullCalendar plugins={[dayGridPlugin]} initialView="dayGridMonth" events={events} />
    </div>
  );
};

export default Calendar;
