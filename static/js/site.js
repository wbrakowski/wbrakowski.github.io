(function () {
  var root = document.documentElement;

  var toggle = document.getElementById('theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  document.querySelectorAll('.content pre').forEach(function (pre) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.innerText.replace(/\s*Copy$/, '')).then(function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
      });
    });
    pre.appendChild(btn);
  });

  document.querySelectorAll('.embed-placeholder button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('.embed-placeholder');
      var frame = document.createElement('iframe');
      frame.src = box.dataset.embedSrc;
      frame.title = box.dataset.embedTitle || 'Video';
      frame.width = box.dataset.embedWidth || 640;
      frame.height = box.dataset.embedHeight || 360;
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      box.replaceWith(frame);
    });
  });

  var giscusBtn = document.getElementById('load-giscus');
  if (giscusBtn) {
    giscusBtn.addEventListener('click', function () {
      var s = document.createElement('script');
      s.src = 'https://giscus.app/client.js';
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.setAttribute('data-repo', giscusBtn.dataset.repo);
      s.setAttribute('data-repo-id', giscusBtn.dataset.repoId);
      s.setAttribute('data-category', giscusBtn.dataset.category);
      s.setAttribute('data-category-id', giscusBtn.dataset.categoryId);
      s.setAttribute('data-mapping', 'pathname');
      s.setAttribute('data-strict', '0');
      s.setAttribute('data-reactions-enabled', '1');
      s.setAttribute('data-emit-metadata', '0');
      s.setAttribute('data-input-position', 'top');
      s.setAttribute('data-theme', root.dataset.theme === 'dark' ? 'dark' : 'light');
      s.setAttribute('data-lang', 'en');
      document.getElementById('giscus-container').appendChild(s);
      giscusBtn.remove();
    });
  }
})();
