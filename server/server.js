app.post("/event", (req, res) => {
  const { message } = req.body;

  console.log("Received message:", message);

  let text = message.toLowerCase();

  // 🎯 Extract title
  let title = "Event";
  if (text.includes("exam")) title = "Exam";
  else if (text.includes("lab")) title = "Lab";
  else if (text.includes("meeting")) title = "Meeting";
  else if (text.includes("class")) title = "Class";

  // 🎯 Extract date
  let date = "Today";
  if (text.includes("tomorrow")) date = "Tomorrow";
  else if (text.includes("monday")) date = "Monday";
  else if (text.includes("tuesday")) date = "Tuesday";
  else if (text.includes("wednesday")) date = "Wednesday";
  else if (text.includes("thursday")) date = "Thursday";
  else if (text.includes("friday")) date = "Friday";

  // 🎯 Extract time using regex
  let time = "Not specified";

  const timeMatch = text.match(/(\d{1,2})(am|pm)?/);

  if (timeMatch) {
    let hour = timeMatch[1];
    let period = timeMatch[2];

    if (!period) {
      // guess AM/PM
      if (hour >= 1 && hour <= 11) {
        period = "AM";
      } else {
        period = "PM";
      }
    } else {
      period = period.toUpperCase();
    }

    time = `${hour} ${period}`;
  }

  const extracted = { title, date, time };

  console.log("Extracted Data:", extracted);

  res.json({
    message: "Event processed successfully",
    data: extracted,
  });
});