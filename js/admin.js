const STORAGE_KEY = 'portfolioCmsData';
const AUTH_KEY = 'portfolioAdminAuth';
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin123';

const defaultData = {
  profile: {
    name: 'Olojo Eyitayomi',
    title: 'Data Analyst',
    tagline: 'Turning messy data into clear decisions.',
    email: 'olojoeyitayo@gmail.com',
    linkedin: 'https://www.linkedin.com/in/olojo-eyitayomi-15304b28a',
    github: 'https://github.com/Gynx-c',
    resume: 'assets/resume/Olojo Eyitayomi Resume.pdf'
  },
  projects: [
    {
      name: 'Fleet Performance & Safety Dashboard',
      summary: 'A logistics KPI dashboard designed to track revenue, fuel efficiency, safety incidents, preventative maintenance, and driver productivity across an operational fleet.',
      initials: 'FP',
      tags: 'Power BI, DAX, SQL, Fleet Ops',
      liveDemo: 'https://app.powerbi.com/view?r=YOUR_PBI_EMBED_LINK',
      github: 'https://github.com/yourusername/fleet-performance-dashboard'
    }
  ],
  blog: [
    {
      title: 'From raw logs to reliable insights: a practical data-cleaning workflow',
      category: 'Data Cleaning',
      excerpt: 'A short guide to standardizing messy operational data before modeling, dashboarding, or analysis.',
      link: 'blog.html'
    }
  ],
  demo: {
    embedUrl: 'https://app.powerbi.com/view?r=YOUR_POWER_BI_EMBED_LINK',
    description: 'Interactive dashboard preview for logistics and fleet operations.'
  }
};

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return structuredClone(defaultData);
  }

  try {
    return { ...defaultData, ...JSON.parse(raw) };
  } catch (error) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
    return structuredClone(defaultData);
  }
}

function setFormValues(form, values) {
  Object.entries(values).forEach(([key, value]) => {
    const field = form.elements.namedItem(key);
    if (field) {
      field.value = value || '';
    }
  });
}

function renderProfile(data) {
  const form = document.getElementById('profileForm');
  if (!form) return;
  setFormValues(form, data.profile || {});
}

function renderProjects(data) {
  const list = document.getElementById('projectList');
  if (!list) return;

  list.innerHTML = (data.projects || []).map((project, index) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <strong>Project ${index + 1}</strong>
        <button type="button" class="button-secondary remove-item" data-project-remove="${index}">Remove</button>
      </div>
      <label>
        <span>Name</span>
        <input data-project-field="name" value="${escapeHtml(project.name || '')}" />
      </label>
      <label>
        <span>Summary</span>
        <textarea data-project-field="summary" rows="3">${escapeHtml(project.summary || '')}</textarea>
      </label>
      <div class="form-grid two-col">
        <label>
          <span>Initials</span>
          <input data-project-field="initials" value="${escapeHtml(project.initials || '')}" />
        </label>
        <label>
          <span>Tags</span>
          <input data-project-field="tags" value="${escapeHtml(project.tags || '')}" />
        </label>
      </div>
      <div class="form-grid two-col">
        <label>
          <span>Live Demo</span>
          <input data-project-field="liveDemo" value="${escapeHtml(project.liveDemo || '')}" />
        </label>
        <label>
          <span>GitHub / Source</span>
          <input data-project-field="github" value="${escapeHtml(project.github || '')}" />
        </label>
      </div>
    </div>
  `).join('');
}

function renderBlog(data) {
  const list = document.getElementById('blogList');
  if (!list) return;

  list.innerHTML = (data.blog || []).map((post, index) => `
    <div class="admin-card">
      <div class="admin-card-header">
        <strong>Article ${index + 1}</strong>
        <button type="button" class="button-secondary remove-item" data-blog-remove="${index}">Remove</button>
      </div>
      <label>
        <span>Title</span>
        <input data-blog-field="title" value="${escapeHtml(post.title || '')}" />
      </label>
      <div class="form-grid two-col">
        <label>
          <span>Category</span>
          <input data-blog-field="category" value="${escapeHtml(post.category || '')}" />
        </label>
        <label>
          <span>Link</span>
          <input data-blog-field="link" value="${escapeHtml(post.link || '')}" />
        </label>
      </div>
      <label>
        <span>Excerpt</span>
        <textarea data-blog-field="excerpt" rows="3">${escapeHtml(post.excerpt || '')}</textarea>
      </label>
    </div>
  `).join('');
}

function renderDemo(data) {
  const form = document.getElementById('demoForm');
  if (!form) return;
  setFormValues(form, data.demo || {});
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function collectProfile() {
  const form = document.getElementById('profileForm');
  const values = Object.fromEntries(new FormData(form).entries());
  return values;
}

function collectProjects() {
  const list = document.querySelectorAll('[data-project-field]');
  const projects = [];
  const projectCards = [...document.querySelectorAll('.admin-card')].filter((card) => card.querySelector('[data-project-field]'));

  projectCards.forEach((card, index) => {
    const fields = card.querySelectorAll('[data-project-field]');
    const obj = {};
    fields.forEach((field) => {
      const key = field.getAttribute('data-project-field');
      obj[key] = field.value;
    });
    projects.push(obj);
  });

  return projects;
}

function collectBlog() {
  const projectCards = [...document.querySelectorAll('.admin-card')].filter((card) => card.querySelector('[data-blog-field]'));
  const posts = [];
  projectCards.forEach((card) => {
    const fields = card.querySelectorAll('[data-blog-field]');
    const obj = {};
    fields.forEach((field) => {
      const key = field.getAttribute('data-blog-field');
      obj[key] = field.value;
    });
    posts.push(obj);
  });
  return posts;
}

function saveCurrentState() {
  const data = {
    profile: collectProfile(),
    projects: collectProjects(),
    blog: collectBlog(),
    demo: Object.fromEntries(new FormData(document.getElementById('demoForm')).entries())
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  alert('Saved to your browser. Download the JSON file to keep a copy for deployment.');
}

function exportJson() {
  const data = {
    profile: collectProfile(),
    projects: collectProjects(),
    blog: collectBlog(),
    demo: Object.fromEntries(new FormData(document.getElementById('demoForm')).entries())
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'site-content.json';
  anchor.click();
  URL.revokeObjectURL(url);
}

function importJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (event) {
    try {
      const parsed = JSON.parse(String(event.target.result));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
      hydrateFromStorage();
      alert('Content imported successfully.');
    } catch (error) {
      alert('That file is not valid JSON.');
    }
  };
  reader.readAsText(file);
}

function hydrateFromStorage() {
  const data = loadData();
  renderProfile(data);
  renderProjects(data);
  renderBlog(data);
  renderDemo(data);
}

function setAdminAccess(isAuthenticated) {
  const loginScreen = document.getElementById('adminLoginScreen');
  const adminShell = document.getElementById('adminShell');

  if (!loginScreen || !adminShell) return;

  if (isAuthenticated) {
    loginScreen.classList.add('hidden');
    adminShell.classList.remove('hidden');
    localStorage.setItem(AUTH_KEY, 'true');
  } else {
    adminShell.classList.add('hidden');
    loginScreen.classList.remove('hidden');
    localStorage.removeItem(AUTH_KEY);
  }
}

function loginAdmin(event) {
  event.preventDefault();

  const username = document.getElementById('adminUsername')?.value.trim();
  const password = document.getElementById('adminPassword')?.value;

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    setAdminAccess(true);
    hydrateFromStorage();
    return;
  }

  alert('Invalid username or password. Please try again.');
  document.getElementById('adminPassword').value = '';
}

function logoutAdmin() {
  setAdminAccess(false);
  document.getElementById('adminLoginForm')?.reset();
}

function addProjectCard() {
  const list = document.getElementById('projectList');
  const card = document.createElement('div');
  card.className = 'admin-card';
  card.innerHTML = `
    <div class="admin-card-header">
      <strong>New project</strong>
      <button type="button" class="button-secondary remove-item" data-project-remove="new">Remove</button>
    </div>
    <label><span>Name</span><input data-project-field="name" value="" /></label>
    <label><span>Summary</span><textarea data-project-field="summary" rows="3"></textarea></label>
    <div class="form-grid two-col">
      <label><span>Initials</span><input data-project-field="initials" value="" /></label>
      <label><span>Tags</span><input data-project-field="tags" value="" /></label>
    </div>
    <div class="form-grid two-col">
      <label><span>Live Demo</span><input data-project-field="liveDemo" value="" /></label>
      <label><span>GitHub / Source</span><input data-project-field="github" value="" /></label>
    </div>
  `;
  list.appendChild(card);
}

function addBlogCard() {
  const list = document.getElementById('blogList');
  const card = document.createElement('div');
  card.className = 'admin-card';
  card.innerHTML = `
    <div class="admin-card-header">
      <strong>New article</strong>
      <button type="button" class="button-secondary remove-item" data-blog-remove="new">Remove</button>
    </div>
    <label><span>Title</span><input data-blog-field="title" value="" /></label>
    <div class="form-grid two-col">
      <label><span>Category</span><input data-blog-field="category" value="" /></label>
      <label><span>Link</span><input data-blog-field="link" value="" /></label>
    </div>
    <label><span>Excerpt</span><textarea data-blog-field="excerpt" rows="3"></textarea></label>
  `;
  list.appendChild(card);
}

function resetData() {
  const confirmed = window.confirm('This will clear the browser content. Continue?');
  if (!confirmed) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
  hydrateFromStorage();
}

document.addEventListener('DOMContentLoaded', () => {
  const isAuthenticated = localStorage.getItem(AUTH_KEY) === 'true';
  setAdminAccess(isAuthenticated);

  document.getElementById('adminLoginForm').addEventListener('submit', loginAdmin);
  document.getElementById('logoutAdmin').addEventListener('click', logoutAdmin);
  document.getElementById('saveLocal').addEventListener('click', saveCurrentState);
  document.getElementById('exportJson').addEventListener('click', exportJson);
  document.getElementById('resetData').addEventListener('click', resetData);
  document.getElementById('addProject').addEventListener('click', addProjectCard);
  document.getElementById('addBlog').addEventListener('click', addBlogCard);

  document.getElementById('importJson').addEventListener('change', (event) => {
    const [file] = event.target.files;
    importJson(file);
  });

  document.addEventListener('click', (event) => {
    const projectButton = event.target.closest('[data-project-remove]');
    const blogButton = event.target.closest('[data-blog-remove]');

    if (projectButton) {
      const card = projectButton.closest('.admin-card');
      card.remove();
    }

    if (blogButton) {
      const card = blogButton.closest('.admin-card');
      card.remove();
    }
  });

  if (isAuthenticated) {
    hydrateFromStorage();
  }
});
