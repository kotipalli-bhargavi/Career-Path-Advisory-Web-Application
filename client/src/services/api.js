// CareerCompass API Client with Dynamic Sandbox Fallback
import { STREAMS, CAREERS, COLLEGES, EXAMS, SCHOLARSHIPS } from './seedData';

// Manage Sandbox mode. Default to true for zero-config portfolio usage.
if (localStorage.getItem('MOCK_MODE') === null) {
  localStorage.setItem('MOCK_MODE', 'true');
}

export const isMockMode = () => localStorage.getItem('MOCK_MODE') === 'true';
export const setMockMode = (value) => {
  localStorage.setItem('MOCK_MODE', value ? 'true' : 'false');
  window.dispatchEvent(new Event('mock_mode_changed'));
};

// --- Local Storage Initialization ---
const initLocalDB = () => {
  if (!localStorage.getItem('cc_users')) {
    // Seed default admin and standard student
    const defaultUsers = [
      {
        id: "admin-1",
        name: "Admin User",
        email: "admin@compass.com",
        password: "adminpassword",
        role: "admin",
        createdAt: new Date().toISOString()
      },
      {
        id: "student-1",
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        password: "password123",
        role: "student",
        tenthPercentage: 88,
        quizCompleted: true,
        quizResults: {
          recommendedStream: "mpc",
          streamScores: { mpc: 85, bipc: 40, mec: 60, cec: 45, hec: 30, diploma: 70, iti: 50 },
          recommendedCareers: ["software-engineer", "data-scientist"]
        },
        savedCareers: ["software-engineer"],
        timeline: [
          { id: 1, title: "10th Class Boards", completed: true },
          { id: 2, title: "Enroll in MPC Stream", completed: true },
          { id: 3, title: "Prepare for JEE Main", completed: false },
          { id: 4, title: "Bachelor's in Computer Science", completed: false }
        ],
        createdAt: new Date().toISOString()
      }
    ];
    localStorage.setItem('cc_users', JSON.stringify(defaultUsers));
  }
  if (!localStorage.getItem('cc_careers')) {
    localStorage.setItem('cc_careers', JSON.stringify(CAREERS));
  }
  if (!localStorage.getItem('cc_colleges')) {
    localStorage.setItem('cc_colleges', JSON.stringify(COLLEGES));
  }
  if (!localStorage.getItem('cc_exams')) {
    localStorage.setItem('cc_exams', JSON.stringify(EXAMS));
  }
  if (!localStorage.getItem('cc_scholarships')) {
    localStorage.setItem('cc_scholarships', JSON.stringify(SCHOLARSHIPS));
  }
};

initLocalDB();

// Helper to make API requests with backend and local fallbacks
async function request(path, options = {}) {
  const token = localStorage.getItem('cc_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers
  };

  // If NOT in Mock Mode, attempt actual HTTP fetch to backend
  if (!isMockMode()) {
    try {
      const response = await fetch(`/api${path}`, { ...options, headers });
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.message || `Request failed with code ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      console.warn("Backend request failed, falling back to Local Sandbox DB:", err.message);
      // Auto-fallback if the server is unreachable
      if (err.message.includes('Failed to fetch') || err.message.includes('Load failed')) {
        return handleMockRequest(path, options);
      }
      throw err;
    }
  }

  // If Mock Mode is active, run purely client-side logic
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const result = handleMockRequest(path, options);
        resolve(result);
      } catch (err) {
        reject(err);
      }
    }, 400); // Simulate network latency
  });
}

// Mock Request Router (simulating the backend in browser)
function handleMockRequest(path, options) {
  const method = options.method || 'GET';
  const body = options.body ? JSON.parse(options.body) : null;
  const loggedUser = JSON.parse(localStorage.getItem('cc_current_user') || 'null');

  // --- Auth Handlers ---
  if (path === '/auth/register' && method === 'POST') {
    const users = JSON.parse(localStorage.getItem('cc_users'));
    if (users.find(u => u.email === body.email)) {
      throw new Error("Student email is already registered");
    }
    const newUser = {
      id: "u_" + Math.random().toString(36).substr(2, 9),
      name: body.name,
      email: body.email,
      password: body.password, // plain text for simple mock db simulation
      role: body.role || 'student',
      savedCareers: [],
      timeline: [],
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    localStorage.setItem('cc_users', JSON.stringify(users));

    const token = "mock_jwt_token_" + newUser.id;
    localStorage.setItem('cc_token', token);
    localStorage.setItem('cc_current_user', JSON.stringify(newUser));
    return { token, user: newUser };
  }

  if (path === '/auth/login' && method === 'POST') {
    const users = JSON.parse(localStorage.getItem('cc_users'));
    const user = users.find(u => u.email === body.email && u.password === body.password);
    if (!user) {
      throw new Error("Invalid email or password");
    }
    const token = "mock_jwt_token_" + user.id;
    localStorage.setItem('cc_token', token);
    localStorage.setItem('cc_current_user', JSON.stringify(user));
    return { token, user };
  }

  if (path === '/auth/me' && method === 'GET') {
    if (!loggedUser) throw new Error("Unauthorized");
    // Reload up-to-date user data
    const users = JSON.parse(localStorage.getItem('cc_users'));
    const freshUser = users.find(u => u.id === loggedUser.id);
    if (!freshUser) throw new Error("User not found");
    return freshUser;
  }

  // --- Student Specific Handlers ---
  if (path === '/student/profile' && method === 'PUT') {
    if (!loggedUser) throw new Error("Unauthorized");
    const users = JSON.parse(localStorage.getItem('cc_users'));
    const idx = users.findIndex(u => u.id === loggedUser.id);
    if (idx === -1) throw new Error("User not found");

    users[idx] = { ...users[idx], ...body };
    localStorage.setItem('cc_users', JSON.stringify(users));
    localStorage.setItem('cc_current_user', JSON.stringify(users[idx]));
    return users[idx];
  }

  if (path === '/student/quiz' && method === 'POST') {
    if (!loggedUser) throw new Error("Unauthorized");
    const users = JSON.parse(localStorage.getItem('cc_users'));
    const idx = users.findIndex(u => u.id === loggedUser.id);
    if (idx === -1) throw new Error("User not found");

    const answers = body.answers; // array of values
    const tenthPercentage = body.tenthPercentage || 75;

    // Run Recommendation Algorithm
    const scores = { mpc: 0, bipc: 0, mec: 0, cec: 0, hec: 0, diploma: 0, iti: 0 };
    answers.forEach(ans => {
      if (ans && ans.scores) {
        Object.entries(ans.scores).forEach(([stream, val]) => {
          scores[stream] = (scores[stream] || 0) + val;
        });
      }
    });

    // Find top stream
    let recommendedStream = "mpc";
    let maxScore = -1;
    Object.entries(scores).forEach(([stream, val]) => {
      if (val > maxScore) {
        maxScore = val;
        recommendedStream = stream;
      }
    });

    // Suggest default careers based on recommended stream
    const careers = JSON.parse(localStorage.getItem('cc_careers'));
    const recommendedCareers = careers
      .filter(c => c.stream === recommendedStream)
      .map(c => c.id);

    const quizResults = {
      recommendedStream,
      streamScores: scores,
      recommendedCareers
    };

    users[idx].quizCompleted = true;
    users[idx].quizResults = quizResults;
    users[idx].tenthPercentage = tenthPercentage;

    // Initialize default timeline
    users[idx].timeline = [
      { id: 1, title: "10th Class Boards", completed: true },
      { id: 2, title: `Enroll in ${recommendedStream.toUpperCase()} Course`, completed: false },
      { id: 3, title: "Gain Domain Skills", completed: false },
      { id: 4, title: "Secure Internships & Certifications", completed: false },
      { id: 5, title: "Graduate and Step into Career", completed: false }
    ];

    localStorage.setItem('cc_users', JSON.stringify(users));
    localStorage.setItem('cc_current_user', JSON.stringify(users[idx]));
    return users[idx];
  }

  if (path.startsWith('/student/save-career/') && method === 'POST') {
    if (!loggedUser) throw new Error("Unauthorized");
    const careerId = path.split('/').pop();
    const users = JSON.parse(localStorage.getItem('cc_users'));
    const idx = users.findIndex(u => u.id === loggedUser.id);
    if (idx === -1) throw new Error("User not found");

    const saved = users[idx].savedCareers || [];
    const careerIdx = saved.indexOf(careerId);
    if (careerIdx > -1) {
      saved.splice(careerIdx, 1); // remove
    } else {
      saved.push(careerId); // add
    }

    users[idx].savedCareers = saved;
    localStorage.setItem('cc_users', JSON.stringify(users));
    localStorage.setItem('cc_current_user', JSON.stringify(users[idx]));
    return { savedCareers: saved };
  }

  if (path === '/student/timeline' && method === 'PUT') {
    if (!loggedUser) throw new Error("Unauthorized");
    const users = JSON.parse(localStorage.getItem('cc_users'));
    const idx = users.findIndex(u => u.id === loggedUser.id);
    if (idx === -1) throw new Error("User not found");

    users[idx].timeline = body.timeline;
    localStorage.setItem('cc_users', JSON.stringify(users));
    localStorage.setItem('cc_current_user', JSON.stringify(users[idx]));
    return { timeline: users[idx].timeline };
  }

  // --- Streams Handlers ---
  if (path === '/streams' && method === 'GET') {
    return STREAMS;
  }

  if (path.startsWith('/streams/') && method === 'GET') {
    const id = path.split('/').pop();
    const stream = STREAMS.find(s => s.id === id);
    if (!stream) throw new Error("Stream not found");
    return stream;
  }

  // --- Careers CRUD Handlers ---
  if (path === '/careers' && method === 'GET') {
    return JSON.parse(localStorage.getItem('cc_careers'));
  }

  if (path.startsWith('/careers') && method === 'POST') {
    const careers = JSON.parse(localStorage.getItem('cc_careers'));
    const newCareer = { id: "c_" + Math.random().toString(36).substr(2, 9), ...body };
    careers.push(newCareer);
    localStorage.setItem('cc_careers', JSON.stringify(careers));
    return newCareer;
  }

  if (path.startsWith('/careers/') && method === 'PUT') {
    const id = path.split('/').pop();
    const careers = JSON.parse(localStorage.getItem('cc_careers'));
    const idx = careers.findIndex(c => c.id === id);
    if (idx === -1) throw new Error("Career not found");
    careers[idx] = { ...careers[idx], ...body };
    localStorage.setItem('cc_careers', JSON.stringify(careers));
    return careers[idx];
  }

  if (path.startsWith('/careers/') && method === 'DELETE') {
    const id = path.split('/').pop();
    let careers = JSON.parse(localStorage.getItem('cc_careers'));
    careers = careers.filter(c => c.id !== id);
    localStorage.setItem('cc_careers', JSON.stringify(careers));
    return { success: true };
  }

  // --- Colleges CRUD Handlers ---
  if (path === '/colleges' && method === 'GET') {
    return JSON.parse(localStorage.getItem('cc_colleges'));
  }

  if (path.startsWith('/colleges') && method === 'POST') {
    const colleges = JSON.parse(localStorage.getItem('cc_colleges'));
    const newCol = { id: "col_" + Math.random().toString(36).substr(2, 9), ...body };
    colleges.push(newCol);
    localStorage.setItem('cc_colleges', JSON.stringify(colleges));
    return newCol;
  }

  if (path.startsWith('/colleges/') && method === 'PUT') {
    const id = path.split('/').pop();
    const colleges = JSON.parse(localStorage.getItem('cc_colleges'));
    const idx = colleges.findIndex(c => c.id === id);
    if (idx === -1) throw new Error("College not found");
    colleges[idx] = { ...colleges[idx], ...body };
    localStorage.setItem('cc_colleges', JSON.stringify(colleges));
    return colleges[idx];
  }

  if (path.startsWith('/colleges/') && method === 'DELETE') {
    const id = path.split('/').pop();
    let colleges = JSON.parse(localStorage.getItem('cc_colleges'));
    colleges = colleges.filter(c => c.id !== id);
    localStorage.setItem('cc_colleges', JSON.stringify(colleges));
    return { success: true };
  }

  // --- Exams CRUD Handlers ---
  if (path === '/exams' && method === 'GET') {
    return JSON.parse(localStorage.getItem('cc_exams'));
  }

  if (path.startsWith('/exams') && method === 'POST') {
    const exams = JSON.parse(localStorage.getItem('cc_exams'));
    const newExam = { id: "ex_" + Math.random().toString(36).substr(2, 9), ...body };
    exams.push(newExam);
    localStorage.setItem('cc_exams', JSON.stringify(exams));
    return newExam;
  }

  if (path.startsWith('/exams/') && method === 'PUT') {
    const id = path.split('/').pop();
    const exams = JSON.parse(localStorage.getItem('cc_exams'));
    const idx = exams.findIndex(c => c.id === id);
    if (idx === -1) throw new Error("Exam not found");
    exams[idx] = { ...exams[idx], ...body };
    localStorage.setItem('cc_exams', JSON.stringify(exams));
    return exams[idx];
  }

  if (path.startsWith('/exams/') && method === 'DELETE') {
    const id = path.split('/').pop();
    let exams = JSON.parse(localStorage.getItem('cc_exams'));
    exams = exams.filter(c => c.id !== id);
    localStorage.setItem('cc_exams', JSON.stringify(exams));
    return { success: true };
  }

  // --- Scholarships CRUD Handlers ---
  if (path === '/scholarships' && method === 'GET') {
    return JSON.parse(localStorage.getItem('cc_scholarships'));
  }

  if (path.startsWith('/scholarships') && method === 'POST') {
    const sch = JSON.parse(localStorage.getItem('cc_scholarships'));
    const newSch = { id: "sch_" + Math.random().toString(36).substr(2, 9), ...body };
    sch.push(newSch);
    localStorage.setItem('cc_scholarships', JSON.stringify(sch));
    return newSch;
  }

  if (path.startsWith('/scholarships/') && method === 'PUT') {
    const id = path.split('/').pop();
    const sch = JSON.parse(localStorage.getItem('cc_scholarships'));
    const idx = sch.findIndex(c => c.id === id);
    if (idx === -1) throw new Error("Scholarship not found");
    sch[idx] = { ...sch[idx], ...body };
    localStorage.setItem('cc_scholarships', JSON.stringify(sch));
    return sch[idx];
  }

  if (path.startsWith('/scholarships/') && method === 'DELETE') {
    const id = path.split('/').pop();
    let sch = JSON.parse(localStorage.getItem('cc_scholarships'));
    sch = sch.filter(c => c.id !== id);
    localStorage.setItem('cc_scholarships', JSON.stringify(sch));
    return { success: true };
  }

  // --- Admin Analytics & Management ---
  if (path === '/admin/stats' && method === 'GET') {
    const users = JSON.parse(localStorage.getItem('cc_users'));
    const careers = JSON.parse(localStorage.getItem('cc_careers'));
    const colleges = JSON.parse(localStorage.getItem('cc_colleges'));
    const scholarships = JSON.parse(localStorage.getItem('cc_scholarships'));

    const students = users.filter(u => u.role === 'student');
    const quizTakers = students.filter(s => s.quizCompleted);

    // Calc stream distributions
    const streamCounts = { mpc: 0, bipc: 0, mec: 0, cec: 0, hec: 0, diploma: 0, iti: 0 };
    quizTakers.forEach(s => {
      const rec = s.quizResults?.recommendedStream;
      if (rec && streamCounts[rec] !== undefined) {
        streamCounts[rec]++;
      }
    });

    return {
      totalUsers: users.length,
      totalStudents: students.length,
      totalQuizTakers: quizTakers.length,
      totalCareers: careers.length,
      totalColleges: colleges.length,
      totalScholarships: scholarships.length,
      streamCounts
    };
  }

  if (path === '/admin/students' && method === 'GET') {
    const users = JSON.parse(localStorage.getItem('cc_users'));
    return users.filter(u => u.role === 'student');
  }

  if (path.startsWith('/admin/students/') && method === 'DELETE') {
    const id = path.split('/').pop();
    let users = JSON.parse(localStorage.getItem('cc_users'));
    users = users.filter(u => u.id !== id);
    localStorage.setItem('cc_users', JSON.stringify(users));
    return { success: true };
  }

  throw new Error(`Endpoint mock handler not found for path: ${path}`);
}

// API Service Interfaces
export const authService = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password, role = 'student') => request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password, role }) }),
  getCurrentUser: () => request('/auth/me', { method: 'GET' }),
  logout: () => {
    localStorage.removeItem('cc_token');
    localStorage.removeItem('cc_current_user');
    return Promise.resolve();
  }
};

export const studentService = {
  updateProfile: (data) => request('/student/profile', { method: 'PUT', body: JSON.stringify(data) }),
  submitQuiz: (answers, tenthPercentage) => request('/student/quiz', { method: 'POST', body: JSON.stringify({ answers, tenthPercentage }) }),
  toggleSaveCareer: (careerId) => request(`/student/save-career/${careerId}`, { method: 'POST' }),
  updateTimeline: (timeline) => request('/student/timeline', { method: 'PUT', body: JSON.stringify({ timeline }) })
};

export const streamService = {
  getAll: () => request('/streams'),
  getById: (id) => request(`/streams/${id}`)
};

export const careerService = {
  getAll: () => request('/careers'),
  create: (data) => request('/careers', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/careers/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/careers/${id}`, { method: 'DELETE' })
};

export const collegeService = {
  getAll: () => request('/colleges'),
  create: (data) => request('/colleges', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/colleges/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/colleges/${id}`, { method: 'DELETE' })
};

export const examService = {
  getAll: () => request('/exams'),
  create: (data) => request('/exams', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/exams/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/exams/${id}`, { method: 'DELETE' })
};

export const scholarshipService = {
  getAll: () => request('/scholarships'),
  create: (data) => request('/scholarships', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/scholarships/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/scholarships/${id}`, { method: 'DELETE' })
};

export const adminService = {
  getStats: () => request('/admin/stats'),
  getStudents: () => request('/admin/students'),
  deleteStudent: (id) => request(`/admin/students/${id}`, { method: 'DELETE' })
};
