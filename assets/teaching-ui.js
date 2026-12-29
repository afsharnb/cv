(() => {
  'use strict';
  const select = document.getElementById('resource-course');
  const results = document.getElementById('resource-results');
  const status = document.getElementById('resource-status');
  const search = document.getElementById('resource-search');
  if (!select || !results || !status || !search) return;
  const courses = Array.from(document.querySelectorAll('#teaching .tag'), tag => tag.textContent.trim());
  for (const course of courses) select.add(new Option(course, course));
  const rows = Array.isArray(window.TEACHING_RESOURCES) ? window.TEACHING_RESOURCES : [];
  function safeLink(value) {
    if (typeof value !== 'string' || !value.trim()) return null;
    const url = value.trim();
    if (/^https?:\/\//i.test(url)) {
      try { return new URL(url).href; } catch (_) { return null; }
    }
    // Local file paths are deliberately relative to the website root.
    if (/^materials\/[a-zA-Z0-9_./% ()-]+$/.test(url) && !url.split('/').includes('..')) return url;
    return null;
  }
  function link(label, value, type) {
    const href = safeLink(value);
    if (!href) return null;
    const a = document.createElement('a');
    a.className = 'resource-link resource-' + type;
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    const icon = document.createElement('span');
    icon.className = 'resource-file-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = type === 'pdf' ? 'PDF' : type === 'video' ? '▶' : '↗';
    a.append(icon, document.createTextNode(label));
    return a;
  }
  const normalized = rows.filter(row => row && typeof row.title === 'string' && courses.includes(row.course))
    .map(row => ({...row, pdf:safeLink(row.pdf),video:safeLink(row.video),supplementary:safeLink(row.supplementary)}))
    .filter(row => row.pdf || row.video || row.supplementary);
  function render() {
    const query = search.value.trim().toLowerCase();
    const filtered = normalized.filter(row => (!select.value || row.course === select.value) &&
      (!query || (row.course + ' ' + row.title).toLowerCase().includes(query)));
    results.replaceChildren();
    status.textContent = '';
    if (!filtered.length) {
      const empty = document.createElement('p');
      empty.className = 'resource-empty';
      empty.textContent = !normalized.length ? 'No lecture materials have been published yet.' :
        query ? 'No materials match your search.' : 'No materials have been published for this course yet.';
      results.append(empty);
      return;
    }
    status.textContent = filtered.length + (filtered.length === 1 ? ' lecture' : ' lectures');
    for (const row of filtered) {
      const article = document.createElement('article');
      article.className = 'resource-item';
      const copy = document.createElement('div');
      const course = document.createElement('p');
      course.className = 'resource-course-name';
      course.textContent = row.course;
      const title = document.createElement('h3');
      title.textContent = row.title;
      copy.append(course,title);
      const links = document.createElement('div');
      links.className = 'resource-actions';
      for (const a of [link('Lecture Notes',row.pdf,'pdf'),link('Recorded Lecture',row.video,'video'),link('Supplementary Material',row.supplementary,'other')]) {
        if (a) links.append(a);
      }
      article.append(copy,links);
      results.append(article);
    }
  }
  select.addEventListener('change',render);
  search.addEventListener('input',render);
  render();
})();
