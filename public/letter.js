const music = document.querySelector('#piano');
const toggle = document.querySelector('#music');
const label = document.querySelector('#music-label');
const status = document.querySelector('#status');
const letter = document.querySelector('#loi-chuc');
let chosenMusic = false;

music.volume = 0.45;
toggle.hidden = false;

function updateLabel() {
  toggle.setAttribute('aria-pressed', String(!music.paused));
  label.textContent = music.paused ? 'Bật nhạc' : 'Tắt nhạc';
}

async function startMusic() {
  try {
    await music.play();
    status.textContent = '';
  } catch {
    status.textContent = 'Chưa thể phát nhạc. Bạn có thể thử lại bằng nút Bật nhạc.';
  }
  updateLabel();
}

music.addEventListener('play', updateLabel);
music.addEventListener('pause', updateLabel);
toggle.addEventListener('click', () => {
  chosenMusic = true;
  if (music.paused) startMusic();
  else music.pause();
});
document.querySelector('.open').addEventListener('click', () => {
  if (!chosenMusic) {
    chosenMusic = true;
    startMusic();
  }
  letter.focus({ preventScroll: true });
});
