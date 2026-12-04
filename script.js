// SyntaxHeist Website Core JavaScript

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initFaqAccordion();
  initTimelineFilter();
  initRegistrationForm();
});

/* 1. Mobile Navigation Toggle */
function initNavigation() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

/* 2. FAQ Accordion Toggle */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => otherItem.classList.remove('active'));

        // Toggle clicked item
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

/* 3. Schedule Timeline Filtering */
function initTimelineFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterDay = btn.getAttribute('data-day');

      timelineItems.forEach(item => {
        if (filterDay === 'all' || item.getAttribute('data-day') === filterDay) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* 4. Registration Form & Dynamic Member Fields */
function initRegistrationForm() {
  const form = document.getElementById('registrationForm');
  const teamSizeSelect = document.getElementById('teamSize');
  const dynamicContainer = document.getElementById('dynamicMembersContainer');
  const confirmationBox = document.getElementById('confirmationBox');
  const summaryContent = document.getElementById('summaryContent');

  if (!form) return;

  // Render initial dynamic member fields (Default team size: 4 -> Lead + 3 Members)
  renderMemberFields(parseInt(teamSizeSelect.value, 10));

  teamSizeSelect.addEventListener('change', (e) => {
    const size = parseInt(e.target.value, 10);
    renderMemberFields(size);
  });

  function renderMemberFields(totalSize) {
    dynamicContainer.innerHTML = '';
    const additionalMembersCount = totalSize - 1;

    if (additionalMembersCount <= 0) {
      dynamicContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem;">Solo participant selected. No additional member details required.</p>';
      return;
    }

    for (let i = 1; i <= additionalMembersCount; i++) {
      const memberCard = document.createElement('div');
      memberCard.className = 'member-block';
      memberCard.innerHTML = `
        <h4>Member ${i + 1} Details</h4>
        <div class="form-grid">
          <div class="input-group">
            <label for="member${i}Name">Full Name *</label>
            <input type="text" id="member${i}Name" name="member${i}Name" placeholder="Member Name" required>
            <span class="error-msg">Please enter member's name.</span>
          </div>
          <div class="input-group">
            <label for="member${i}Email">Email Address *</label>
            <input type="email" id="member${i}Email" name="member${i}Email" placeholder="member@example.com" required>
            <span class="error-msg">Please enter a valid email.</span>
          </div>
        </div>
      `;
      dynamicContainer.appendChild(memberCard);
    }
  }

  // Handle Form Submission & Validation
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
      const group = input.closest('.input-group') || input.closest('.form-group-section');
      
      if (input.type === 'checkbox') {
        if (!input.checked) {
          group.classList.add('invalid');
          isValid = false;
        } else {
          group.classList.remove('invalid');
        }
      } else if (input.type === 'email') {
        const value = input.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!value || !emailPattern.test(value)) {
          group.classList.add('invalid');
          isValid = false;
        } else {
          input.value = value;
          group.classList.remove('invalid');
        }
      } else {
        if (!input.value.trim()) {
          group.classList.add('invalid');
          isValid = false;
        } else {
          group.classList.remove('invalid');
        }
      }
    });

    if (isValid) {
      // Gather Form Data
      const formData = {
        teamName: document.getElementById('teamName').value.trim(),
        teamSize: document.getElementById('teamSize').value,
        institution: document.getElementById('institution').value.trim(),
        track: document.getElementById('preferredTrack').value,
        leaderName: document.getElementById('leaderName').value.trim(),
        leaderEmail: document.getElementById('leaderEmail').value.trim(),
        leaderPhone: document.getElementById('leaderPhone').value.trim()
      };

      // Build Summary Display
      summaryContent.innerHTML = `
        <p><strong>Team Name:</strong> ${formData.teamName}</p>
        <p><strong>Team Size:</strong> ${formData.teamSize} Member(s)</p>
        <p><strong>Institution:</strong> ${formData.institution}</p>
        <p><strong>Track:</strong> ${formData.track}</p>
        <p><strong>Team Leader:</strong> ${formData.leaderName} (${formData.leaderEmail})</p>
        <p><strong>Contact:</strong> ${formData.leaderPhone}</p>
      `;

      // Hide Form and Show Confirmation
      form.style.display = 'none';
      confirmationBox.classList.remove('hidden');
    }
  });
}