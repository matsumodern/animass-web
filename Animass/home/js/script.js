// 光の粒子をランダムに漂わせる簡易アニメーション
const particles = document.querySelector('.particles');

for (let i = 0; i < 40; i++) {
  const particle = document.createElement('span');
  particle.classList.add('particle');
  particle.style.left = Math.random() * 100 + '%';
  particle.style.top = Math.random() * 100 + '%';
  particle.style.animationDelay = `${Math.random() * 5}s`;
  particles.appendChild(particle);
}

const style = document.createElement('style');
style.textContent = `
  .particle {
    position: absolute;
    width: 6px;
    height: 6px;
    background: rgba(255,255,255,0.8);
    border-radius: 50%;
    animation: float 8s infinite ease-in-out;
  }
  @keyframes float {
    0% { transform: translateY(0px) scale(1); opacity: 1; }
    50% { transform: translateY(-30px) scale(1.2); opacity: 0.6; }
    100% { transform: translateY(0px) scale(1); opacity: 1; }
  }
`;
document.head.appendChild(style);
