// Несколько падающих звёзд с разной задержкой
for (let j = 0; j < 3; j++) {
  const meteor = document.createElement('div');
  meteor.classList.add('shooting-star');
  meteor.style.left = `${55 + j * 18}%`;
  meteor.style.top = `${8 + j * 14}%`;
  meteor.style.setProperty('--shoot-delay', `${j * 2.5 + 1}s`);
  starsContainer.appendChild(meteor);
}
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

// Открытие по клику на любую карточку фото
document.querySelectorAll('.photo-card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    const caption = card.querySelector('.photo-caption');
    if (!img) return;

    lightboxImg.src = img.getAttribute('src');
    lightboxImg.alt = img.getAttribute('alt') || caption?.textContent || 'Фото';
    lightboxCaption.textContent = caption ? caption.textContent : '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.src = '';
}

// Закрытие по кнопке или клику вне изображения
lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// Закрытие по клавише Escape
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && lightbox.classList.contains('open')) {
    closeLightbox();
  }
});