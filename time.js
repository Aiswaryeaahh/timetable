// 1. Store timetable data
const timetable = {
  Monday: [
    { time: "9:00 - 10:00", subject: "DBMS" },
    { time: "10:15 - 11:15", subject: "Elective" },
    { time: "11:15 - 12:15", subject: "COA" },
    { time: "1:15 - 2:15", subject: "Maths" },
    { time: "2:15 - 3:15", subject: "DBMS" },
    { time: "3:15 - 4:15", subject: "Honours" }
  ]
};

// 2. Get today's day
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];/*array of 
day name*/
const todayIndex = new Date().getDay();
const today = days[todayIndex];

// 3. Set heading
document.getElementById("day-title").textContent = `${today} Timetable`;

// 4. Get table body
const tableBody = document.getElementById("timetable-body");

// 5. Check if timetable exists for today
if (timetable[today]) {
  timetable[today].forEach(period => {
    const row = document.createElement("tr");

    const timeCell = document.createElement("td");
    timeCell.textContent = period.time;

    const subjectCell = document.createElement("td");
    subjectCell.textContent = period.subject;

    row.appendChild(timeCell);
    row.appendChild(subjectCell);
    tableBody.appendChild(row);
  });
} else {
  tableBody.innerHTML = "<tr><td colspan='2'>No classe today 🎉</td></tr>";
}
