/* Randomix haptics: durations and rhythm, never motor amplitude.
 *
 * Browser: RandomixHaptics.createHaptics(options)
 * CommonJS: require('./haptics.js').createHaptics(options)
 * Dependencies default to the real browser environment; missing/insecure API
 * is never replaced with simulated hardware support.
 *
 * configure({enabled, level}) -> status string. Defaults: true / 'standard'.
 *   Unknown levels are ignored. Changing level or switching off cancels work.
 * tap(kind='tap'), start(mode, duration=1600), finish(mode), preview() -> bool:
 *   true only if the first positive navigator.vibrate call returned true.
 *   A true return means API acceptance, NOT confirmation of physical vibration.
 *   All four replace previous work. Unknown tap kinds/modes use tap/roulette.
 * start accepts roulette/coin/dice/magic; duration is floored and clamped to
 *   0..4000 ms; non-finite/unconvertible values use 1600 ms. Zero emits nothing.
 *   An immediate burst preserves the caller's genuine browser activation.
 *   Subsequent bursts slow down and use at most one pending injected timeout.
 * preview submits one sequence, always less than 2000 ms, with no timer loop.
 * cancel() -> bool: clears all work and requests vibrate(0), even when disabled
 *   or hidden. Its return indicates acceptance of that stop request only.
 * supported() -> bool: secure context AND callable navigator.vibrate. It is a
 *   capability check, independent of enabled state or previous API rejection.
 * status() -> 'disabled' | 'unavailable' | 'blocked' | 'supported', in that
 *   priority order. A failed/throwing call is blocked; a later accepted positive
 *   call recovers. Hidden visibility cancels, never resumes, and is not a status.
 * onStatus(string): initial status, transitions, and every failed/off request.
 * onPulse({phase, kind, mode, level, pattern, duration, accepted}): immediate
 *   visual-only notification for each positive burst while enabled and visible,
 *   including unsupported/blocked devices (accepted:false). pattern contains
 *   alternating ON/OFF milliseconds; duration is their sum. No cancel/zero pulse
 *   callback. Callback exceptions are isolated from the randomizer.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else if (typeof define === "function" && define.amd) {
    define([], factory);
  } else {
    root.RandomixHaptics = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var LEVELS = {
    gentle: { scale: 0.6, pace: 1.2 },
    standard: { scale: 1, pace: 1 },
    boost: { scale: 1.5, pace: 0.85 },
  };
  var TAPS = {
    select: [8],
    tap: [13],
    confirm: [13, 35, 24],
    error: [28, 24, 10, 24, 28],
  };
  var MODES = {
    roulette: { burst: [7], first: 64, last: 290, finale: [14, 24, 38] },
    coin: {
      burst: [7, 13, 11],
      first: 92,
      last: 330,
      finale: [10, 22, 10, 28, 44],
    },
    dice: {
      burst: [6, 10, 6, 10, 9],
      first: 86,
      last: 310,
      finale: [12, 15, 12, 15, 12, 28, 38],
    },
    magic: {
      burst: [8, 18, 15],
      first: 100,
      last: 360,
      finale: [20, 35, 46, 40, 65],
    },
  };
  var PREVIEW = [10, 55, 16, 70, 24, 110, 36];
  var owns = Object.prototype.hasOwnProperty;

  function createHaptics(options) {
    options = options || {};
    var environment = typeof globalThis !== "undefined" ? globalThis : {};
    var nav = owns.call(options, "navigator")
      ? options.navigator
      : environment.navigator;
    var doc = owns.call(options, "document")
      ? options.document
      : environment.document;
    var secure = owns.call(options, "isSecureContext")
      ? options.isSecureContext
      : environment.isSecureContext;
    var later = options.setTimeout || environment.setTimeout;
    var clear = options.clearTimeout || environment.clearTimeout;
    var enabled = true;
    var level = "standard";
    var blocked = false;
    var lastStatus;
    var timer = null;
    var generation = 0;

    function supported() {
      try {
        return secure === true && !!nav && typeof nav.vibrate === "function";
      } catch (_) {
        return false;
      }
    }

    function status() {
      if (!enabled) return "disabled";
      if (!supported()) return "unavailable";
      return blocked ? "blocked" : "supported";
    }

    function notifyStatus(force) {
      var next = status();
      if (force || next !== lastStatus) {
        lastStatus = next;
        if (typeof options.onStatus === "function") {
          try {
            options.onStatus(next);
          } catch (_) {
            /* Feedback is optional. */
          }
        }
      }
    }

    function hidden() {
      return !!doc && (doc.hidden === true || doc.visibilityState === "hidden");
    }

    function requestMotor(pattern, positive) {
      if (!supported()) {
        notifyStatus(true);
        return false;
      }
      var accepted = false;
      try {
        accepted =
          nav.vibrate.call(
            nav,
            Array.isArray(pattern) ? pattern.slice() : pattern,
          ) === true;
      } catch (_) {
        /* Permissions/iframe policy failures must remain harmless. */
      }
      if (!accepted) blocked = true;
      else if (positive) blocked = false;
      notifyStatus(!accepted);
      return accepted;
    }

    function cancel() {
      generation += 1;
      if (timer !== null) {
        clear(timer);
        timer = null;
      }
      return requestMotor(0, false);
    }

    function scaled(pattern, chosenLevel) {
      var scale = LEVELS[chosenLevel].scale;
      return pattern.map(function (value) {
        return Math.max(1, Math.round(value * scale));
      });
    }

    function total(pattern) {
      return pattern.reduce(function (sum, value) {
        return sum + value;
      }, 0);
    }

    function truncate(pattern, remaining) {
      var result = [];
      for (var i = 0; i < pattern.length && remaining > 0; i += 1) {
        var value = Math.min(pattern[i], remaining);
        result.push(value);
        remaining -= value;
      }
      // Do not end on an unnecessary OFF segment, or request only a pause.
      if (result.length % 2 === 0) result.pop();
      return result;
    }

    function emit(pattern, phase, kind, mode, chosenLevel) {
      if (!enabled || hidden() || pattern.length === 0) return false;
      var accepted = requestMotor(pattern, true);
      if (typeof options.onPulse === "function") {
        try {
          options.onPulse({
            phase: phase,
            kind: kind,
            mode: mode,
            level: chosenLevel,
            pattern: pattern.slice(),
            duration: total(pattern),
            accepted: accepted,
          });
        } catch (_) {
          /* Visual feedback must not break random selection. */
        }
      }
      return accepted;
    }

    function normalizeMode(mode) {
      return owns.call(MODES, mode) ? mode : "roulette";
    }

    function normalizeDuration(duration) {
      if (duration === undefined) return 1600;
      var number;
      try {
        number = Number(duration);
      } catch (_) {
        return 1600;
      }
      return Number.isFinite(number)
        ? Math.max(0, Math.min(4000, Math.floor(number)))
        : 1600;
    }

    function configure(settings) {
      settings = settings || {};
      var nextLevel = owns.call(LEVELS, settings.level)
        ? settings.level
        : level;
      var nextEnabled = owns.call(settings, "enabled")
        ? !!settings.enabled
        : enabled;
      var replace = nextLevel !== level || !nextEnabled;
      level = nextLevel;
      enabled = nextEnabled;
      if (replace) cancel();
      notifyStatus(!enabled);
      return status();
    }

    function tap(kind) {
      cancel();
      kind = owns.call(TAPS, kind) ? kind : "tap";
      return emit(scaled(TAPS[kind], level), "tap", kind, null, level);
    }

    function start(mode, duration) {
      cancel();
      duration = normalizeDuration(duration);
      if (!enabled || hidden() || duration === 0) return false;
      mode = normalizeMode(mode);
      var chosenLevel = level;
      var profile = MODES[mode];
      var burst = scaled(profile.burst, chosenLevel);
      var plan = [];
      var time = 0;
      while (time < duration) {
        var pattern = truncate(burst, duration - time);
        if (pattern.length) plan.push({ time: time, pattern: pattern });
        var progress = time / duration;
        var cadence = Math.ceil(
          (profile.first +
            (profile.last - profile.first) * Math.pow(progress, 1.6)) *
            LEVELS[chosenLevel].pace,
        );
        time += Math.max(cadence, total(burst) + 12);
      }
      var job = generation;

      function play(index) {
        if (job !== generation || !enabled || hidden()) return false;
        timer = null;
        var accepted = emit(
          plan[index].pattern,
          "start",
          "start",
          mode,
          chosenLevel,
        );
        // A callback can cancel/configure/re-enter; do not resurrect its job.
        if (
          job === generation &&
          enabled &&
          !hidden() &&
          index + 1 < plan.length
        ) {
          timer = later(
            function () {
              play(index + 1);
            },
            plan[index + 1].time - plan[index].time,
          );
        }
        return accepted;
      }
      return play(0);
    }

    function finish(mode) {
      cancel();
      mode = normalizeMode(mode);
      return emit(
        scaled(MODES[mode].finale, level),
        "finish",
        "finish",
        mode,
        level,
      );
    }

    function preview() {
      cancel();
      return emit(scaled(PREVIEW, level), "preview", "preview", null, level);
    }

    if (doc && typeof doc.addEventListener === "function") {
      doc.addEventListener("visibilitychange", function () {
        if (hidden()) cancel();
      });
    }
    notifyStatus(true);
    return {
      configure: configure,
      tap: tap,
      start: start,
      finish: finish,
      preview: preview,
      cancel: cancel,
      supported: supported,
      status: status,
    };
  }

  return { createHaptics: createHaptics };
});
