// Durations and stagger are expressed in seconds. Parallax is measured in CSS pixels.
export const animation = {
  duration: { fast: 0.16, base: 0.32, reveal: 0.65, counter: 1.25, float: 4 },
  ease: [0.22, 1, 0.36, 1],
  gsapEase: 'power3.out',
  spring: { stiffness: 280, damping: 25, mass: 0.6 },
  stagger: 0.075,
  hover: { scale: 1.025, tilt: 5, magnetic: 0.18 },
  parallax: 20,
}
