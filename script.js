
document.addEventListener('DOMContentLoaded', function() {

  // 1. Button click alert
  const alertBtn = document.getElementById('alertBtn');
  if (alertBtn) {
    alertBtn.addEventListener('click', function() {
      alert('🚀 Hello! This is an interactive alert from script.js');
    });
  }

  // 2. Change text when button is clicked
  const textChanger = document.getElementById('textChangerBtn');
  const demoPara = document.getElementById('demoText');
  if (textChanger && demoPara) {
    textChanger.addEventListener('click', function() {
      demoPara.textContent = '✨ The text has been magically updated! (via JavaScript)';
      demoPara.style.fontWeight = 'bold';
    });
  }

  // 3. Change background color using JavaScript (whole page)
  const bgBtn = document.getElementById('bgColorBtn');
  if (bgBtn) {
    bgBtn.addEventListener('click', function() {
      // gentle random pastel
      const hue = Math.floor(Math.random() * 360);
      document.body.style.backgroundColor = `hsl(${hue}, 70%, 85%)`;
    });
  }

  // 4. Display current date and time (via alert, also could insert into DOM)
  const dateBtn = document.getElementById('dateBtn');
  if (dateBtn) {
    dateBtn.addEventListener('click', function() {
      const now = new Date();
      const dateStr = now.toLocaleString('en-US', { 
        weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      alert(`📅 Current date & time:\n${dateStr}`);
    });
  }

  // 5. Toggle light/dark mode (add/remove class on body)
  const toggleTheme = document.getElementById('toggleThemeBtn');
  if (toggleTheme) {
    toggleTheme.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');
      // optional store preference string
      const mode = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
      console.log(`Theme switched to ${mode}`);
    });
  }

  // 6. Show/hide a section (the table with its heading)
  const toggleSectionBtn = document.getElementById('toggleSectionBtn');
  if (toggleSectionBtn) {
    toggleSectionBtn.addEventListener('click', function() {
      // target: the table and its preceding h3 (approx)
      const table = document.querySelector('table');
      const tableHeading = document.querySelector('h3:has(+ table)');  // may not work in older browsers? alternative:
      let heading = document.querySelector('h3'); // first h3? but we want the "Current grades overview" one
      // better: use a more robust approach: find the h3 that is immediately before table
      const allH3 = document.querySelectorAll('h3');
      let targetHeading = null;
      for (let h of allH3) {
        if (h.textContent.includes('Current grades overview')) {
          targetHeading = h;
          break;
        }
      }
      if (table) {
        if (table.style.display === 'none') {
          table.style.display = 'table';
          if (targetHeading) targetHeading.style.display = 'block';
        } else {
          table.style.display = 'none';
          if (targetHeading) targetHeading.style.display = 'none';
        }
      }
    });
  }

  // additional: if we are on contact page, run TASK 4 validation logic
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();  // stop actual submission

      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Validate fields are not empty
      if (fullName === '' || email === '' || message === '') {
        alert('❌ Error: All fields must be filled out.');
        return;
      }

      // Check email contains @
      if (!email.includes('@')) {
        alert('❌ Error: Email must contain "@".');
        return;
      }

      // Success message
      alert('✅ Success! Form submitted (demo validation). Thank you.');
      // optional: clear or further action
    });
  }

}); // end DOMContentLoaded
