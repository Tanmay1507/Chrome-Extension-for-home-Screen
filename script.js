// Default Settings
const defaults = {
  name: "Tanmay",
  color: "#ffffff",
  bgImage: "jpg.jpg",
  bgBlur: "8"
};

// Load settings from LocalStorage or use defaults
function loadSettings() {
  const savedName = localStorage.getItem('userName') || defaults.name;
  const savedColor = localStorage.getItem('themeColor') || defaults.color;
  const savedBg = localStorage.getItem('bgImage') || defaults.bgImage;
  const savedBlur = localStorage.getItem('bgBlur') || defaults.bgBlur;

  // Apply settings to the UI
  applySettings(savedName, savedColor, savedBg, savedBlur);

  // Sync Input Fields with saved data
  if (document.getElementById('nameInput')) {
    document.getElementById('nameInput').value = savedName;
  }
  if (document.getElementById('colorInput')) {
    document.getElementById('colorInput').value = savedColor;
  }
  if (document.getElementById('opacityRange')) {
    document.getElementById('opacityRange').value = savedBlur;
  }
}

// Apply settings to DOM using CSS Variables
function applySettings(name, color, bg, blur) {
  window.userName = name;

  document.documentElement.style.setProperty('--primary-color', color);
  document.documentElement.style.setProperty('--bg-blur', `${blur}px`);
  
  // Handle background (could be a local filename, URL, or Base64 data)
  const bgValue = `url('${bg}')`;
  document.documentElement.style.setProperty('--bg-image', bgValue);

  updateGreeting();
}

// Timer and Greeting Logic
function startTimeAndGreetings() {
  const today = new Date();
  let h = today.getHours();
  let m = String(today.getMinutes()).padStart(2, "0");
  let s = String(today.getSeconds()).padStart(2, "0");

  const clockElement = document.getElementById("clock");
  if (clockElement) {
    clockElement.textContent = `${h}:${m}:${s}`;
  }

  updateGreeting(h);
  setTimeout(startTimeAndGreetings, 1000);
}

function updateGreeting(h) {
  if (h === undefined) h = new Date().getHours();
  const name = window.userName || defaults.name;
  const greetings = document.getElementById("greetings");

  if (greetings) {
    if (h < 12) greetings.textContent = `Good Morning, ${name}!`;
    else if (h < 18) greetings.textContent = `Good Afternoon, ${name}!`;
    else greetings.textContent = `Good Evening, ${name}!`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  startTimeAndGreetings();

  const editDiv = document.querySelector('.edit');
  const editButton = document.querySelector('.editButton');
  const saveBtn = document.getElementById('saveBtn');
  const fileInput = document.getElementById('fileInput');
  const opacityRange = document.getElementById('opacityRange');

  // 1. Toggle Settings Panel
  editButton.addEventListener('click', (e) => {
    e.stopPropagation();
    editDiv.classList.toggle('active');
  });

  document.addEventListener('click', (e) => {
    if (!editDiv.contains(e.target)) {
      editDiv.classList.remove('active');
    }
  });

  // 2. Theme Presets Logic
  document.querySelectorAll('.theme-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const selectedBg = dot.getAttribute('data-bg');
      document.documentElement.style.setProperty('--bg-image', `url('${selectedBg}')`);
      localStorage.setItem('bgImage', selectedBg);
    });
  });

  // 3. File Upload Logic (Background from File Explorer)
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64Image = event.target.result;
          document.documentElement.style.setProperty('--bg-image', `url('${base64Image}')`);
          localStorage.setItem('bgImage', base64Image);
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 4. Real-time Opacity/Blur Update
  if (opacityRange) {
    opacityRange.addEventListener('input', (e) => {
      const blurVal = e.target.value;
      document.documentElement.style.setProperty('--bg-blur', `${blurVal}px`);
    });
  }

  // 5. Save Final Settings
  saveBtn.addEventListener('click', () => {
    const newName = document.getElementById('nameInput')?.value.trim() || defaults.name;
    const newColor = document.getElementById('colorInput')?.value || defaults.color;
    const newBlur = opacityRange?.value || defaults.bgBlur;

    localStorage.setItem('userName', newName);
    localStorage.setItem('themeColor', newColor);
    localStorage.setItem('bgBlur', newBlur);

    // Final application
    applySettings(newName, newColor, localStorage.getItem('bgImage') || defaults.bgImage, newBlur);
    
    editDiv.classList.remove('active');
  });
});