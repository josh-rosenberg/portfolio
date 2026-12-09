/* Lightbox: click a figure's image to view it on top of the page.
   Click the image to zoom in and out; click outside it, press Esc or the X to close. */
(function () {
  var box, img, closeBtn, lastFocus;
  function build() {
    box = document.createElement('div');
    box.className = 'lb';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Image viewer');
    box.hidden = true;
    closeBtn = document.createElement('button');
    closeBtn.className = 'lb-x';
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.innerHTML = '&times;';
    img = document.createElement('img');
    img.className = 'lb-img';
    img.alt = '';
    box.appendChild(closeBtn);
    box.appendChild(img);
    document.body.appendChild(box);
    img.addEventListener('click', function (e) {
      e.stopPropagation();
      zoom(e);
    });
    box.addEventListener('click', function (e) {
      if (e.target !== img) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!box.hidden && e.key === 'Escape') close();
    });
  }
  function zoom(e) {
    if (box.classList.contains('zoom')) {
      box.classList.remove('zoom'); img.style.width = '';
      box.setAttribute('aria-label', 'Image viewer'); return;
    }
    var r = img.getBoundingClientRect();
    var fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    var w = Math.max(img.naturalWidth, r.width * 2);
    box.classList.add('zoom');
    img.style.width = w + 'px';
    box.setAttribute('aria-label', 'Image viewer, zoomed in');
    box.scrollLeft = Math.max(0, fx * img.offsetWidth - box.clientWidth / 2);
    box.scrollTop = Math.max(0, fy * img.offsetHeight - box.clientHeight / 2);
  }
  function open(src, alt) {
    if (!box) build();
    lastFocus = document.activeElement;
    img.src = src;
    img.alt = alt || '';
    box.classList.remove('zoom');
    img.style.width = '';
    box.setAttribute('aria-label', 'Image viewer');
    box.hidden = false;
    document.documentElement.classList.add('lb-open');
    closeBtn.focus();
  }
  function close() {
    box.hidden = true;
    box.classList.remove('zoom');
    img.style.width = '';
    document.documentElement.classList.remove('lb-open');
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('figure a');
    if (!a || !a.querySelector('img')) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    var i = a.querySelector('img');
    open(a.getAttribute('href') || i.src, i.alt);
  });
})();
