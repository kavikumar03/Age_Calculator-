// ============================================
//   Age Calculator — script.js
//   Live ticking Hours, Minutes, Seconds
// ============================================

// Set max date = today so future dates are blocked
document.getElementById('dob').max = new Date().toISOString().split('T')[0];

let birthDate    = null;
let tickInterval = null;

// ── Format number with commas ────────────────
function fmt(n) {
  return Math.floor(n).toLocaleString();
}

// ── Main calculate ───────────────────────────
function calculate() {
  const dobVal = document.getElementById('dob').value;

  if (!dobVal) {
    alert('Please enter your date of birth!');
    return;
  }

  birthDate = new Date(dobVal);
  const now  = new Date();

  if (birthDate > now) {
    alert('Date of birth cannot be in the future!');
    return;
  }

  // ── Age: Years, Months, Days ─────────────────
  let years  = now.getFullYear()  - birthDate.getFullYear();
  let months = now.getMonth()     - birthDate.getMonth();
  let days   = now.getDate()      - birthDate.getDate();

  if (days < 0) {
    months--;
    // days in the previous month
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // Total months lived (for display)
  const totalMonths = years * 12 + months;

  // Total days lived
  const msLived   = now - birthDate;
  const totalDays = Math.floor(msLived / 86400000);

  // ── Set age fields ───────────────────────────
  document.getElementById('res-years').textContent  = years;
  document.getElementById('res-months').textContent = totalMonths;
  document.getElementById('res-days').textContent   = fmt(totalDays);

  // ── Show results ─────────────────────────────
  document.getElementById('results').classList.remove('hidden');

  // ── Activate live dot ────────────────────────
  document.getElementById('dot-s').classList.add('active');

  // ── Start live tick ──────────────────────────
  if (tickInterval) clearInterval(tickInterval);

  updateLive();                          // run immediately
  tickInterval = setInterval(updateLive, 1000);
}

// ── Live tick: runs every second ─────────────
function updateLive() {
  if (!birthDate) return;

  const ms      = new Date() - birthDate;
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(ms / 60000);
  const hours   = Math.floor(ms / 3600000);

  setLive('live-hours',   fmt(hours));
  setLive('live-minutes', fmt(minutes));
  setLive('live-seconds', fmt(seconds));
}

// ── Update value with flip animation ─────────
function setLive(id, value) {
  const el = document.getElementById(id);
  if (!el) return;

  if (el.textContent !== value) {
    el.classList.remove('flip');
    // force reflow so animation re-triggers
    void el.offsetWidth;
    el.classList.add('flip');
    el.textContent = value;
  }
}