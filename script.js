const hour = document.getElementById('hour');
const minute = document.getElementById('minute');
const second = document.getElementById('second');
const digital = document.getElementById('digital');

function updateClock() {
  const now = new Date();

  const hr = now.getHours();
  const min = now.getMinutes();
  const sec = now.getSeconds();

  const hrDeg = (hr % 12) * 30 + min * 0.5;
  const minDeg = min * 6;
  const secDeg = sec * 6;

  hour.style.transform = `translateX(-50%) rotate(${hrDeg}deg)`;
  minute.style.transform = `translateX(-50%) rotate(${minDeg}deg)`;
  second.style.transform = `translateX(-50%) rotate(${secDeg}deg)`;

  digital.textContent = now.toLocaleTimeString('en-GB'); // 24-hour format
}

setInterval(updateClock, 1000);
updateClock();
