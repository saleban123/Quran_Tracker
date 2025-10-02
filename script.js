// Global variables
const groups = [];
const students = [];
const lessons = [];
const homework = [];
let currentStudent = null;
let currentTeacherId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  // Add mobile menu toggle if needed
  addMobileMenuToggle();
});

// Mobile menu toggle
function addMobileMenuToggle() {
  const sidebar = document.querySelector('.sidebar');
  const mainContent = document.querySelector('.main-content');
  
  // Add hamburger menu for mobile
  if (window.innerWidth <= 768) {
    const hamburger = document.createElement('button');
    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    hamburger.className = 'mobile-menu-toggle';
    hamburger.style.cssText = `
      position: fixed;
      top: 20px;
      left: 20px;
      z-index: 1001;
      background: #667eea;
      color: white;
      border: none;
      padding: 10px;
      border-radius: 5px;
      font-size: 1.2rem;
      cursor: pointer;
    `;
    hamburger.onclick = () => {
      sidebar.classList.toggle('open');
    };
    document.body.appendChild(hamburger);
  }
}

// Login function
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    showNotification('Please fill in all fields', 'error');
    return;
  }

  showLoading(true);

  fetch("login.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  })
    .then(res => res.json())
    .then(data => {
      showLoading(false);
      console.log('Login response:', data); // Debug log
      if (data.success) {
        // Store teacher information
        currentTeacherId = data.teacher_id;
        
        // Hide login screen and show main app
        const loginScreen = document.getElementById("login");
        const appContainer = document.getElementById("app");
        
        if (loginScreen) {
          loginScreen.classList.remove("active");
        }
        
        if (appContainer) {
          appContainer.style.display = "flex";
          // Show dashboard screen
          showScreen('dashboard');
        }
        
        showNotification('Login successful!', 'success');
      } else {
        showNotification('Invalid email or password', 'error');
      }
    })
    .catch(error => {
      showLoading(false);
      showNotification('Login failed. Please try again.', 'error');
      console.error('Login error:', error);
    });
}

// Registration function
function register() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;
  
  // Validation
  if (!name || !email || !password || !confirmPassword) {
    showNotification('Please fill in all fields', 'error');
    return;
  }
  
  if (password !== confirmPassword) {
    showNotification('Passwords do not match', 'error');
    return;
  }
  
  if (password.length < 6) {
    showNotification('Password must be at least 6 characters long', 'error');
    return;
  }
  
  showLoading(true);
  
  fetch('register.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password })
  })
  .then(response => response.json())
  .then(data => {
    showLoading(false);
    if (data.success) {
      showNotification('Account created successfully! Please login.', 'success');
      showScreen('login');
      // Clear form
      document.getElementById('regName').value = '';
      document.getElementById('regEmail').value = '';
      document.getElementById('regPassword').value = '';
      document.getElementById('regConfirmPassword').value = '';
    } else {
      showNotification('Registration failed: ' + data.message, 'error');
    }
  })
  .catch(error => {
    showLoading(false);
    showNotification('Registration failed. Please try again.', 'error');
    console.error('Registration error:', error);
  });
}

// Logout function
function logout() {
  document.getElementById("app").style.display = "none";
  document.getElementById("login").classList.add("active");
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
  showNotification('Logged out successfully', 'info');
}

// Screen navigation
function showScreen(screenId) {
  // Hide all screens
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  
  // Show selected screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add("active");
  }
  
  // Update sidebar active state
  document.querySelectorAll(".menu-item").forEach(item => {
    item.classList.remove("active");
  });
  
  // Set active menu item
  const menuItem = document.querySelector(`[onclick="showScreen('${screenId}')"]`);
  if (menuItem) {
    menuItem.classList.add("active");
  }
  
  // Close mobile menu
  if (window.innerWidth <= 768) {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
      sidebar.classList.remove('open');
    }
  }
  
  // Load data for specific screens
  if (screenId === 'dashboard') {
    loadDashboardData();
    // Clear current student context when going to dashboard
    currentStudent = null;
  } else if (screenId === 'addStudent') {
    loadGroups();
  } else if (screenId === 'lesson') {
    // Show/hide student selection based on context
    const studentSelectGroup = document.querySelector('#lesson .form-group:first-child');
    if (studentSelectGroup) {
      if (currentStudent) {
        // Coming from student profile - hide student selection
        studentSelectGroup.style.display = 'none';
        // Load students but don't reset the selection
        loadStudentsForLessonPreserve();
      } else {
        // Coming from main menu - show student selection
        studentSelectGroup.style.display = 'block';
    loadStudentsForLesson();
      }
    } else {
      loadStudentsForLesson();
    }
  }
}

// Load dashboard data
function loadDashboardData() {
  loadGroups();
  loadStudents();
  loadStats();
}

// Load statistics
function loadStats() {
  // Update student count
  document.getElementById('totalStudents').textContent = students.length;
  
  // Update groups count
  document.getElementById('totalGroups').textContent = groups.length;
  
  // Update lessons count (today's lessons)
  const today = new Date().toISOString().split('T')[0];
  const todayLessons = lessons.filter(lesson => lesson.date === today);
  document.getElementById('totalLessons').textContent = todayLessons.length;
}

// Save group function
function saveGroup() {
  const name = document.getElementById("groupName").value.trim();
  
  if (!name) {
    showNotification('Please enter a group name', 'error');
    return;
  }

  showLoading(true);

  fetch("saveGroup.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, teacher_id: currentTeacherId })
  })
    .then(res => res.json())
    .then(data => {
      showLoading(false);
      if (data.success) {
        showNotification(`Group "${name}" created successfully!`, 'success');
        document.getElementById("groupName").value = "";
        loadGroups();
        showScreen('dashboard');
      } else {
        showNotification('Failed to create group', 'error');
      }
    })
    .catch(error => {
      showLoading(false);
      showNotification('Error creating group', 'error');
      console.error('Save group error:', error);
    });
}

// Save student function
function saveStudent() {
  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("parentEmail").value.trim();
  const groupId = document.getElementById("groupSelect").value;

  if (!name || !email || !groupId) {
    showNotification('Please fill out all fields', 'error');
    return;
  }

  showLoading(true);

    fetch("saveStudent.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, group: groupId, teacher_id: currentTeacherId })
    })
      .then(res => res.json())
      .then(data => {
      showLoading(false);
        if (data.success) {
        showNotification(`Student "${name}" added successfully!`, 'success');
        document.getElementById("studentName").value = "";
        document.getElementById("parentEmail").value = "";
        document.getElementById("groupSelect").value = "";
          loadStudents();
        showScreen('dashboard');
      } else {
        showNotification('Failed to add student', 'error');
        }
    })
    .catch(error => {
      showLoading(false);
      showNotification('Error adding student', 'error');
      console.error('Save student error:', error);
      });
}

// Load groups
function loadGroups() {
  fetch(`getGroups.php?teacher_id=${currentTeacherId}`)
    .then(res => res.json())
    .then(data => {
      groups.length = 0;
      data.forEach(g => groups.push(g));
      
      // Update group select
      const select = document.getElementById("groupSelect");
      if (select) {
        select.innerHTML = '<option value="">Choose a group</option>';
        groups.forEach(g => {
        const option = document.createElement("option");
        option.value = g.id;
        option.textContent = g.name;
        select.appendChild(option);
      });
      }
      
      renderStudentList();
    })
    .catch(error => {
      console.error('Load groups error:', error);
      showNotification('Error loading groups', 'error');
    });
}

// Load students
function loadStudents() {
  fetch(`getStudents.php?teacher_id=${currentTeacherId}`)
    .then(res => res.json())
    .then(data => {
      students.length = 0;
      data.forEach(s => students.push(s));
      renderStudentList();
      loadStats();
    })
    .catch(error => {
      console.error('Load students error:', error);
      showNotification('Error loading students', 'error');
    });
}

// Load students for lesson
function loadStudentsForLesson() {
  const select = document.getElementById("lessonStudentSelect");
  if (!select) return;
  
  select.innerHTML = '<option value="">Choose a student</option>';
  students.forEach(s => {
    const option = document.createElement("option");
    option.value = s.id;
    option.textContent = `${s.name} (${s.email})`;
    select.appendChild(option);
  });
  
  // Also populate surahs when loading lesson screen
  populateSurahs();
}

// Load students for lesson while preserving current selection
function loadStudentsForLessonPreserve() {
  const select = document.getElementById("lessonStudentSelect");
  if (!select) return;
  
  // Only populate if not already populated
  if (select.children.length <= 1) {
    select.innerHTML = '<option value="">Choose a student</option>';
    students.forEach(s => {
      const option = document.createElement("option");
      option.value = s.id;
      option.textContent = `${s.name} (${s.email})`;
      select.appendChild(option);
    });
  }
  
  // Set the current student if we have one
  if (currentStudent) {
    select.value = currentStudent.id;
  }
  
  // Also populate surahs when loading lesson screen
  populateSurahs();
}

// Render student list with collapsible groups
function renderStudentList() {
  const container = document.getElementById("studentListContainer");
  if (!container) return;
  
  container.innerHTML = "";
  
  if (groups.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-users"></i>
        <h3>No Groups Yet</h3>
        <p>Create your first group to start organizing students</p>
      </div>
    `;
    return;
  }
  
  groups.forEach(group => {
    const groupCard = document.createElement("div");
    groupCard.className = "group-card";
    
    const studentsInGroup = students.filter(s => s.group_id == group.id);
    
    groupCard.innerHTML = `
      <div class="group-header" onclick="toggleGroup(this)">
        <div class="group-title">${group.name}</div>
        <div class="group-toggle">
          <i class="fas fa-chevron-down"></i>
        </div>
      </div>
      <div class="group-students">
        ${studentsInGroup.length === 0 ? 
          '<div class="empty-state"><i class="fas fa-user-slash"></i><p>No students in this group</p></div>' :
          studentsInGroup.map(s => `
            <div class="student-item" onclick="openStudentProfile(${s.id})">
              <div>
                <div class="student-name">${s.name}</div>
                <div class="student-email">${s.email}</div>
              </div>
              <div class="student-actions">
                <button class="btn btn-sm btn-primary" onclick="event.stopPropagation(); openStudentProfile(${s.id})">
                  <i class="fas fa-eye"></i>
                </button>
              </div>
            </div>
          `).join('')
        }
      </div>
    `;
    
    container.appendChild(groupCard);
  });
}

// Toggle group expansion
function toggleGroup(header) {
  const groupCard = header.parentElement;
  groupCard.classList.toggle('expanded');
}

// Open student profile
function openStudentProfile(studentId) {
  const student = students.find(s => s.id == studentId);
  if (!student) return;
  
  currentStudent = student;
  
  // Update profile information
  document.getElementById("studentProfileName").textContent = student.name;
  document.getElementById("studentEmail").textContent = student.email;
  document.getElementById("studentSurah").textContent = student.current_surah || "Not set";
  document.getElementById("studentJoinDate").textContent = student.created_at ? 
    new Date(student.created_at).toLocaleDateString() : "Unknown";
  
  // Load student lessons and homework
  loadStudentLessons(studentId);
  loadStudentHomework(studentId);
  
  showScreen('studentProfile');
}

// Load student lessons with pagination
let currentPage = 1;
const lessonsPerPage = 5;
let allLessons = [];
let isLoading = false;

function loadStudentLessons(studentId, page = 1) {
  if (isLoading) return;
  isLoading = true;
  
  fetch(`getStudentLessons.php?student_id=${studentId}&page=${page}&limit=${lessonsPerPage}`)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("lessonsList");
      if (!container) return;
      
      if (page === 1) {
        allLessons = data.lessons || data; // Handle both paginated and non-paginated responses
        currentPage = 1;
      } else {
        allLessons = [...allLessons, ...(data.lessons || data)];
        currentPage = page;
      }
      
      if (allLessons.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-book-open"></i>
            <h3>No Lessons Yet</h3>
            <p>Start a new lesson to track this student's progress</p>
          </div>
        `;
        isLoading = false;
        return;
      }
      
      const hasMore = data.hasMore || (data.lessons && data.lessons.length === lessonsPerPage);
      
      container.innerHTML = allLessons.map(lesson => `
        <div class="lesson-item clickable compact" onclick="resumeLesson(${lesson.id}, ${lesson.surah}, '${lesson.date}')">
          <div class="lesson-header">
            <div class="lesson-title">Surah ${lesson.surah}</div>
            <div class="lesson-date">${new Date(lesson.date).toLocaleDateString()}</div>
          </div>
          <div class="lesson-notes">${(lesson.notes || 'No notes').substring(0, 60)}${(lesson.notes && lesson.notes.length > 60) ? '...' : ''}</div>
          <div class="lesson-action">
            <i class="fas fa-play-circle"></i> Resume
          </div>
        </div>
      `).join('');
      
      // Add Load More button if there are more lessons
      if (hasMore) {
        container.innerHTML += `
          <div class="load-more-container">
            <button onclick="loadMoreLessons(${studentId})" class="btn btn-outline load-more-btn">
              <i class="fas fa-plus"></i> Load More Lessons
            </button>
          </div>
        `;
      }
      
      // Show continue button if there are lessons
      if (allLessons.length > 0) {
        const continueBtn = document.getElementById('continueLessonBtn');
        if (continueBtn) {
          continueBtn.style.display = 'inline-flex';
          continueBtn.setAttribute('data-last-lesson', allLessons[0].id);
          continueBtn.setAttribute('data-last-surah', allLessons[0].surah);
        }
      }
      
      isLoading = false;
    })
    .catch(error => {
      console.error('Load lessons error:', error);
      document.getElementById("lessonsList").innerHTML = `
        <div class="empty-state">
          <i class="fas fa-exclamation-triangle"></i>
          <h3>Error Loading Lessons</h3>
          <p>Unable to load lesson history</p>
        </div>
      `;
      isLoading = false;
    });
}

// Load more lessons
function loadMoreLessons(studentId) {
  loadStudentLessons(studentId, currentPage + 1);
}

// Load student homework
function loadStudentHomework(studentId) {
  fetch(`getStudentHomework.php?student_id=${studentId}`)
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("homeworkList");
      if (!container) return;
      
      if (data.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <i class="fas fa-tasks"></i>
            <h3>No Homework</h3>
            <p>Add homework assignments for this student</p>
          </div>
        `;
        return;
      }
      
      container.innerHTML = data.map(hw => `
        <div class="homework-item">
          <div class="homework-header">
            <div class="homework-title">Homework Assignment</div>
            <div class="homework-date">Due: ${new Date(hw.due_date).toLocaleDateString()}</div>
          </div>
          <div class="homework-description">${hw.description}</div>
        </div>
      `).join('');
    })
    .catch(error => {
      console.error('Load homework error:', error);
      document.getElementById("homeworkList").innerHTML = `
        <div class="empty-state">
          <i class="fas fa-exclamation-triangle"></i>
          <h3>Error Loading Homework</h3>
          <p>Unable to load homework assignments</p>
        </div>
      `;
    });
}

// Start new lesson
function startNewLesson() {
  if (!currentStudent) return;
  
  // Pre-select the student in lesson screen
  const studentSelect = document.getElementById("lessonStudentSelect");
  if (studentSelect) {
    studentSelect.value = currentStudent.id;
    loadStudentProgress();
  }
  
  showScreen('lesson');
}

// Continue last lesson
function continueLastLesson() {
  if (!currentStudent) return;
  
  const continueBtn = document.getElementById('continueLessonBtn');
  if (!continueBtn) return;
  
  const lastSurah = continueBtn.getAttribute('data-last-surah');
  if (!lastSurah) return;
  
  // Pre-select the student and surah
  const studentSelect = document.getElementById("lessonStudentSelect");
  const surahSelect = document.getElementById("surahSelect");
  
  if (studentSelect) {
    studentSelect.value = currentStudent.id;
  }
  
  if (surahSelect) {
    surahSelect.value = lastSurah;
    changeSurah();
  }
  
  showScreen('lesson');
}

// Resume specific lesson
function resumeLesson(lessonId, surah, date) {
  if (!currentStudent) return;
  
  // Pre-select the student and surah
  const studentSelect = document.getElementById("lessonStudentSelect");
  const surahSelect = document.getElementById("surahSelect");
  
  if (studentSelect) {
    studentSelect.value = currentStudent.id;
  }
  
  if (surahSelect) {
    surahSelect.value = surah;
    changeSurah();
  }
  
  showScreen('lesson');
}

// Simple lesson functions - no complex highlight loading for now

// Load student progress for lesson
function loadStudentProgress() {
  const studentId = document.getElementById("lessonStudentSelect").value;
  if (!studentId) return;
  
  // Load student's current progress
  fetch(`getStudentProgress.php?student_id=${studentId}`)
    .then(res => res.json())
    .then(data => {
      // Update surah selection if student has current progress
      if (data.current_surah) {
        const surahSelect = document.getElementById("surahSelect");
        if (surahSelect) {
          surahSelect.value = data.current_surah;
          changeSurah();
        }
      }
    })
    .catch(error => {
      console.error('Load progress error:', error);
    });
}

// Add homework modal
function addHomework() {
  if (!currentStudent) return;
  
  document.getElementById("homeworkModal").classList.add("active");
  document.getElementById("homeworkText").value = "";
  document.getElementById("homeworkDueDate").value = "";
}

// Close homework modal
function closeHomeworkModal() {
  document.getElementById("homeworkModal").classList.remove("active");
}

// Save homework
function saveHomework() {
  const description = document.getElementById("homeworkText").value.trim();
  const dueDate = document.getElementById("homeworkDueDate").value;
  
  if (!description || !dueDate) {
    showNotification('Please fill in all fields', 'error');
    return;
  }
  
  if (!currentStudent) {
    showNotification('No student selected', 'error');
    return;
  }
  
  showLoading(true);
  
  fetch("saveHomework.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_id: currentStudent.id,
      description: description,
      due_date: dueDate
    })
  })
    .then(res => res.json())
    .then(data => {
      showLoading(false);
      if (data.success) {
        showNotification('Homework added successfully!', 'success');
        closeHomeworkModal();
        loadStudentHomework(currentStudent.id);
      } else {
        showNotification('Failed to add homework', 'error');
      }
    })
    .catch(error => {
      showLoading(false);
      showNotification('Error adding homework', 'error');
      console.error('Save homework error:', error);
    });
}

// Populate surahs
function populateSurahs() {
  const select = document.getElementById("surahSelect");
  if (!select) return;
  
  select.innerHTML = '<option value="">Choose a surah</option>';
  
  // Load Quran data first
  loadQuranData().then(() => {
    // Sort Surahs by number
    const surahNumbers = Object.keys(quran).map(Number).sort((a, b) => a - b);
    
    surahNumbers.forEach(surahNum => {
    const option = document.createElement("option");
      option.value = surahNum;
      const surahInfo = getSurahInfo(surahNum);
      option.textContent = `${surahNum}. ${surahInfo.arabic} (${surahInfo.english}) - ${quran[surahNum].length} ayahs`;
    select.appendChild(option);
    });
    
    console.log('Surahs populated:', surahNumbers.length);
  });
}

// Change surah
function changeSurah() {
  const surahNum = document.getElementById("surahSelect").value;
  const ayahDiv = document.getElementById("ayahs");
  if (!ayahDiv) return;
  
  ayahDiv.innerHTML = "";
  // Apply mushaf look
  ayahDiv.classList.add('mushaf');
  
  if (!surahNum) {
    ayahDiv.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-book"></i>
        <h3>Select a Surah</h3>
        <p>Choose a surah to start the lesson</p>
      </div>
    `;
    return;
  }
  
  // Check if Quran data is loaded
  if (!quran || !quran[surahNum]) {
    ayahDiv.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-spinner fa-spin"></i>
        <h3>Loading Surah...</h3>
        <p>Please wait while the Quran data loads</p>
      </div>
    `;
    
    // Try to load Quran data
    loadQuranData().then(() => {
      if (quran[surahNum]) {
        changeSurah(); // Recursive call to load the surah
      }
    });
    return;
  }
  
  // Surah banner
  const info = getSurahInfo(parseInt(surahNum, 10));
  const banner = document.createElement('div');
  banner.className = 'surah-banner';
  banner.textContent = `${info.arabic} • ${info.english}`;
  ayahDiv.appendChild(banner);

  // Build page-like layout with centered lines and rosettes
  const page = document.createElement('div');
  page.className = 'ayah-block mushaf-page';

  const tokens = [];
  quran[surahNum].forEach((ayah, ayahIndex) => {
    const words = ayah.split(/\s+/).filter(word => word.trim() !== '');
    words.forEach(w => tokens.push({ type: 'word', text: w }));
    tokens.push({ type: 'rosette', n: ayahIndex + 1 });
  });

  const maxChars = 95; // approximate per line
  let current = [];
  let length = 0;

  function pushLine() {
    if (current.length === 0) return;
    const line = document.createElement('div');
    line.className = 'mushaf-line';
    current.forEach(tok => {
      if (tok.type === 'word') {
        const span = document.createElement('span');
        span.textContent = tok.text + '\u2009';
        span.className = 'word none';
        span.onclick = () => toggleHighlight(span);
        line.appendChild(span);
      } else {
        const r = document.createElement('span');
        r.className = 'rosette';
        r.textContent = tok.n;
        line.appendChild(r);
      }
    });
    page.appendChild(line);
    current = [];
    length = 0;
  }

  tokens.forEach(tok => {
    const est = tok.type === 'word' ? tok.text.length + 1 : 3;
    if (length + est > maxChars) pushLine();
    current.push(tok);
    length += est;
  });
  pushLine();

  ayahDiv.appendChild(page);
}

// Toggle highlight
function toggleHighlight(el) {
  if (el.classList.contains("none")) {
    el.classList.remove("none");
    el.classList.add("stutter");
  } else if (el.classList.contains("stutter")) {
    el.classList.remove("stutter");
    el.classList.add("mistake");
  } else {
    el.classList.remove("mistake");
    el.classList.add("none");
  }
  
  // Auto-save after highlighting
  autoSaveLesson();
}

// Auto-save lesson function
function autoSaveLesson() {
  let studentId = document.getElementById("lessonStudentSelect").value;
  const surah = document.getElementById("surahSelect").value;
  
  // If coming from student profile and student select is hidden, use current student
  if (!studentId && currentStudent) {
    studentId = currentStudent.id;
  }
  
  if (!studentId || !surah) {
    return; // Don't auto-save if no student or surah selected
  }
  
  // Show saving status
  const statusEl = document.getElementById('autoSaveStatus');
  if (statusEl) {
    statusEl.className = 'auto-save-status show saving';
    statusEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
  }
  
  // Collect highlighted words
  const highlightedWords = [];
  const wordElements = document.querySelectorAll('.word');
  wordElements.forEach((word) => {
    if (word.classList.contains('stutter') || word.classList.contains('mistake')) {
      highlightedWords.push({
        ayah_number: parseInt(word.getAttribute('data-ayah')),
        word_number: parseInt(word.getAttribute('data-word')),
        word_text: word.textContent.trim(),
        status: word.classList.contains('stutter') ? 'stutter' : 'mistake'
      });
    }
  });
  
  // Simple auto-save - always create new lesson
  const notes = `Auto-saved lesson - ${new Date().toLocaleString()}`;
  
  fetch("saveLesson.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_id: studentId,
      surah: surah,
      notes: notes,
      highlighted_words: highlightedWords
    })
  })
  .then(res => res.json())
    .then(data => {
      if (data.success) {
      if (statusEl) {
        statusEl.className = 'auto-save-status show';
        statusEl.innerHTML = '<i class="fas fa-check-circle"></i> Auto-saved';
      }
      } else {
      if (statusEl) {
        statusEl.className = 'auto-save-status show error';
        statusEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Save failed';
      }
      }
    })
    .catch(error => {
    if (statusEl) {
      statusEl.className = 'auto-save-status show error';
      statusEl.innerHTML = '<i class="fas fa-exclamation-circle"></i> Save failed';
    }
    console.error('Auto-save error:', error);
  });
}

// Preview email function
function previewEmail() {
  let studentId = document.getElementById("lessonStudentSelect").value;
  const surah = document.getElementById("surahSelect").value;
  
  // If coming from student profile and student select is hidden, use current student
  if (!studentId && currentStudent) {
    studentId = currentStudent.id;
  }
  
  if (!studentId || !surah) {
    showNotification('Please select a student and surah first', 'error');
    return;
  }
  
  const student = students.find(s => s.id == studentId);
  if (!student) {
    showNotification('Student not found', 'error');
    return;
  }
  
  // Show modal
  document.getElementById('emailPreviewModal').classList.add('active');
  
  // Collect highlighted words
  const highlightedWords = [];
  const wordElements = document.querySelectorAll('.word');
  wordElements.forEach((word) => {
    if (word.classList.contains('stutter') || word.classList.contains('mistake')) {
      highlightedWords.push({
        ayah_number: parseInt(word.getAttribute('data-ayah')),
        word_number: parseInt(word.getAttribute('data-word')),
        word_text: word.textContent.trim(),
        status: word.classList.contains('stutter') ? 'stutter' : 'mistake'
      });
    }
  });
  
  const notes = prompt('Enter lesson notes (optional):') || 'Lesson update';
  
  // Generate preview
  generateEmailPreview(student, surah, notes, highlightedWords);
}

// Generate email preview
function generateEmailPreview(student, surah, notes, highlightedWords) {
  // Calculate statistics
  const totalWords = document.querySelectorAll('.word').length;
  const stutters = highlightedWords.filter(w => w.status === 'stutter').length;
  const mistakes = highlightedWords.filter(w => w.status === 'mistake').length;
  const accuracy = totalWords > 0 ? Math.round(((totalWords - stutters - mistakes) / totalWords) * 100) : 100;
  
  // Get surah info
  const surahInfo = getSurahInfo(surah);
  const date = new Date().toLocaleDateString();
  
  // Generate email HTML
  const emailHTML = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="margin: 0 0 10px 0; font-size: 2rem;">📖 Quran Lesson Report</h1>
        <p style="margin: 5px 0; font-size: 1.1rem;">Student: ${student.name}</p>
        <p style="margin: 5px 0; font-size: 1.1rem;">Date: ${date}</p>
      </div>
      
      <div style="padding: 20px; background: white;">
        <h2 style="color: #2c3e50; margin-bottom: 20px;">Lesson Summary</h2>
        <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0;">
          <div style="display: flex; justify-content: space-around; flex-wrap: wrap;">
            <div style="text-align: center; margin: 10px;">
              <strong>Surah:</strong> ${surah}: ${surahInfo.arabic} (${surahInfo.english})
            </div>
            <div style="text-align: center; margin: 10px;">
              <strong>Total Words:</strong> ${totalWords}
            </div>
            <div style="text-align: center; margin: 10px;">
              <strong>Stutters:</strong> ${stutters}
            </div>
            <div style="text-align: center; margin: 10px;">
              <strong>Mistakes:</strong> ${mistakes}
            </div>
            <div style="text-align: center; margin: 10px;">
              <strong>Accuracy:</strong> ${accuracy}%
            </div>
          </div>
        </div>
        
        ${notes ? `
        <h3 style="color: #2c3e50; margin-top: 25px;">Teacher Notes</h3>
        <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #ffc107;">
          ${notes.replace(/\n/g, '<br>')}
        </div>
        ` : ''}
        
        ${highlightedWords.length > 0 ? `
        <h3 style="color: #2c3e50; margin-top: 25px;">Areas for Improvement</h3>
        <p>The following words need attention:</p>
        <ul style="background: #f8f9fa; padding: 15px; border-radius: 8px;">
          ${highlightedWords.map(highlight => {
            const status_text = highlight.status === 'mistake' ? 'Mistake' : 'Stutter';
            return `<li style="margin: 5px 0;">Ayah ${highlight.ayah_number}, Word ${highlight.word_number} (${highlight.word_text}) - ${status_text}</li>`;
          }).join('')}
        </ul>
        ` : ''}
        
        <h3 style="color: #2c3e50; margin-top: 25px;">Recommendations</h3>
        <ul style="background: #e8f5e8; padding: 15px; border-radius: 8px;">
          <li style="margin: 5px 0;">Practice the highlighted words daily</li>
          <li style="margin: 5px 0;">Focus on pronunciation and fluency for specific words</li>
          <li style="margin: 5px 0;">Review with your teacher regularly</li>
        </ul>
      </div>
      
      <div style="background: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 10px 10px;">
        <p style="margin: 5px 0;">This report was generated by Quranic Student Tracker</p>
        <p style="margin: 5px 0;">Please contact your teacher if you have any questions</p>
      </div>
    </div>
  `;
  
  // Display preview
  document.getElementById('emailPreviewContent').innerHTML = emailHTML;
}

// Close email preview
function closeEmailPreview() {
  document.getElementById('emailPreviewModal').classList.remove('active');
}

// Manual email function with screenshot and analysis
function sendLessonEmailNow() {
  let studentId = document.getElementById("lessonStudentSelect").value;
  const surah = document.getElementById("surahSelect").value;
  
  // If coming from student profile and student select is hidden, use current student
  if (!studentId && currentStudent) {
    studentId = currentStudent.id;
  }
  
  if (!studentId || !surah) {
    showNotification('Please select a student and surah first', 'error');
    return;
  }
  
  const student = students.find(s => s.id == studentId);
  if (!student) {
    showNotification('Student not found', 'error');
    return;
  }
  
  // Collect highlighted words
  const highlightedWords = [];
  const wordElements = document.querySelectorAll('.word');
  wordElements.forEach((word) => {
    if (word.classList.contains('stutter') || word.classList.contains('mistake')) {
      highlightedWords.push({
        ayah_number: parseInt(word.getAttribute('data-ayah')),
        word_number: parseInt(word.getAttribute('data-word')),
        word_text: word.textContent.trim(),
        status: word.classList.contains('stutter') ? 'stutter' : 'mistake'
      });
    }
  });
  
  const notes = prompt('Enter lesson notes (optional):') || 'Lesson update';
  
  showLoading(true);
  
  // Generate lesson report and screenshot
  generateLessonReport(student, surah, notes, highlightedWords)
    .then(screenshotDataUrl => {
      // Send email with screenshot
      return fetch("sendLessonEmail.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_name: student.name,
      parent_email: student.email,
      surah: surah,
      notes: notes,
          highlighted_words: highlightedWords,
          screenshot: screenshotDataUrl
    })
      });
  })
    .then(res => res.json())
    .then(data => {
      showLoading(false);
      if (data.success) {
        showNotification('Email with lesson report sent to parent successfully!', 'success');
      } else {
        showNotification('Email failed: ' + data.message, 'error');
      }
    })
    .catch(error => {
      showLoading(false);
      showNotification('Email error: ' + error.message, 'error');
      console.error('Email error:', error);
    });
}

// Generate lesson report and screenshot
function generateLessonReport(student, surah, notes, highlightedWords) {
  return new Promise((resolve, reject) => {
    try {
      // Calculate statistics
      const totalWords = document.querySelectorAll('.word').length;
      const stutters = highlightedWords.filter(w => w.status === 'stutter').length;
      const mistakes = highlightedWords.filter(w => w.status === 'mistake').length;
      const accuracy = totalWords > 0 ? Math.round(((totalWords - stutters - mistakes) / totalWords) * 100) : 100;
      
      // Get surah info
      const surahInfo = getSurahInfo(surah);
      
      // Populate report data
      document.getElementById('reportStudentName').textContent = student.name;
      document.getElementById('reportDate').textContent = new Date().toLocaleDateString();
      document.getElementById('reportSurah').textContent = `Surah ${surah}: ${surahInfo.arabic} (${surahInfo.english})`;
      document.getElementById('reportTotalWords').textContent = totalWords;
      document.getElementById('reportStutters').textContent = stutters;
      document.getElementById('reportMistakes').textContent = mistakes;
      document.getElementById('reportAccuracy').textContent = accuracy + '%';
      document.getElementById('reportNotes').textContent = notes;
      
      // Generate lesson content with highlights
      generateReportContent(surah, highlightedWords);
      
      // Show the report temporarily for screenshot
      const reportEl = document.getElementById('lessonReport');
      reportEl.style.display = 'block';
      
      // Wait a moment for rendering, then take screenshot
      setTimeout(() => {
        html2canvas(reportEl, {
          backgroundColor: '#ffffff',
          scale: 2,
          useCORS: true,
          allowTaint: true
        }).then(canvas => {
          // Hide the report again
          reportEl.style.display = 'none';
          
          // Convert to data URL
          const dataUrl = canvas.toDataURL('image/png');
          resolve(dataUrl);
        }).catch(error => {
          reportEl.style.display = 'none';
          reject(error);
        });
      }, 1000);
      
    } catch (error) {
      reject(error);
    }
  });
}

// Generate report content with highlighted words
function generateReportContent(surah, highlightedWords) {
  const reportAyahs = document.getElementById('reportAyahs');
  reportAyahs.innerHTML = '';
  
  if (!quran[surah]) {
    reportAyahs.innerHTML = '<p>No surah data available</p>';
    return;
  }
  
  quran[surah].forEach((ayah, ayahIndex) => {
    const words = ayah.split(/\s+/).filter(word => word.trim() !== '');
    const ayahDiv = document.createElement('div');
    ayahDiv.style.marginBottom = '15px';
    
    words.forEach((word, wordIndex) => {
      const wordSpan = document.createElement('span');
      wordSpan.textContent = word + ' ';
      wordSpan.style.padding = '2px 4px';
      wordSpan.style.margin = '1px';
      wordSpan.style.borderRadius = '3px';
      
      // Check if this word was highlighted
      const highlightedWord = highlightedWords.find(hw => 
        hw.ayah_number === ayahIndex + 1 && hw.word_number === wordIndex + 1
      );
      
      if (highlightedWord) {
        if (highlightedWord.status === 'stutter') {
          wordSpan.style.background = 'linear-gradient(135deg, #ffd700, #ffed4e)';
          wordSpan.style.color = '#333';
        } else if (highlightedWord.status === 'mistake') {
          wordSpan.style.background = 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
          wordSpan.style.color = 'white';
        }
      }
      
      ayahDiv.appendChild(wordSpan);
    });
    
    // Add ayah number
    const ayahNumber = document.createElement('span');
    ayahNumber.textContent = ' ﴿' + (ayahIndex + 1) + '﴾ ';
    ayahNumber.style.color = '#666';
    ayahNumber.style.fontSize = '0.8em';
    ayahNumber.style.marginLeft = '10px';
    ayahDiv.appendChild(ayahNumber);
    
    reportAyahs.appendChild(ayahDiv);
  });
}

// Send lesson email to parent
function sendLessonEmail(student, surah, notes, highlightedWords) {
  fetch("sendLessonEmail.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_name: student.name,
      parent_email: student.email,
      surah: surah,
      notes: notes,
      highlighted_words: highlightedWords
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        showNotification('Lesson report sent to parent!', 'success');
      } else {
        console.log('Email sending failed:', data.message);
        showNotification('Email failed: ' + data.message, 'error');
      }
    })
    .catch(error => {
      console.error('Email sending error:', error);
      showNotification('Email error: ' + error.message, 'error');
    });
}

// Send email to parent from student profile
function sendEmailToParent() {
  if (!currentStudent) {
    showNotification('No student selected', 'error');
    return;
  }
  
  const surah = prompt('Enter Surah number (e.g., 1, 2, 112):') || '1';
  const notes = prompt('Enter lesson notes:') || 'General update';
  
  // Create empty highlights for manual email
  const highlightedWords = [];
  
  showLoading(true);
  
  fetch("sendLessonEmail.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_name: currentStudent.name,
      parent_email: currentStudent.email,
      surah: surah,
      notes: notes,
      highlighted_words: highlightedWords
    })
  })
    .then(res => res.json())
    .then(data => {
      showLoading(false);
      if (data.success) {
        showNotification('Email sent to parent successfully!', 'success');
      } else {
        showNotification('Email failed: ' + data.message, 'error');
      }
    })
    .catch(error => {
      showLoading(false);
      showNotification('Email error: ' + error.message, 'error');
    });
}


// Utility functions
function showLoading(show) {
  const app = document.getElementById('app');
  if (show) {
    app.classList.add('loading');
  } else {
    app.classList.remove('loading');
  }
}

function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : type === 'warning' ? '#ffc107' : '#17a2b8'};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 3000;
    max-width: 300px;
    animation: slideIn 0.3s ease;
  `;
  
  notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
      <span>${message}</span>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);
