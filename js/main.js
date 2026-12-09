(function () {
  var root = document.documentElement, P = window.PROJECTS, EMAIL = 'mrazaai.consultant@gmail.com', WA = '923251216180';
  function $(s, c) { return (c || document).querySelector(s) } function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)) }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;') }
  function toast(m) { var t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('show'); setTimeout(function () { t.classList.remove('show') }, 3200) }
  /* theme */
  try { root.setAttribute('data-theme', localStorage.getItem('theme') || 'dark') } catch (e) { root.setAttribute('data-theme', 'dark') }
  $('#theme').setAttribute('aria-label', root.getAttribute('data-theme') === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  $('#theme').onclick = function () { var n = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; root.setAttribute('data-theme', n); $('#theme').setAttribute('aria-label', n === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); try { localStorage.setItem('theme', n) } catch (e) { } };
  /* hamburger */
  var links = $('#links'); $('#burger').onclick = function () { links.classList.toggle('show') };
  /* mega menu: hover delay, click, keyboard, outside, Esc */
  var li = $('#megaLi'), mb = $('#megaBtn'), timer, desk = function () { return innerWidth > 820 };
  function setOpen(o) { li.classList.toggle('open', o); mb.setAttribute('aria-expanded', o) }
  mb.onclick = function () { setOpen(!li.classList.contains('open')) };
  li.addEventListener('mouseenter', function () { if (desk()) { clearTimeout(timer); setOpen(true) } });
  li.addEventListener('mouseleave', function () { if (desk()) { timer = setTimeout(function () { setOpen(false) }, 250) } });
  li.addEventListener('focusin', function () { if (desk()) setOpen(true) });
  li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) setOpen(false) });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setOpen(false); mb.focus() } });
  document.addEventListener('click', function (e) { if (!li.contains(e.target)) setOpen(false) });
  $$('.links a.nl').forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('show') }) });
  /* case study page */
  var cs = $('#cs');
  if (cs) {
    var k = new URLSearchParams(location.search).get('p'), d = P.filter(function (x) { return x.key === k })[0] || P[0];
    document.title = d.name + ' — Case Study';
    cs.innerHTML = '<a class="btn" href="index.html#projects">← Back to projects</a><h1 style="margin-top:20px">' + esc(d.name) + '</h1><div class="pimg ' + d.type + '"><span class="type">' + (d.type === 'web' ? 'WEBSITE' : 'AUTOMATION') + '</span>' + (d.img ? '<img src="' + d.img + '" alt="' + esc(d.name) + '">' : '<span class="pimg-title">' + esc(d.name) + '</span>') + '</div><h4>Problem</h4><p>' + esc(d.problem) + '</p><h4>Solution</h4><p>' + esc(d.solution) + '</p><h4>How it works</h4><ol>' + d.steps.map(function (s) { return '<li>' + esc(s) + '</li>' }).join('') + '</ol><h4>Tools</h4><p>' + esc(d.tools) + '</p><h4>Result</h4><p>' + esc(d.result) + '</p>' + (d.type === 'web' ? '<div class="acts" style="margin-top:24px"><a class="btn" href="' + d.github + '" target="_blank" rel="noopener">GitHub Source Code</a><a class="btn p" href="' + d.live + '" target="_blank" rel="noopener">Live Production URL</a></div>' : '');
    return
  }
  /* projects: cards + 3 filters */
  var fc = $('#fCat'), fp = $('#fProj'), grid = $('#pgrid');
  function fillProj() { var c = fc.value; fp.innerHTML = '<option value="all">All projects</option>' + P.filter(function (p) { return c === 'all' || p.type === c }).map(function (p) { return '<option value="' + p.key + '">' + esc(p.name) + '</option>' }).join('') }
  function render() {
    var c = fc.value, pk = fp.value, list = P.filter(function (p) { return (c === 'all' || p.type === c) && (pk === 'all' || p.key === pk) });
    grid.innerHTML = list.length ? list.map(function (p) {
      var web = p.type === 'web';
      return '<article class="card proj"><div class="pimg ' + p.type + '"><span class="type">' + (web ? 'WEBSITE' : 'AUTOMATION') + '</span>' + (p.img ? '<img src="' + p.img + '" alt="' + esc(p.name) + '">' : '<span class="pimg-title">' + esc(p.name) + '</span>') + '</div><div class="bd"><h3>' + esc(p.name) + '</h3><p>' + esc(p.problem) + '</p><div class="acts"><a class="btn p" href="case-study.html?p=' + p.key + '">Case Study</a>' + (web ? '<a class="btn" href="' + p.github + '" target="_blank" rel="noopener">GitHub</a><a class="btn" href="' + p.live + '" target="_blank" rel="noopener">Live URL</a>' : '') + '</div></div></article>'
    }).join('') : '<p class="empty">No projects match.</p>'
  }
  function apply(c, pk) { fc.value = c || 'all'; fillProj(); fp.value = pk || 'all'; render() }
  fc.onchange = function () { fillProj(); render() }; fp.onchange = render; $('#reset').onclick = function () { apply('all', 'all') };
  $$('.mega a[data-f]').forEach(function (a) { a.addEventListener('click', function () { apply(a.dataset.f, a.dataset.p); setOpen(false); links.classList.remove('show') }) });
  apply('all', 'all');
  /* nav highlight */
  var nl = $$('.links a.nl');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) nl.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id) }) }) }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(function (s) { io.observe(s) });
  /* arrow: only top or bottom */
  var ar = $('#arrow'); function bot() { return innerHeight + scrollY >= document.documentElement.scrollHeight - 80 }
  function sync() { var u = bot(); ar.classList.toggle('up', u); ar.setAttribute('aria-label', u ? 'Scroll to top' : 'Scroll to bottom') }
  ar.onclick = function () { scrollTo({ top: bot() ? 0 : document.documentElement.scrollHeight, behavior: 'smooth' }) };
  addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
  /* hire me configurator */
  var D = { 'Website': 'a responsive, SEO-ready website with forms and integrations', 'n8n automation': 'an n8n workflow with error handling, logging and documentation', 'GoHighLevel setup': 'a GHL pipeline, follow-up sequences and booking calendar', 'Website + automation': 'a website connected to an automated lead and follow-up workflow' };
  function brief() {
    $('#deliv').textContent = 'You’ll get ' + D[$('#hNeed').value] + '.';
    return 'Service: ' + $('#hNeed').value + '\nProject details: ' + ($('#hBiz').value || 'Not provided') + '\nTimeline: ' + $('#hTime').value + '\nBudget: ' + $('#hBud').value;
  }
  $('#hNeed').addEventListener('change', brief); brief();
  $('#hireForm').onsubmit = function (e) { e.preventDefault(); location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Project inquiry') + '&body=' + encodeURIComponent(brief()) };
  $('#hWa').onclick = function () { open('https://wa.me/' + WA + '?text=' + encodeURIComponent('Hi Mohsin, here is my project brief:\n' + brief()), '_blank') };
  /* contact form -> mailto */
  $('#contactForm').onsubmit = function (e) { e.preventDefault(); location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Message from ' + $('#cN').value) + '&body=' + encodeURIComponent($('#cM').value + '\n\nFrom: ' + $('#cN').value + ' (' + $('#cE').value + ')'); toast('Opening your email app…') };
})();
