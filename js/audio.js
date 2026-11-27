/**
 * LokaNusa Acoustic Audio Studio
 * Pemodelan Akustik Fisik (Physical Modeling) Web Audio API:
 * - Convolution Reverb Pendopo (ConvolverNode) + Soft Compressor
 * - Karplus-Strong Plucked String Synthesis (Sasando & Sape')
 * - Stochastic Bamboo Kuruluk Rattle (Angklung)
 * - Inharmonic Bronze Metallophone + Ombak Detuning + Gong (Gamelan)
 * - Hollow Bamboo Xylophone (Rindik Bali)
 * - Membrane + Palm Slap Percussion (Tifa Papua)
 * - Narasi Suara Bahasa Indonesia (Web Speech API)
 */

const INSTRUMENTS = [
  {
    id: 'angklung',
    name: 'Angklung',
    origin: 'Jawa Barat • Warisan Budaya UNESCO',
    badge: 'Bambu • Kuruluk Oktaf',
    description:
      'Alat musik bambu khas Sunda yang berbunyi melalui getaran cepat (kuruluk) dari dua tabung bambu berjarak satu oktaf yang saling beradu dengan tabung penyangga.',
    narration:
      'Angklung adalah alat musik tradisional dari Jawa Barat yang terbuat dari bambu. Suaranya yang khas dihasilkan dengan cara digoyangkan sehingga tabung bambu bergetar menghasilkan nada pentatonis yang hangat.',
    synthType: 'angklung',
    notes: [
      { label: 'Da', freq: 293.66 },
      { label: 'Mi', freq: 329.63 },
      { label: 'Na', freq: 392.0 },
      { label: 'Ti', freq: 440.0 },
      { label: 'La', freq: 523.25 },
    ],
    melody: [0, 1, 2, 3, 2, 1, 0, 2, 4, 3, 2, 0],
    tempoMs: 420,
  },
  {
    id: 'gamelan',
    name: 'Saron & Bonang Gamelan',
    origin: 'Jawa Tengah & Yogyakarta',
    badge: 'Perunggu • Laras Slendro',
    description:
      'Ansambel metalofon perunggu dengan karakter getar halus (ombak) antara bilah pengumbang dan pengisep, dipukul dengan tabuh kayu berbalut lembut dan ditutup gema gong.',
    narration:
      'Gamelan Jawa adalah ansambel musik tradisional berbahan perunggu. Menggunakan laras slendro dan pelog yang menciptakan resonansi logam hangat serta suasana sakral.',
    synthType: 'gamelan',
    notes: [
      { label: 'Ji (1)', freq: 261.63 },
      { label: 'Ro (2)', freq: 293.66 },
      { label: 'Lu (3)', freq: 349.23 },
      { label: 'Ma (5)', freq: 392.0 },
      { label: 'Nem (6)', freq: 440.0 },
    ],
    melody: [0, 2, 3, 4, 3, 2, 1, 0, 2, 3, 1, 0],
    tempoMs: 480,
  },
  {
    id: 'rindik',
    name: 'Rindik Bali',
    origin: 'Bali • Musik Tradisi Dewata',
    badge: 'Bambu • Bilah Xylophone',
    description:
      'Instrumen bilah bambu berongga khas Bali yang dipukul bergantian dengan pemukul karet lembut, menghasilkan warna bunyi kayu berongga yang lincah dan jernih.',
    narration:
      'Rindik merupakan alat musik tradisional Bali yang tersusun dari bilah-bilah bambu berongga. Alunan melodinya terdengar lincah, jernih, dan penuh kehangatan.',
    synthType: 'rindik',
    notes: [
      { label: 'Ndong', freq: 329.63 },
      { label: 'Ndeng', freq: 369.99 },
      { label: 'Ndung', freq: 440.0 },
      { label: 'Ndang', freq: 493.88 },
      { label: 'Nding', freq: 587.33 },
    ],
    melody: [0, 2, 4, 3, 2, 4, 1, 2, 3, 4, 2, 0],
    tempoMs: 260,
  },
  {
    id: 'sasando',
    name: 'Sasando',
    origin: 'Pulau Rote, Nusa Tenggara Timur',
    badge: 'Dawai • Karplus-Strong Lontar',
    description:
      'Alat musik petik berdawai logam dengan wadah resonansi berbentuk kipas dari daun lontar. Pemodelan fisik dawai (Karplus-Strong) menghadirkan denting harpa yang natural.',
    narration:
      'Sasando berasal dari Pulau Rote, Nusa Tenggara Timur. Daun lontar yang dilipat melingkar berfungsi sebagai resonator alami yang membuat petikan dawainya terdengar merdu dan bening.',
    synthType: 'sasando',
    notes: [
      { label: 'Do', freq: 261.63 },
      { label: 'Re', freq: 293.66 },
      { label: 'Mi', freq: 329.63 },
      { label: 'Sol', freq: 392.0 },
      { label: 'La', freq: 440.0 },
    ],
    melody: [0, 2, 3, 4, 3, 2, 1, 2, 3, 4, 2, 0],
    tempoMs: 340,
  },
  {
    id: 'sape',
    name: "Sape' Dayak",
    origin: 'Kalimantan Timur & Kalimantan Barat',
    badge: 'Kecapi Kayu • Drone Borneo',
    description:
      "Kecapi kayu berukir khas suku Dayak dengan petikan hangat dawai melodi yang selalu ditemani senar bas terbuka (drone) bernuansa meditatif khas sungai Borneo.",
    narration:
      "Sape adalah kecapi tradisional masyarakat Dayak di Kalimantan. Petikan melodi hangat yang diiringi senar drone melambangkan ketenangan hutan dan sungai Borneo.",
    synthType: 'sape',
    notes: [
      { label: 'N1', freq: 220.0 },
      { label: 'N2', freq: 261.63 },
      { label: 'N3', freq: 293.66 },
      { label: 'N4', freq: 329.63 },
      { label: 'N5', freq: 392.0 },
    ],
    melody: [0, 1, 2, 3, 4, 3, 2, 1, 0, 2, 3, 1],
    tempoMs: 410,
  },
  {
    id: 'tifa',
    name: 'Tifa & Ritme Timur',
    origin: 'Papua & Maluku',
    badge: 'Perkusi Kulit • Tabung Kayu',
    description:
      'Kendang tabung kayu berukir bermembran kulit. Membedakan pukulan telapak tengah yang dalam (Dung) dan tepukan bibir membran yang nyaring (Tak/Pak).',
    narration:
      'Tifa adalah alat musik tabuh kebanggaan masyarakat Papua dan Maluku. Kombinasi pukulan telapak yang dalam dan tepukan tepi membran mengiringi tari penyambutan dan upacara adat.',
    synthType: 'tifa',
    notes: [
      { label: 'Dung', freq: 98.0 },
      { label: 'Tak', freq: 185.0 },
      { label: 'Pak', freq: 230.0 },
      { label: 'Tung', freq: 130.81 },
      { label: 'Gong', freq: 78.0 },
    ],
    melody: [0, 1, 0, 2, 3, 1, 0, 4, 2, 1, 3, 0],
    tempoMs: 280,
  },
];

class NusantaraAudioEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.dryGain = null;
    this.wetGain = null;
    this.reverbNode = null;
    this.noiseBuffer = null;
    this.stringCache = new Map();
    this.activeInstrument = INSTRUMENTS[0];
    this.isPlayingLoop = false;
    this.loopTimer = null;
    this.stepIndex = 0;
    this.onPadTrigger = null;
    this.onLoopStateChange = null;
    this.onSpeechStateChange = null;
    this.canvas = null;
    this.canvasCtx = null;
    this.rafId = null;
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.2;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.78;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.26;

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createHallImpulse(1.45, 2.8);

      this.noiseBuffer = this.createWhiteNoiseBuffer(1.5);

      this.dryGain.connect(compressor);
      this.wetGain.connect(this.reverbNode);
      this.reverbNode.connect(compressor);
      compressor.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  createWhiteNoiseBuffer(seconds) {
    const length = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  createHallImpulse(durationSec, decayPower) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * durationSec);
    const impulse = this.ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const channel = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const env = Math.pow(1 - i / length, decayPower);
        const raw = (Math.random() * 2 - 1) * env;
        // One-pole lowpass so hall tail sounds warm like wood, not metallic hiss
        lp = lp * 0.72 + raw * 0.28;
        channel[i] = lp;
      }
    }
    return impulse;
  }

  /**
   * Karplus-Strong physical string synthesis (pluck burst -> damped delay loop)
   */
  getKarplusStrongBuffer(freq, durationSec, damping, brightness) {
    const key = `${freq.toFixed(2)}_${durationSec}_${damping}_${brightness}`;
    if (this.stringCache.has(key)) {
      return this.stringCache.get(key);
    }

    const sampleRate = this.ctx.sampleRate;
    const totalSamples = Math.floor(sampleRate * durationSec);
    const period = Math.max(2, Math.round(sampleRate / freq));
    const buffer = this.ctx.createBuffer(1, totalSamples, sampleRate);
    const out = buffer.getChannelData(0);

    // Excitation: warm shaped noise burst (pick pluck)
    const ring = new Float32Array(period);
    let smooth = 0;
    for (let i = 0; i < period; i++) {
      const white = Math.random() * 2 - 1;
      smooth = smooth * (1 - brightness) + white * brightness;
      ring[i] = smooth;
    }

    let ptr = 0;
    for (let i = 0; i < totalSamples; i++) {
      const nextPtr = (ptr + 1) % period;
      const sample = ring[ptr];
      out[i] = sample;
      // Averaging lowpass filter + string energy decay
      ring[ptr] = 0.5 * (sample + ring[nextPtr]) * damping;
      ptr = nextPtr;
    }

    this.stringCache.set(key, buffer);
    return buffer;
  }

  routeToMaster(node, wetRatio = 0.26) {
    node.connect(this.dryGain);
    if (wetRatio > 0) {
      const send = this.ctx.createGain();
      send.gain.value = wetRatio;
      node.connect(send);
      send.connect(this.wetGain);
    }
  }

  playNoiseTransient(startTime, duration, filterType, centerFreq, q, gainAmt, wetRatio = 0.15) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(centerFreq, startTime);
    filter.Q.setValueAtTime(q, startTime);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainAmt, startTime + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    src.connect(filter);
    filter.connect(env);
    this.routeToMaster(env, wetRatio);

    src.start(startTime);
    src.stop(startTime + duration + 0.02);
  }

  setInstrument(id) {
    const found = INSTRUMENTS.find((item) => item.id === id);
    if (!found) return;
    const wasPlaying = this.isPlayingLoop;
    this.stopLoop();
    this.activeInstrument = found;
    if (wasPlaying) {
      this.startLoop();
    }
  }

  playNote(noteIndex, isAutoStep = false) {
    this.initContext();
    const inst = this.activeInstrument;
    const note = inst.notes[noteIndex];
    if (!note) return;

    const now = this.ctx.currentTime;

    switch (inst.synthType) {
      case 'angklung':
        this.synthAngklung(note.freq, now);
        break;
      case 'gamelan':
        this.synthGamelan(note.freq, now, isAutoStep && this.stepIndex % 8 === 7);
        break;
      case 'rindik':
        this.synthRindik(note.freq, now);
        break;
      case 'sasando':
        this.synthSasando(note.freq, now);
        break;
      case 'sape':
        this.synthSape(note.freq, now, isAutoStep && this.stepIndex % 2 === 0);
        break;
      case 'tifa':
        this.synthTifa(noteIndex, note.freq, now);
        break;
      default:
        this.synthRindik(note.freq, now);
    }

    if (typeof this.onPadTrigger === 'function') {
      this.onPadTrigger(noteIndex);
    }
  }

  /**
   * 1. Angklung: Tabung bambu oktaf + getar kuruluk beruntun (6 ketukan mikro alami)
   */
  synthAngklung(freq, now) {
    const strikes = 6;
    for (let i = 0; i < strikes; i++) {
      const jitter = (Math.random() - 0.5) * 0.012;
      const t = now + i * 0.056 + Math.max(0, jitter);
      const amp = i === 0 ? 0.34 : 0.24 * (1 - i * 0.09);

      // Ketukan kayu/bambu berongga
      this.playNoiseTransient(t, 0.025, 'bandpass', freq * 2.1, 4.5, amp * 0.45, 0.2);

      // Tabung utama (fundamental) & tabung atas (oktaf)
      [1, 2].forEach((mult, idx) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * mult * (1 + (Math.random() - 0.5) * 0.004), t);

        const bodyFilter = this.ctx.createBiquadFilter();
        bodyFilter.type = 'bandpass';
        bodyFilter.frequency.setValueAtTime(freq * mult, t);
        bodyFilter.Q.setValueAtTime(1.6, t);

        const gain = this.ctx.createGain();
        const peak = idx === 0 ? amp : amp * 0.48;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(peak, t + 0.009);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

        osc.connect(bodyFilter);
        bodyFilter.connect(gain);
        this.routeToMaster(gain, 0.32);

        osc.start(t);
        osc.stop(t + 0.16);
      });
    }
  }

  /**
   * 2. Gamelan (Saron & Bonang): Parsial logam inharmonik + ombak (pasangan detune) + gong
   */
  synthGamelan(freq, now, withGong = false) {
    // Pukulan tabuh kayu empuk
    this.playNoiseTransient(now, 0.028, 'lowpass', 720, 0.9, 0.32, 0.18);

    const partials = [
      { ratio: 1.0, amp: 0.42, decay: 1.35 },
      { ratio: 2.0, amp: 0.2, decay: 0.9 },
      { ratio: 2.756, amp: 0.14, decay: 0.52 },
      { ratio: 4.07, amp: 0.06, decay: 0.25 },
    ];

    partials.forEach((p) => {
      // Ombak gamelan: pasangan pengumbang & pengisep sedikit berbeda frekuensi
      [-1.8, 1.8].forEach((detuneHz) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * p.ratio + detuneHz, now);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(p.amp * 0.5, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

        osc.connect(gain);
        this.routeToMaster(gain, 0.38);

        osc.start(now);
        osc.stop(now + p.decay + 0.05);
      });
    });

    if (withGong) {
      // Gong Ageng penutup gongan
      [65.41, 98.0, 131.5].forEach((gFreq, idx) => {
        const gong = this.ctx.createOscillator();
        gong.type = 'sine';
        gong.frequency.setValueAtTime(gFreq, now);
        const gGain = this.ctx.createGain();
        const peak = idx === 0 ? 0.48 : 0.18;
        gGain.gain.setValueAtTime(0.0001, now);
        gGain.gain.linearRampToValueAtTime(peak, now + 0.04);
        gGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
        gong.connect(gGain);
        this.routeToMaster(gGain, 0.45);
        gong.start(now);
        gong.stop(now + 2.5);
      });
    }
  }

  /**
   * 3. Rindik Bali: Bilah bambu marimba dengan resonansi hangat & decay pendek
   */
  synthRindik(freq, now) {
    // Serangan pemukul karet pada bambu
    this.playNoiseTransient(now, 0.018, 'bandpass', freq * 1.4, 2.4, 0.28, 0.2);

    const fund = this.ctx.createOscillator();
    fund.type = 'sine';
    fund.frequency.setValueAtTime(freq, now);

    const woodHarm = this.ctx.createOscillator();
    woodHarm.type = 'sine';
    woodHarm.frequency.setValueAtTime(freq * 2.85, now);

    const warmLP = this.ctx.createBiquadFilter();
    warmLP.type = 'lowpass';
    warmLP.frequency.setValueAtTime(1750, now);

    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(0.5, now + 0.005);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(0.16, now + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    fund.connect(g1);
    woodHarm.connect(g2);
    g1.connect(warmLP);
    g2.connect(warmLP);
    this.routeToMaster(warmLP, 0.28);

    fund.start(now);
    woodHarm.start(now);
    fund.stop(now + 0.38);
    woodHarm.stop(now + 0.1);
  }

  /**
   * 4. Sasando: Karplus-Strong plucked wire string + resonator daun lontar
   */
  synthSasando(freq, now) {
    const buffer = this.getKarplusStrongBuffer(freq, 1.85, 0.9965, 0.68);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    // Resonator mangkuk daun lontar (formant hangat)
    const lontarFormant = this.ctx.createBiquadFilter();
    lontarFormant.type = 'peaking';
    lontarFormant.frequency.setValueAtTime(360, now);
    lontarFormant.Q.setValueAtTime(1.4, now);
    lontarFormant.gain.setValueAtTime(5.5, now);

    const softenHigh = this.ctx.createBiquadFilter();
    softenHigh.type = 'lowpass';
    softenHigh.frequency.setValueAtTime(3800, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.75, now);

    src.connect(lontarFormant);
    lontarFormant.connect(softenHigh);
    softenHigh.connect(gain);
    this.routeToMaster(gain, 0.36);

    src.start(now);
  }

  /**
   * 5. Sape' Dayak: Karplus-Strong kecapi kayu lembut + senar drone bas Borneo
   */
  synthSape(freq, now, playDrone = true) {
    const buffer = this.getKarplusStrongBuffer(freq, 1.5, 0.9945, 0.42);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const woodBody = this.ctx.createBiquadFilter();
    woodBody.type = 'peaking';
    woodBody.frequency.setValueAtTime(240, now);
    woodBody.Q.setValueAtTime(1.2, now);
    woodBody.gain.setValueAtTime(6.0, now);

    const warmLP = this.ctx.createBiquadFilter();
    warmLP.type = 'lowpass';
    warmLP.frequency.setValueAtTime(2300, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.85, now);

    src.connect(woodBody);
    woodBody.connect(warmLP);
    warmLP.connect(gain);
    this.routeToMaster(gain, 0.34);
    src.start(now);

    if (playDrone) {
      const droneBuf = this.getKarplusStrongBuffer(110.0, 1.6, 0.995, 0.25);
      const droneSrc = this.ctx.createBufferSource();
      droneSrc.buffer = droneBuf;

      const droneLP = this.ctx.createBiquadFilter();
      droneLP.type = 'lowpass';
      droneLP.frequency.setValueAtTime(850, now);

      const droneGain = this.ctx.createGain();
      droneGain.gain.setValueAtTime(0.36, now);

      droneSrc.connect(droneLP);
      droneLP.connect(droneGain);
      this.routeToMaster(droneGain, 0.3);
      droneSrc.start(now);
    }
  }

  /**
   * 6. Tifa Papua: Perkusi kulit hewan + badan tabung kayu (Dung bas vs Tak/Pak tepi)
   */
  synthTifa(noteIndex, freq, now) {
    const isSlap = noteIndex === 1 || noteIndex === 2;

    if (isSlap) {
      // Tepukan telapak di pinggir kulit (Tak / Pak)
      this.playNoiseTransient(now, 0.048, 'bandpass', 1150, 1.3, 0.55, 0.22);

      const skin = this.ctx.createOscillator();
      skin.type = 'triangle';
      skin.frequency.setValueAtTime(freq * 1.25, now);
      skin.frequency.exponentialRampToValueAtTime(freq, now + 0.032);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.45, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

      skin.connect(g);
      this.routeToMaster(g, 0.24);
      skin.start(now);
      skin.stop(now + 0.16);
    } else {
      // Pukulan tengah membran (Dung / Tung / Gong Tifa)
      this.playNoiseTransient(now, 0.025, 'lowpass', 320, 0.8, 0.45, 0.18);

      const mem = this.ctx.createOscillator();
      mem.type = 'sine';
      mem.frequency.setValueAtTime(freq * 1.32, now);
      mem.frequency.exponentialRampToValueAtTime(freq, now + 0.048);

      // Resonansi ruang tabung kayu tifa
      const tubeBody = this.ctx.createBiquadFilter();
      tubeBody.type = 'peaking';
      tubeBody.frequency.setValueAtTime(175, now);
      tubeBody.Q.setValueAtTime(1.8, now);
      tubeBody.gain.setValueAtTime(5.0, now);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.78, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      mem.connect(tubeBody);
      tubeBody.connect(g);
      this.routeToMaster(g, 0.28);

      mem.start(now);
      mem.stop(now + 0.42);
    }
  }

  startLoop() {
    this.initContext();
    if (this.isPlayingLoop) return;
    this.isPlayingLoop = true;
    this.stepIndex = 0;

    const tick = () => {
      if (!this.isPlayingLoop) return;
      const melody = this.activeInstrument.melody;
      const noteIdx = melody[this.stepIndex % melody.length];
      this.playNote(noteIdx, true);
      this.stepIndex += 1;
      this.loopTimer = window.setTimeout(tick, this.activeInstrument.tempoMs);
    };

    tick();
    if (typeof this.onLoopStateChange === 'function') {
      this.onLoopStateChange(true);
    }
  }

  stopLoop() {
    this.isPlayingLoop = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (typeof this.onLoopStateChange === 'function') {
      this.onLoopStateChange(false);
    }
  }

  toggleLoop() {
    if (this.isPlayingLoop) {
      this.stopLoop();
    } else {
      this.startLoop();
    }
  }

  speak(text) {
    if (!('speechSynthesis' in window)) {
      alert('Browser Anda belum mendukung fitur narasi suara (Web Speech API).');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.96;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().includes('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.onstart = () => {
      if (typeof this.onSpeechStateChange === 'function') this.onSpeechStateChange(true);
    };
    utterance.onend = () => {
      if (typeof this.onSpeechStateChange === 'function') this.onSpeechStateChange(false);
    };
    utterance.onerror = () => {
      if (typeof this.onSpeechStateChange === 'function') this.onSpeechStateChange(false);
    };

    window.speechSynthesis.speak(utterance);
  }

  stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (typeof this.onSpeechStateChange === 'function') {
      this.onSpeechStateChange(false);
    }
  }

  attachVisualizer(canvasElement) {
    this.canvas = canvasElement;
    this.canvasCtx = canvasElement.getContext('2d');
    this.drawVisualizer();
  }

  drawVisualizer() {
    if (!this.canvas || !this.canvasCtx) return;
    const ctx = this.canvasCtx;
    const width = this.canvas.width;
    const height = this.canvas.height;

    ctx.clearRect(0, 0, width, height);

    const barCount = 42;
    const gap = 4;
    const barWidth = (width - gap * (barCount - 1)) / barCount;

    if (this.analyser) {
      const dataArray = new Uint8Array(this.analyser.frequencyBinCount);
      this.analyser.getByteFrequencyData(dataArray);

      for (let i = 0; i < barCount; i++) {
        const val = dataArray[i] || 0;
        const barHeight = Math.max(6, (val / 255) * (height - 18));
        const x = i * (barWidth + gap);
        const y = height - barHeight - 6;

        const gradient = ctx.createLinearGradient(0, y, 0, height);
        gradient.addColorStop(0, '#c89b3c');
        gradient.addColorStop(1, '#b84a27');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x, y, barWidth, barHeight, 4);
        } else {
          ctx.rect(x, y, barWidth, barHeight);
        }
        ctx.fill();
      }
    } else {
      for (let i = 0; i < barCount; i++) {
        const idleH = 8 + Math.sin(Date.now() * 0.002 + i * 0.4) * 4;
        const x = i * (barWidth + gap);
        const y = height - idleH - 6;
        ctx.fillStyle = 'rgba(200, 155, 60, 0.25)';
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(x, y, barWidth, idleH, 4);
        } else {
          ctx.rect(x, y, barWidth, idleH);
        }
        ctx.fill();
      }
    }

    this.rafId = requestAnimationFrame(() => this.drawVisualizer());
  }
}

window.INSTRUMENTS = INSTRUMENTS;
window.audioEngine = new NusantaraAudioEngine();
