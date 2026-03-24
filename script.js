// Splash screen logic
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    document.getElementById('splash').classList.add('hide');
  }, 2000); // Splash displayed for 2 seconds
});

let water = 0;
let goal = 2000;
let reminderInterval;
document.getElementById('today').innerText = new Date().toDateString();

function switchTab(tab, btn) {
  document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
  document.getElementById(tab).classList.add('active');
  document.querySelectorAll('.bottom-nav button').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
}

function addWater(amount) {
  water += amount;
  if (water > goal) water = goal;
  updateProgress();
}

function updateProgress() {
  const percent = Math.round((water / goal) * 100);
  document.getElementById('waterAmount').innerText = `${water}ml`;
  document.getElementById('percent').innerText = `${percent}%`;
  const circle = document.getElementById('progress');
  const radius = 85;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  circle.style.strokeDashoffset = offset;
  if (percent === 100) showPopup();
}

function setGoal() {
  const val = parseInt(document.getElementById('goalInput').value);
  if (val > 0) {
    goal = val;
    document.getElementById('goalAmount').innerText = goal;
    alert(`Goal set to ${goal}ml`);
    updateProgress();
  }
}

function resetGoal() {
  water = 0;
  updateProgress();
}

function showPopup() {
  document.getElementById('popup').style.display = 'flex';
  const list = document.getElementById('achievementList');
  const li = document.createElement('li');
  li.textContent = `Goal achieved on ${new Date().toLocaleString()}`;
  list.appendChild(li);
}

function closePopup() {
  document.getElementById('popup').style.display = 'none';
}

function setReminder() {
  const mins = parseInt(document.getElementById('reminderTime').value);
  if (reminderInterval) clearInterval(reminderInterval);
  reminderInterval = setInterval(() => {
    alert('💧 Time to drink water!');
  }, mins * 60000);
}

// Bluetooth connection (Cordova only)
async function connectHC05() {
  if (!window.bluetoothSerial) {
    alert('HC-05 requires Cordova BluetoothSerial plugin.');
    return;
  }
  bluetoothSerial.connect(
    '00:21:13:00:00:00', // replace with your HC-05 address
    () => {
      document.getElementById('btStatus').innerText = 'Status: Connected to HC-05';
      document.getElementById('connectionStatus').innerText = '🟢 Bottle Connected';
    },
    () => {
      alert('Connection failed.');
      document.getElementById('btStatus').innerText = 'Status: Disconnected';
    }
  );
}