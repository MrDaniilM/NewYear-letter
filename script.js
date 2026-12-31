const snow = document.getElementById('snow');
const openButton = document.getElementById('openLetter');
const letter = document.getElementById('letter');

for (let i = 0; i < 34; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = Math.random() > 0.45 ? '✧' : '·';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.opacity = `${0.25 + Math.random() * 0.55}`;
  flake.style.fontSize = `${5 + Math.random() * 10}px`;
  flake.style.animationDuration = `${9 + Math.random() * 16}s`;
  flake.style.animationDelay = `${-Math.random() * 20}s`;
  snow.appendChild(flake);
}

openButton.addEventListener('click', () => {
  document.body.classList.add('opened');
  letter.setAttribute('aria-hidden', 'false');
  letter.classList.add('show');
  window.setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
});
