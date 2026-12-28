// Soundtrack and effects edited from the supplied clip. The data script keeps
// everything local, including when the game runs directly from a file.
(() => {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;

  function initializeSound(clips) {

  const lesson = document.querySelector("#lesson");
  const work = document.querySelector("#work");
  let context, music, effects, bank, pendingCue;
  const voices = new Set();

  function decode(encoded) {
    const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
    return context.decodeAudioData(bytes.buffer);
  }

  // The same loop keeps its place while the reader moves between pages.
  function mix() {
    if (!music) return;
    const level = lesson.hidden ? 0.11 : work.classList.contains("repair") ? 0.085 : 0.06;
    music.gain.setTargetAtTime(level, context.currentTime, 0.15);
  }

  function loadClips() {
    decode(clips.effects).then(buffer => {
      bank = buffer;
      if (pendingCue && !document.hidden) play(...pendingCue);
      pendingCue = null;
    }).catch(() => console.warn("ChemiStation could not decode the sound effects."));
    decode(clips.loop).then(buffer => {
      const loop = context.createBufferSource();
      loop.buffer = buffer;
      loop.loop = true;
      loop.connect(music);
      loop.start();
      mix();
    }).catch(() => console.warn("ChemiStation could not decode the music."));
  }

  // Start from a tap or keypress, never from a page load. Resume the existing
  // context on mobile instead of creating another loop on the next tap.
  function start() {
    if (document.hidden) return;
    if (!context) {
      try { context = new Audio(); } catch { return; }
      music = context.createGain();
      effects = context.createGain();
      music.gain.value = 0;
      effects.gain.value = 0.10;
      music.connect(context.destination);
      effects.connect(context.destination);
      loadClips();
    }
    if (context.state !== "running") context.resume().catch(() => {});
  }

  function play(name, rate = 1) {
    if (!context || document.hidden) return;
    if (!bank) {
      pendingCue = [name, rate];
      return;
    }
    // All eight sounds share one WAV. Stop the oldest tail on rapid taps.
    if (voices.size >= 3) {
      const oldest = voices.values().next().value;
      oldest.stop();
      voices.delete(oldest);
    }
    const [offset, duration] = clips.slices[name];
    const voice = context.createBufferSource();
    voice.buffer = bank;
    voice.playbackRate.value = rate;
    voice.connect(effects);
    voice.onended = () => voices.delete(voice);
    voices.add(voice);
    voice.start(0, offset, duration);
  }

  function playCorrectDing() {
    if (!context || document.hidden) return;
    const start = context.currentTime;
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.42, start);
    envelope.gain.exponentialRampToValueAtTime(0.001, start + 0.72);
    envelope.connect(effects);
    for (const [frequency, volume] of [[1046.5, 1], [2637, 0.28], [4186, 0.09]]) {
      const tone = context.createOscillator();
      const partial = context.createGain();
      tone.type = "sine";
      tone.frequency.setValueAtTime(frequency, start);
      partial.gain.value = volume;
      tone.connect(partial);
      partial.connect(envelope);
      tone.start(start);
      tone.stop(start + 0.74);
    }
  }

  // Puzzle buttons set data-cue in their own click handlers, before bubbling.
  document.addEventListener("pointerdown", start, {capture: true, passive: true});
  document.addEventListener("touchstart", start, {capture: true, passive: true});
  document.addEventListener("click", event => {
    start();
    const target = event.target.closest("button, a");
    if (!target) return;
    if (target.dataset.cue === "correct") playCorrectDing();
    else if (target.dataset.cue) play(target.dataset.cue);
    else if (target.matches("[aria-disabled]")) play("lock");
    else if (target.matches("#samples button")) {
      play("tap", { Cu: 0.78, Al: 1, C: 1.26 }[target.textContent]);
    } else if (target.id === "states") {
      play(target.textContent === "Show states" ? "back" : "open");
    } else if (target.matches("#previous, #home")) play("back");
    else if (target.id === "next" &&
      (!target.hash.includes("/") || work.querySelector(".repair .result"))) play("finish");
    else if (target.matches("#lesson-mode, #puzzle, .topic")) play("open");
    else play("tap");
  });
  document.addEventListener("input", event => {
    if (event.target.id !== "amount") return;
    start();
    play("tap", [0.84, 1, 1.26][event.target.valueAsNumber]);
  });
  document.addEventListener("keydown", event => {
    if (!event.repeat) start();
  });
  const observer = new MutationObserver(mix);
  observer.observe(lesson, { attributes: true, attributeFilter: ["hidden"] });
  observer.observe(work, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", () => {
    if (!context) return;
    if (document.hidden) {
      pendingCue = null;
      context.suspend().catch(() => {});
    } else start();
  });
  }

  if (window.chemiClips) {
    initializeSound(window.chemiClips);
  } else {
    const fallback = document.createElement("script");
    fallback.src = "audio.js";
    fallback.onload = () => {
      if (window.chemiClips) initializeSound(window.chemiClips);
    };
    fallback.onerror = () => console.warn("ChemiStation could not load its sound effects.");
    document.head.append(fallback);
  }
})();
