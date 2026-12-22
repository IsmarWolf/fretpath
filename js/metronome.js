/* A small, accurate Web Audio metronome (look-ahead scheduling). */
(function (root) {
  var FP = (root.FP = root.FP || {});

  FP.Metronome = function () {
    var ctx = null;
    var timer = null;
    var nextTime = 0;
    var beat = 0;
    var self = this;
    this.bpm = 70;
    this.beatsPerBar = 4;
    this.running = false;
    this.onBeat = null;

    function click(time, accent) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.frequency.value = accent ? 1500 : 1000;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.exponentialRampToValueAtTime(accent ? 0.6 : 0.35, time + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
      osc.connect(gain).connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.06);
    }

    function schedule() {
      while (nextTime < ctx.currentTime + 0.1) {
        var b = beat;
        click(nextTime, b === 0);
        if (self.onBeat) {
          var delay = Math.max(0, (nextTime - ctx.currentTime) * 1000);
          setTimeout(function () { if (self.running && self.onBeat) self.onBeat(b); }, delay);
        }
        nextTime += 60 / self.bpm;
        beat = (beat + 1) % self.beatsPerBar;
      }
    }

    this.start = function () {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return false;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      beat = 0;
      nextTime = ctx.currentTime + 0.05;
      this.running = true;
      timer = setInterval(schedule, 25);
      schedule();
      return true;
    };

    this.stop = function () {
      this.running = false;
      clearInterval(timer);
      timer = null;
      // clicks already queued a moment ahead are cut by pausing the audio clock
      if (ctx && ctx.state === 'running' && ctx.suspend) ctx.suspend();
    };

    this.toggle = function () {
      if (this.running) { this.stop(); return false; }
      return this.start();
    };

    this.beep = function () {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      var t = ctx.currentTime;
      [0, 0.18, 0.36].forEach(function (o) { click(t + o, true); });
    };
  };

  /* Tap tempo: returns the average bpm of the last few taps. */
  FP.TapTempo = function () {
    var taps = [];
    this.tap = function (now) {
      now = now || Date.now();
      if (taps.length && now - taps[taps.length - 1] > 2000) taps = [];
      taps.push(now);
      if (taps.length > 6) taps.shift();
      if (taps.length < 2) return null;
      var span = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
      return Math.round(60000 / span);
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
