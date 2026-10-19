import confetti from 'canvas-confetti';

/**
 * Fires a gorgeous floral/heart confetti burst across the screen
 */
export function triggerHugConfetti(particleType = 'petals') {
  const count = 120;
  const defaults = {
    origin: { y: 0.65 },
    zIndex: 9999,
  };

  const momColors = ['#f43f5e', '#fb7185', '#fda4af', '#f59e0b', '#fbbf24', '#ffffff'];
  const sisColors = ['#a855f7', '#ec4899', '#38bdf8', '#c084fc', '#f472b6', '#ffffff'];
  const colors = particleType === 'petals' ? momColors : sisColors;

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
      colors,
    });
  }

  // Multi-tier burst for high emotional impact
  fire(0.25, {
    spread: 26,
    startVelocity: 55,
  });

  fire(0.2, {
    spread: 60,
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
}
