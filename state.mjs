// Shared state between the control panel and the overlay.
// Both pages run in OBS (one as a Custom Browser Dock, one as a Browser Source), so they
// share the same storage and can talk over BroadcastChannel.
// Copyright (c) 2026 Neurixmedia LLC. MIT License.

export const SPORTS = {
  basketball: { name: "Basketball", periods: ["1ST", "2ND", "3RD", "4TH", "OT"], clock: "12:00", direction: "down", points: [1, 2, 3] },
  football: { name: "Football", periods: ["1ST", "2ND", "3RD", "4TH", "OT"], clock: "15:00", direction: "down", points: [1, 2, 3, 6] },
  soccer: { name: "Soccer", periods: ["1ST", "2ND", "ET1", "ET2", "PKS"], clock: "0:00", direction: "up", points: [1] },
  hockey: { name: "Hockey", periods: ["1ST", "2ND", "3RD", "OT", "SO"], clock: "20:00", direction: "down", points: [1] },
  baseball: { name: "Baseball", periods: ["TOP 1", "BOT 1", "TOP 2", "BOT 2", "TOP 3", "BOT 3", "TOP 4", "BOT 4", "TOP 5", "BOT 5", "TOP 6", "BOT 6", "TOP 7", "BOT 7", "TOP 8", "BOT 8", "TOP 9", "BOT 9", "EXTRA"], clock: "", direction: "none", points: [1] },
  volleyball: { name: "Volleyball", periods: ["SET 1", "SET 2", "SET 3", "SET 4", "SET 5"], clock: "", direction: "none", points: [1] },
  lacrosse: { name: "Lacrosse", periods: ["1ST", "2ND", "3RD", "4TH", "OT"], clock: "12:00", direction: "down", points: [1, 2] },
  rugby: { name: "Rugby", periods: ["1ST", "2ND", "ET"], clock: "0:00", direction: "up", points: [2, 3, 5, 7] },
  esports: { name: "Esports", periods: ["MAP 1", "MAP 2", "MAP 3", "MAP 4", "MAP 5"], clock: "", direction: "none", points: [1] },
  custom: { name: "Custom", periods: ["1ST", "2ND", "3RD", "4TH"], clock: "10:00", direction: "down", points: [1, 2, 3] },
};

export function defaultState(sport = "basketball") {
  const s = SPORTS[sport] || SPORTS.basketball;
  return {
    sport,
    visible: false,
    home: { name: "LIONS", score: 0, color: "#c8102e" },
    away: { name: "HAWKS", score: 0, color: "#0b6e4f" },
    periodIndex: 0,
    clock: { seconds: parseClock(s.clock), running: false, startedAt: 0, direction: s.direction },
  };
}

export function parseClock(value) {
  const m = /^(\d{1,3}):([0-5]\d)$/.exec(String(value || "").trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : 0;
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** Current clock value in seconds, taking a running clock into account. */
export function clockNow(clock, now = Date.now()) {
  if (!clock.running) return clock.seconds;
  const elapsed = (now - clock.startedAt) / 1000;
  return clock.direction === "up" ? clock.seconds + elapsed : Math.max(0, clock.seconds - elapsed);
}

export function periodLabel(state) {
  const periods = (SPORTS[state.sport] || SPORTS.custom).periods;
  return periods[Math.min(state.periodIndex, periods.length - 1)] || "";
}

export class Channel {
  constructor(id = "main") {
    this.key = `nx-scorebug:${id}`;
    this.bc = "BroadcastChannel" in window ? new BroadcastChannel(this.key) : null;
  }

  load() {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  save(state) {
    try { localStorage.setItem(this.key, JSON.stringify(state)); } catch { /* storage unavailable */ }
    this.bc?.postMessage(state);
  }

  subscribe(fn) {
    this.bc?.addEventListener("message", (e) => fn(e.data));
    window.addEventListener("storage", (e) => {
      if (e.key === this.key && e.newValue) fn(JSON.parse(e.newValue));
    });
  }
}

export function channelId() {
  const id = new URLSearchParams(location.search).get("id") || "main";
  return id.replace(/[^a-z0-9_-]/gi, "").slice(0, 32) || "main";
}
