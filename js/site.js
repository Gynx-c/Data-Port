document.addEventListener('DOMContentLoaded', function () {
  const projectTarget = document.querySelector('[data-project-list]');
  const blogTarget = document.querySelector('[data-blog-list]');

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function isUsableLink(url) {
    if (typeof url !== 'string') return false;
    const value = url.trim();
    if (!value || value === '#' || /YOUR_|yourusername|yourdomain/i.test(value)) return false;
    // Reject whitespace/control characters, backslash tricks, and
    // protocol-relative URLs, which can smuggle in an unexpected scheme/host.
    if (/[\s\\\u0000-\u001f\u007f]/.test(value) || value.startsWith('//')) return false;
    try {
      const parsed = new URL(value, 'https://example.invalid/');
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function limitedItems(target, items) {
    const limit = Number(target?.dataset.limit);
    return Number.isFinite(limit) && limit > 0 ? items.slice(0, limit) : items;
  }

  function renderProjectCards(projects) {
    if (!projectTarget) return;
    if (!Array.isArray(projects) || projects.length === 0) {
      projectTarget.innerHTML = '<p>Projects will appear here once they are added.</p>';
      return;
    }

    projectTarget.innerHTML = limitedItems(projectTarget, projects).map((project) => {
      const tags = Array.isArray(project.tags)
        ? project.tags
        : String(project.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean);
      const initials = project.initials || String(project.name || 'Project').slice(0, 2).toUpperCase();
      const links = [
        isUsableLink(project.liveDemo)
          ? `<a href="${escapeHtml(project.liveDemo)}" class="button-secondary" target="_blank" rel="noreferrer">Live Demo</a>`
          : '',
        isUsableLink(project.github)
          ? `<a href="${escapeHtml(project.github)}" class="button-secondary" target="_blank" rel="noreferrer">GitHub / Source</a>`
          : ''
      ].join('');

      return `
        <article class="project-card">
          <div class="project-thumb">${escapeHtml(initials)}</div>
          <div>
            <h3>${escapeHtml(project.name)}</h3>
            <p>${escapeHtml(project.summary)}</p>
          </div>
          <div class="tag-list">
            ${tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join('')}
          </div>
          ${links ? `<div class="project-links">${links}</div>` : ''}
        </article>
      `;
    }).join('');
  }

  function renderBlogCards(posts) {
    if (!blogTarget) return;
    if (!Array.isArray(posts) || posts.length === 0) {
      blogTarget.innerHTML = '<p>Articles will appear here once they are added.</p>';
      return;
    }

    blogTarget.innerHTML = limitedItems(blogTarget, posts).map((post) => {
      const hasArticle = isUsableLink(post.link) && post.link !== 'blog.html';
      return `
        <article class="blog-card">
          <p class="eyebrow">${escapeHtml(post.category)}</p>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.excerpt)}</p>
          <div class="project-links">
            ${hasArticle
              ? `<a href="${escapeHtml(post.link)}" class="button-secondary">Read article</a>`
              : '<span class="tag">Article coming soon</span>'}
          </div>
        </article>
      `;
    }).join('');
  }

  async function fetchJson(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Could not load ${path}`);
    return response.json();
  }

  async function loadContent() {
    let content = null;
    try {
      content = await fetchJson('data/site-content.json');
    } catch (error) {
      content = null;
    }

    if (projectTarget) {
      if (content && Array.isArray(content.projects)) {
        renderProjectCards(content.projects);
      } else {
        try {
          renderProjectCards(await fetchJson('data/projects.json'));
        } catch (error) {
          projectTarget.innerHTML = '<p>Project data is not available yet.</p>';
        }
      }
    }

    if (blogTarget) {
      if (content && Array.isArray(content.blog)) {
        renderBlogCards(content.blog);
      } else {
        try {
          renderBlogCards(await fetchJson('data/blog-posts.json'));
        } catch (error) {
          blogTarget.innerHTML = '<p>Articles will appear here once they are added.</p>';
        }
      }
    }
  }

  loadContent();

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      const name = document.querySelector('#name').value.trim();
      const email = document.querySelector('#email').value.trim();
      const message = document.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        event.preventDefault();
        alert('Please complete the required fields before sending your message.');
      }
      // Otherwise submit to the FormSubmit address declared in index.html.
    });
  }
});
