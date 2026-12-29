// Enhancement only. Keep the demo controls and the static illustrations independent of the player.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let bundle;

function loadMoments() {
  // One first-party request for all six scenes, independent of demo selections.
  bundle ??= Promise.all([
    import('./vendor/lottie-light-5.13.0.min.js'),
    fetch(new URL('./assets/motion/moments.json', import.meta.url)).then((response) => {
      if (!response.ok) throw new Error('Unavailable animation data');
      return response.json();
    }),
  ]).then(([, clips]) => clips);
  return bundle;
}

if ('IntersectionObserver' in window && 'customElements' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (!target.isConnected) continue;
        if (target.localName === 'ktr-mascot') {
          target.inView = intersectionRatio >= 0.35;
          target.sync();
        } else if (intersectionRatio >= 0.35) {
          observer.unobserve(target);
          if (!reduced.matches) target.classList.add('arrived');
        }
      }
    },
    { threshold: 0.35 },
  );

  class Mascot extends HTMLElement {
    connectedCallback() {
      observer.observe(this);
    }
    disconnectedCallback() {
      observer.unobserve(this);
      this.inView = false;
      this.finish();
    }
    finish() {
      this.played = true;
      this.player?.destroy();
      this.player = null;
      this.stage?.remove();
      this.stage = null;
    }
    replay() {
      // Additions to the receipt can earn another response. Never queue up repeated taps.
      if (!this.played || !this.inView || reduced.matches || document.hidden) return;
      this.played = false;
      this.sync();
    }
    sync() {
      if (reduced.matches) {
        if (this.player) this.finish();
      } else if (!this.inView || document.hidden) {
        this.player?.pause();
      } else if (this.player) {
        if (this.stage.isConnected) this.player.play();
      } else if (!this.played && !this.waiting) {
        this.start();
      }
    }
    async start() {
      this.waiting = true;
      try {
        const clips = await loadMoments();
        if (!this.isConnected || this.played || reduced.matches || document.hidden || !this.inView) return;
        const stage = document.createElement('span');
        this.stage = stage;
        const player = window.lottie.loadAnimation({
          container: stage,
          renderer: 'svg',
          loop: false,
          autoplay: false,
          // Lottie mutates the scene data as it prepares its paths.
          animationData: structuredClone(clips[this.dataset.clip]),
          rendererSettings: { focusable: false },
        });
        this.player = player;
        player.addEventListener('DOMLoaded', () => {
          if (player !== this.player) return;
          this.prepend(stage);
          this.sync();
        });
        const done = () => {
          if (player === this.player) this.finish();
        };
        player.addEventListener('complete', done);
        player.addEventListener('error', done);
      } catch {
        // The still remains visible on slow connections and if animation is unsupported.
        this.finish();
      } finally {
        this.waiting = false;
      }
    }
  }

  const chapters = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      chapters.unobserve(entry.target);
      if (!reduced.matches && entry.boundingClientRect.top > 0) entry.target.classList.add('appear');
    }
  }, { rootMargin: '0px 0px 24px' });
  document.querySelectorAll('main > section:not(.install-guide)').forEach((section) => chapters.observe(section));
  customElements.define('ktr-mascot', Mascot);
  const sync = () => document.querySelectorAll('ktr-mascot').forEach((actor) => actor.sync());
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  document.querySelectorAll('.till, .mosaic, .planner, .native-previews').forEach((el) => observer.observe(el));
}
