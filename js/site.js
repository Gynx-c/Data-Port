document.addEventListener('DOMContentLoaded', function () {
  const projectTarget = document.querySelector('[data-project-list]');
  const blogTarget = document.querySelector('[data-blog-list]');

  function renderProjectCards(projects) {
    if (!projectTarget) return;
    const items = projects.slice(0, 3);
    projectTarget.innerHTML = items.map((project) => {
      const tags = Array.isArray(project.tags)
        ? project.tags
        : String(project.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean);

      return `
        <article class="project-card">
          <div class="project-thumb">${project.initials || project.name.slice(0, 2).toUpperCase()}</div>
          <div>
            <h3>${project.name}</h3>
            <p>${project.summary}</p>
          </div>
          <div class="tag-list">
            ${tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${project.liveDemo || '#'}" class="button-secondary" target="_blank" rel="noreferrer">Live Demo</a>
            <a href="${project.github || '#'}" class="button-secondary" target="_blank" rel="noreferrer">GitHub / Source</a>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderBlogCards(posts) {
    if (!blogTarget) return;
    blogTarget.innerHTML = posts.slice(0, 3).map((post) => `
      <article class="blog-card">
        <p class="eyebrow">${post.category}</p>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="project-links">
          <a href="${post.link || '#'}" class="button-secondary">Read article</a>
        </div>
      </article>
    `).join('');
  }

  fetch('data/site-content.json')
    .then((response) => response.ok ? response.json() : null)
    .then((content) => {
      if (content && Array.isArray(content.projects)) {
        renderProjectCards(content.projects);
      } else {
        return fetch('data/projects.json');
      }
    })
    .then((response) => {
      if (!response) return;
      return response.json();
    })
    .then((projects) => {
      if (!projects || !projectTarget) return;
      renderProjectCards(projects);
    })
    .catch(() => {
      if (projectTarget) {
        projectTarget.innerHTML = '<p>Project data is not available yet. Add your entries to data/projects.json or the admin dashboard.</p>';
      }
    });

  fetch('data/site-content.json')
    .then((response) => response.ok ? response.json() : null)
    .then((content) => {
      if (content && Array.isArray(content.blog)) {
        renderBlogCards(content.blog);
      } else {
        return fetch('data/blog-posts.json');
      }
    })
    .then((response) => {
      if (!response) return;
      return response.json();
    })
    .then((posts) => {
      if (!posts || !blogTarget) return;
      renderBlogCards(posts);
    })
    .catch(() => {
      if (blogTarget) {
        blogTarget.innerHTML = '<p>Blog posts will appear here once you add entries via the admin dashboard.</p>';
      }
    });

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      const name = document.querySelector('#name').value.trim();
      const email = document.querySelector('#email').value.trim();
      const message = document.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        event.preventDefault();
        alert('Please complete the required fields before sending your message.');
        return;
      }

      contactForm.action = 'https://formsubmit.co/hello@yourdomain.com';
      contactForm.method = 'POST';
    });
  }
});
