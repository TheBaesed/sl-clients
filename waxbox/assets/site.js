(function () {
  "use strict";

  // Menu: every category open on wide screens; on phones, only the first, so the list stays short.
  if (window.matchMedia && window.matchMedia("(max-width: 760px)").matches) {
    Array.prototype.slice.call(document.querySelectorAll("details.cat")).forEach(function (d, i) { if (i > 0) d.open = false; });
  }

  // Open status, in Eastern time: [open, close] in minutes after midnight, by day (0 = Sunday).
  var HOURS = { 2: [600, 1140], 3: [600, 1140], 4: [600, 1140], 5: [600, 1140], 6: [600, 1020] };
  var NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var parts;
  try {
    parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23", year: "numeric"
    }).formatToParts(new Date());
  } catch (e) { return; }
  var get = function (t) {
    for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value;
    return "";
  };
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = get("year");
  var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  var mins = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
  if (day < 0 || isNaN(mins)) return;

  var row = document.querySelector('#hours [data-day="' + day + '"]');
  if (row) row.classList.add("today");

  var fmt = function (m) {
    var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + (mm < 10 ? "0" : "") + mm + " " + ap;
  };
  var today = HOURS[day], text, open = false;
  if (today && mins >= today[0] && mins < today[1]) {
    open = true;
    text = "Open now until " + fmt(today[1]);
  } else if (today && mins < today[0]) {
    text = "Opens today at " + fmt(today[0]);
  } else {
    for (var i = 1; i <= 7; i++) {
      var d = (day + i) % 7;
      if (HOURS[d]) { text = "Closed now. Opens " + (i === 1 ? "tomorrow" : NAMES[d]) + " at " + fmt(HOURS[d][0]); break; }
    }
  }
  var status = document.getElementById("status");
  if (status && text) {
    status.textContent = text;
    if (!open) status.classList.add("closed");
    status.hidden = false;
  }

})();
