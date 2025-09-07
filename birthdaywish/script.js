const blowBtn = document.getElementById('blowBtn');
const flames = document.querySelectorAll('.flame');
const wishMsg = document.getElementById('wishMsg');

blowBtn.addEventListener('click', () => {
  blowBtn.disabled = true;

  let delay = 0;
  flames.forEach((flame) => {
    setTimeout(() => {
      flame.style.animation = 'extinguish 1s forwards';
      flame.style.opacity = '0';
    }, delay);
    delay += 600;
  });

  setTimeout(() => {
    wishMsg.classList.add('show');
  }, delay + 400);
});
