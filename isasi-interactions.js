function wireIsasi(root) {
  root.querySelectorAll('[data-isasi-jump]').forEach((button) => {
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.isasiJump);
      target.focus({ preventScroll: true });
      if (target.id === 'isasi-title') window.scrollTo({ top: 0 });
      else target.scrollIntoView({ block: 'start' });
    });
  });

  const dialog = root.querySelector('.isasi-lightbox');
  if (!dialog?.showModal) return;
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('p');

  root.querySelectorAll('[data-isasi-image]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const thumbnail = link.querySelector('img');
      image.src = thumbnail.currentSrc || thumbnail.src;
      image.alt = thumbnail.alt;
      dialog.classList.toggle('isasi-lightbox--revit-viewport', link.parentElement.classList.contains('isasi-revit-viewport'));
      caption.textContent = link.parentElement.querySelector('figcaption').textContent;
      dialog.showModal();
    });
  });
}
