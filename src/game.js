import * as THREE from 'three';

/**
 * Futsal Pro - 5v5 Futbol O'yini
 * Barcha o'yin mantiqi (Fizika, AI, BroadcastChannel Online rejim)
 */

// --- 1. JAMOALAR VA KLUBLAR MA'LUMOTLAR BAZASI ---
const NATIONAL_TEAMS = [
  { name: "Argentina", color: "#74acdf", short: "ARG" },
  { name: "Brazil", color: "#fed100", short: "BRA" },
  { name: "Spain", color: "#c60b1e", short: "ESP" },
  { name: "England", color: "#f0f0f0", short: "ENG" },
  { name: "France", color: "#002395", short: "FRA" },
  { name: "Germany", color: "#e3e3e3", short: "GER" },
  { name: "Italy", color: "#0064aa", short: "ITA" },
  { name: "Portugal", color: "#df222a", short: "POR" },
  { name: "Netherlands", color: "#ff9b00", short: "NED" },
  { name: "Belgium", color: "#e30613", short: "BEL" },
  { name: "Croatia", color: "#df1c24", short: "CRO" },
  { name: "Serbia", color: "#0c407a", short: "SRB" },
  { name: "Turkey", color: "#e30a17", short: "TUR" },
  { name: "Morocco", color: "#c1272d", short: "MAR" },
  { name: "Egypt", color: "#c00000", short: "EGY" },
  { name: "Nigeria", color: "#008751", short: "NGA" },
  { name: "Senegal", color: "#00853f", short: "SEN" },
  { name: "Algeria", color: "#006633", short: "ALG" },
  { name: "Japan", color: "#00008f", short: "JPN" },
  { name: "South Korea", color: "#cd2e3a", short: "KOR" },
  { name: "China", color: "#ee1c25", short: "CHN" },
  { name: "Iran", color: "#239e46", short: "IRN" },
  { name: "Iraq", color: "#007a3d", short: "IRQ" },
  { name: "Saudi Arabia", color: "#006c35", short: "KSA" },
  { name: "Qatar", color: "#8a1538", short: "QAT" },
  { name: "UAE", color: "#ff1122", short: "UAE" },
  { name: "Jordan", color: "#ff2211", short: "JOR" },
  { name: "Uzbekistan", color: "#0099b5", short: "UZB" },
  { name: "Kazakhstan", color: "#00afca", short: "KAZ" },
  { name: "Kyrgyzstan", color: "#e41c1c", short: "KGZ" },
  { name: "Tajikistan", color: "#d2161b", short: "TJK" },
  { name: "Turkmenistan", color: "#008f4c", short: "TKM" },
  { name: "Australia", color: "#0a2240", short: "AUS" },
  { name: "Mexico", color: "#006341", short: "MEX" },
  { name: "USA", color: "#0a3161", short: "USA" },
  { name: "Canada", color: "#ff0000", short: "CAN" },
  { name: "Uruguay", color: "#51c1ec", short: "URU" },
  { name: "Colombia", color: "#fcd116", short: "COL" },
  { name: "Chile", color: "#0039a6", short: "CHI" },
  { name: "Peru", color: "#d91c1c", short: "PER" },
  { name: "Ecuador", color: "#fcd116", short: "ECU" },
  { name: "Paraguay", color: "#d11919", short: "PAR" },
  { name: "Bolivia", color: "#007934", short: "BOL" },
  { name: "Venezuela", color: "#7b142c", short: "VEN" }
];

const CLUBS = [
  { name: "Real Madrid", color: "#e5e7eb", short: "RMA" },
  { name: "FC Barcelona", color: "#a50044", short: "BAR" },
  { name: "Atlético Madrid", color: "#cb3524", short: "ATM" },
  { name: "Manchester United", color: "#da291c", short: "MUN" },
  { name: "Manchester City", color: "#6cabdd", short: "MCI" },
  { name: "Liverpool", color: "#c8102e", short: "LIV" },
  { name: "Arsenal", color: "#ef0107", short: "ARS" },
  { name: "Chelsea", color: "#034694", short: "CHE" },
  { name: "Tottenham", color: "#132257", short: "TOT" },
  { name: "Newcastle", color: "#1a1a1a", short: "NEW" },
  { name: "Bayern Munich", color: "#dc052d", short: "FCB" },
  { name: "Borussia Dortmund", color: "#fde100", short: "BVB" },
  { name: "Bayer Leverkusen", color: "#e32219", short: "B04" },
  { name: "Juventus", color: "#ffffff", short: "JUV" },
  { name: "AC Milan", color: "#e30613", short: "ACM" },
  { name: "Inter Milan", color: "#001e62", short: "INT" },
  { name: "Napoli", color: "#12a0d7", short: "NAP" },
  { name: "Roma", color: "#8e1f2f", short: "ROM" },
  { name: "Lazio", color: "#87d3f8", short: "LAZ" },
  { name: "Paris SG", color: "#004170", short: "PSG" },
  { name: "Marseille", color: "#2bb6e6", short: "OM" },
  { name: "Monaco", color: "#e31b23", short: "ASM" },
  { name: "Ajax", color: "#d21226", short: "AJX" },
  { name: "PSV Eindhoven", color: "#e11c24", short: "PSV" },
  { name: "Feyenoord", color: "#e21c25", short: "FEY" },
  { name: "Benfica", color: "#e30613", short: "SLB" },
  { name: "Porto", color: "#005ca9", short: "FCP" },
  { name: "Sporting CP", color: "#008751", short: "SCP" },
  { name: "Galatasaray", color: "#a90432", short: "GAL" },
  { name: "Fenerbahçe", color: "#002f6c", short: "FEN" },
  { name: "Beşiktaş", color: "#111111", short: "BJK" },
  { name: "Al Hilal", color: "#005da4", short: "HIL" },
  { name: "Al Nassr", color: "#ffd200", short: "NAS" },
  { name: "Al Ittihad", color: "#ffcc00", short: "ITT" },
  { name: "Boca Juniors", color: "#004b87", short: "BOC" },
  { name: "River Plate", color: "#ffffff", short: "RIV" },
  { name: "Flamengo", color: "#c8102e", short: "FLA" },
  { name: "Palmeiras", color: "#006437", short: "PAL" },
  { name: "Santos", color: "#ffffff", short: "SAN" },
  { name: "Club América", color: "#f3f1bc", short: "AME" },
  { name: "LA Galaxy", color: "#00245d", short: "LAG" },
  { name: "Celtic", color: "#008850", short: "CEL" },
  { name: "Rangers", color: "#0053a0", short: "RAN" },
  { name: "Dinamo Zagreb", color: "#005da3", short: "DIN" },
  { name: "Red Star", color: "#e11b22", short: "RED" },
  { name: "Dynamo Kyiv", color: "#005bbb", short: "DKI" },
  { name: "Al Ahly", color: "#e30613", short: "AHL" },
  { name: "Wydad AC", color: "#e30613", short: "WYD" },
  { name: "Pakhtakor", color: "#ffd200", short: "PAK" },
  { name: "Nasaf", color: "#005cb9", short: "NAS" },
  { name: "Navbahor", color: "#00a650", short: "NAV" },
  { name: "Neftchi", color: "#005ea6", short: "NEF" },
  { name: "Bunyodkor", color: "#0055a5", short: "BUN" },
  { name: "AGMK", color: "#f58220", short: "AGM" },
  { name: "Andijon", color: "#0c4da2", short: "AND" }
];

// Combine all for counts
const TEAM_LIST_MAP = {
  national: NATIONAL_TEAMS,
  club: CLUBS
};

// --- 2. O'YIN SOZLAMALARI VA O'ZGARUVCHILARI ---
const PITCH_WIDTH = 900;
const PITCH_HEIGHT = 560;
const PLAYER_RADIUS = 15;
const BALL_RADIUS = 8;
const PLAYER_SPEED = 2.6;
const FRICTION = 0.975;
const BOUNCE_FACTOR = -0.7;

// Sount effect generator utilizing Web Audio API
let audioCtx = null;
function playSound(type) {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (type === 'kick') {
      // Deep thumping body (osc1)
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(180, audioCtx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(32, audioCtx.currentTime + 0.18);
      
      gain1.gain.setValueAtTime(0.65, audioCtx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);

      // Impact click / slap transient (osc2)
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1100, audioCtx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.04);
      
      gain2.gain.setValueAtTime(0.35, audioCtx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);

      osc1.start();
      osc2.start();
      osc1.stop(audioCtx.currentTime + 0.19);
      osc2.stop(audioCtx.currentTime + 0.05);

    } else if (type === 'bounce') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(180, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(70, audioCtx.currentTime + 0.09);
      
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.09);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);

    } else if (type === 'whistle') {
      // Play sharp referee dual-tone whistle bursts (Tuut-Tuuuut!)
      const playWhistleBurst = (startOffset, duration, baseFreq) => {
        const tStart = audioCtx.currentTime + startOffset;
        const tEnd = tStart + duration;

        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(audioCtx.destination);

        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(baseFreq, tStart);
        // Pea whistle trill emulation
        osc1.frequency.linearRampToValueAtTime(baseFreq + 45, tStart + duration * 0.4);
        osc1.frequency.linearRampToValueAtTime(baseFreq - 15, tStart + duration * 0.75);
        osc1.frequency.linearRampToValueAtTime(baseFreq, tEnd);

        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(baseFreq + 32, tStart);
        osc2.frequency.linearRampToValueAtTime(baseFreq + 77, tStart + duration * 0.4);
        osc2.frequency.linearRampToValueAtTime(baseFreq + 17, tStart + duration * 0.75);
        osc2.frequency.linearRampToValueAtTime(baseFreq + 32, tEnd);

        // Fast envelope shape with slight breath flutter
        gain.gain.setValueAtTime(0, tStart);
        gain.gain.linearRampToValueAtTime(0.18, tStart + 0.02);
        gain.gain.linearRampToValueAtTime(0.14, tStart + duration * 0.5);
        gain.gain.linearRampToValueAtTime(0.18, tEnd - 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, tEnd);

        osc1.start(tStart);
        osc2.start(tStart);
        osc1.stop(tEnd);
        osc2.stop(tEnd);
      };

      playWhistleBurst(0, 0.13, 1050);
      playWhistleBurst(0.17, 0.35, 1070);

    } else if (type === 'goal') {
      // 1. Crowd roar / cheer! Procedural white noise generated in buffer
      const bufferSize = audioCtx.sampleRate * 2.8; // 2.8 seconds
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseSource = audioCtx.createBufferSource();
      noiseSource.buffer = buffer;

      const bandpass = audioCtx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(450, audioCtx.currentTime);
      bandpass.frequency.exponentialRampToValueAtTime(650, audioCtx.currentTime + 1.2);
      bandpass.Q.setValueAtTime(1.2, audioCtx.currentTime);

      const noiseGain = audioCtx.createGain();
      noiseSource.connect(bandpass);
      bandpass.connect(noiseGain);
      noiseGain.connect(audioCtx.destination);

      // Volume envelope: roar rises immediately, dwells, then trails off
      noiseGain.gain.setValueAtTime(0.01, audioCtx.currentTime);
      noiseGain.gain.linearRampToValueAtTime(0.38, audioCtx.currentTime + 0.25);
      noiseGain.gain.linearRampToValueAtTime(0.30, audioCtx.currentTime + 1.0);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.8);

      noiseSource.start();
      noiseSource.stop(audioCtx.currentTime + 2.8);

      // 2. Synthesizer fanfare arpeggio (C5 -> E5 -> G5 -> C6)
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const noteStart = audioCtx.currentTime + idx * 0.12;
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        
        osc.connect(g);
        g.connect(audioCtx.destination);
        
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, noteStart);
        // Pitch bend upwards slightly
        osc.frequency.linearRampToValueAtTime(freq + 15, noteStart + 0.28);
        
        g.gain.setValueAtTime(0, noteStart);
        g.gain.linearRampToValueAtTime(0.14, noteStart + 0.02);
        g.gain.linearRampToValueAtTime(0.10, noteStart + 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.35);
        
        osc.start(noteStart);
        osc.stop(noteStart + 0.38);
      });

    } else if (type === 'beep') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(650, audioCtx.currentTime);
      
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.11);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.12);

    } else if (type === 'tackle') {
      // Physical sweep / grass rustle (triangle sweeping fast downwards with a short lifespan)
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(25, audioCtx.currentTime + 0.16);
      
      gain.gain.setValueAtTime(0.32, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.16);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.18);
    }
  } catch (err) {
    console.error("Audio trigger error:", err);
  }
}

// Global Match State
let gameMode = "bot"; // "bot" or "online"
let onlineRole = null; // "host" or "client"
let roomCode = "";
let broadcastChannel = null;

let selectedTeamType = "national"; // "national" or "club"
let mySelectedTeam = null;
let defenderSelectedTeam = null; // opponent team

// Match stats
let scoreHome = 0;
let scoreAway = 0;
let timeRemaining = 120; // 2 minutes (120 seconds)
let gameLoopId = null;
let matchTimerInterval = null;
let currentPhase = "loading"; // "loading", "countdown", "playing", "goal", "gameover"
let goalScoredBy = null; // "home" or "away"
let startDelayRemaining = 3;

// Inputs
const keysPressed = {};
let touchDirection = { x: 0, y: 0 };
let shootTriggered = false;
let switchTriggered = false;

// Entities
let players = [];
let ball = { x: 450, y: 280, vx: 0, vy: 0, possessor: null };
let homeActiveId = 1; // Outfield player index currently controlled by Home
let awayActiveId = 6; // Outfield player index currently controlled by Away (for online or AI chasing metrics)
let tackleCooldown = 0;
let kickCooldown = 0;
let gkHoldTimer = 0; // tracking goalkeeper hold durations before auto-kickout

// Canvas & 3D WebGL details
let canvas = document.getElementById("futsalCanvas");
let ctx = canvas.getContext("2d");

let threeInitialized = false;
let renderer = null;
let scene = null;
let camera = null;
let playerMeshes = [];
let ballMesh = null;
let ballShadowMesh = null;
let gameCanvas = null;

// Touch D-Pad directional state
let dpadPressed = { up: false, down: false, left: false, right: false };

// --- 3. HARAKATLAR VA SAHIFALARNAVIGATSIYASI ---
function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(el => {
    el.classList.remove("active");
  });
  const screen = document.getElementById(screenId);
  if (screen) {
    screen.classList.add("active");
  } else {
    console.error("Screen ID not found:", screenId);
  }
}

// Initial binding
document.getElementById("btn-vs-bot").addEventListener("click", () => {
  gameMode = "bot";
  onlineRole = null;
  showScreen("team-type-screen");
});

document.getElementById("btn-online").addEventListener("click", () => {
  gameMode = "online";
  showScreen("online-screen");
});

document.getElementById("btn-back-to-home").addEventListener("click", () => {
  showScreen("home-screen");
});

document.getElementById("btn-back-from-online").addEventListener("click", () => {
  showScreen("home-screen");
});

// Select national or club teams
document.getElementById("type-national").addEventListener("click", () => {
  selectedTeamType = "national";
  setupTeamSelectScreen();
});

document.getElementById("type-club").addEventListener("click", () => {
  selectedTeamType = "club";
  setupTeamSelectScreen();
});

document.getElementById("btn-back-to-type").addEventListener("click", () => {
  showScreen("team-type-screen");
});

// Setup team grids
function setupTeamSelectScreen() {
  const title = document.getElementById("select-screen-title");
  const subtitle = document.getElementById("select-screen-subtitle");
  
  if (selectedTeamType === "national") {
    title.textContent = "TERMA JAMOANI TANLANG 🌍";
    subtitle.textContent = "Jahon chempionatlari va milliy chempionlar terma jamoalari safi.";
  } else {
    title.textContent = "KLUBLARNI TANLANG ⚽";
    subtitle.textContent = "Yirik futbol ittifoqlari, milliy superligalar va grand klublar ro'yxati.";
  }

  renderTeamsGrid(TEAM_LIST_MAP[selectedTeamType]);
  showScreen("team-select-screen");
  
  // Reset select trigger action button
  const startBtn = document.getElementById("btn-start-game");
  startBtn.disabled = true;
  startBtn.classList.add("opacity-50", "cursor-not-allowed");
  mySelectedTeam = null;
}

// Render dynamic team cards
function renderTeamsGrid(list, filterText = "") {
  const container = document.getElementById("teams-grid");
  container.innerHTML = "";
  
  const searchLower = filterText.toLowerCase().trim();
  const filtered = list.filter(t => 
    t.name.toLowerCase().includes(searchLower) || 
    t.short.toLowerCase().includes(searchLower)
  );

  filtered.forEach(team => {
    const card = document.createElement("div");
    card.className = "team-card";
    card.style.setProperty("--theme-color", team.color);
    
    // Check if selected
    if (mySelectedTeam && mySelectedTeam.short === team.short) {
      card.classList.add("selected");
    }

    card.innerHTML = `
      <div class="team-badge" style="background-color: ${team.color}; color: ${getTextContrastColor(team.color)}">
        ${team.short}
      </div>
      <div class="font-display text-white text-xs select-none truncate max-w-full font-medium tracking-tight">
        ${team.name}
      </div>
    `;

    card.addEventListener("click", () => {
      // Toggle card select indicators
      document.querySelectorAll(".team-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      mySelectedTeam = team;

      // Enable start button
      const startBtn = document.getElementById("btn-start-game");
      startBtn.disabled = false;
      startBtn.classList.remove("opacity-50", "cursor-not-allowed");
      
      // Auto-choose a different opponent for bot mode
      if (gameMode === "bot") {
        const pool = TEAM_LIST_MAP[selectedTeamType].filter(t => t.short !== team.short);
        defenderSelectedTeam = pool[Math.floor(Math.random() * pool.length)];
      }

      playSound("bounce");
    });

    container.appendChild(card);
  });
}

// Simple color helper to optimize text readability on vibrant dynamic contrast backgrounds
function getTextContrastColor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 0.299 + g * 0.587 + b * 0.114) > 186 ? "#000000" : "#ffffff";
}

// Live real-time filter bind
document.getElementById("team-search-input").addEventListener("input", (e) => {
  renderTeamsGrid(TEAM_LIST_MAP[selectedTeamType], e.target.value);
});

// Start Match Command
document.getElementById("btn-start-game").addEventListener("click", () => {
  if (!mySelectedTeam) return;
  playSound("whistle");
  
  if (gameMode === "bot") {
    initNewMatch();
  } else {
    // Send selected team to the connected online opponent
    sendOnlinePayload({
      type: "SELECT_TEAM",
      team: mySelectedTeam,
      role: onlineRole
    });
  }
});

// Match exits
document.getElementById("btn-exit-match").addEventListener("click", () => {
  closeCurrentMatch();
  showScreen("home-screen");
});

document.getElementById("btn-results-home").addEventListener("click", () => {
  closeCurrentMatch();
  showScreen("home-screen");
});

document.getElementById("btn-rematch").addEventListener("click", () => {
  if (gameMode === "bot") {
    // Regenerate random team
    const pool = TEAM_LIST_MAP[selectedTeamType].filter(t => t.short !== mySelectedTeam.short);
    defenderSelectedTeam = pool[Math.floor(Math.random() * pool.length)];
    initNewMatch();
  } else {
    // Online rematch protocol
    sendOnlinePayload({
      type: "REMATCH_REQUEST"
    });
    // Visual text placeholder waiting for opponent
    document.getElementById("winner-banner").textContent = "YANGI MATCH KUTILMOQDA...";
  }
});

// --- 4. ONLINE REJIM: BROADCASTCHANNEL MULOQOTI ---
document.getElementById("btn-create-room").addEventListener("click", () => {
  // Generate random 6 characters room code
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  roomCode = code;
  onlineRole = "host";

  const displayEl = document.getElementById("room-code-display");
  displayEl.textContent = roomCode;
  displayEl.classList.remove("hidden");

  setupBroadcastChannel();
  showOnlineStatus("Kanal bo'sh. Ikkinchi tabda kodni kiriting! (Host)...");
});

document.getElementById("btn-join-room").addEventListener("click", () => {
  const inputCode = document.getElementById("input-room-code").value.toUpperCase().trim();
  if (inputCode.length !== 6) {
    alert("Iltimos, to'g'ri 6 xonali xona kodini kiriting!");
    return;
  }
  roomCode = inputCode;
  onlineRole = "client";

  setupBroadcastChannel();
  showOnlineStatus("Mezbonga ulanish so'ralmoqda (Client)...");

  // Send handshake request
  setTimeout(() => {
    sendOnlinePayload({
      type: "HANDSHAKE_REQUEST",
      code: roomCode
    });
  }, 300);
});

function showOnlineStatus(txt) {
  const panel = document.getElementById("online-status-panel");
  const display = document.getElementById("online-status-text");
  panel.classList.remove("hidden");
  display.textContent = txt;
}

function sendOnlinePayload(payload) {
  if (broadcastChannel) {
    broadcastChannel.postMessage(payload);
  }
}

function setupBroadcastChannel() {
  if (broadcastChannel) {
    broadcastChannel.close();
  }

  broadcastChannel = new BroadcastChannel(`futsal-room-${roomCode}`);
  
  broadcastChannel.onmessage = (event) => {
    const data = event.data;
    console.log("MULOQOT RECEIVED:", data);

    if (data.type === "HANDSHAKE_REQUEST") {
      if (onlineRole === "host") {
        showOnlineStatus("Raqib ulandi! Jamoalarni tanlang.");
        playSound("beep");
        // Handshake validation callback back to client
        sendOnlinePayload({
          type: "HANDSHAKE_RESPONSE",
          status: "connected"
        });
      }
    }

    else if (data.type === "HANDSHAKE_RESPONSE") {
      if (onlineRole === "client" && data.status === "connected") {
        showOnlineStatus("Mezbonga ulandi! Jamoani tanlang.");
        playSound("beep");
        // Transition to team select selection automatically
        setTimeout(() => {
          showScreen("team-type-screen");
        }, 1200);
      }
    }

    else if (data.type === "SELECT_TEAM") {
      if (data.role !== onlineRole) {
        defenderSelectedTeam = data.team;
        if (mySelectedTeam) {
          // Both have selected, start the match!
          initNewMatch();
        } else {
          // Opponent has selected first, wait for user selection
          showOnlineStatus(`Raqib jamoasi: ${defenderSelectedTeam.name} (${defenderSelectedTeam.short})`);
        }
      }
    }

    // Client shares keyboard inputs to the Host simulation
    else if (data.type === "CLIENT_INPUT") {
      if (onlineRole === "host") {
        updateClientControlsFromNetwork(data);
      }
    }

    // Host sends total simulation state back to the Client
    else if (data.type === "GAME_STATE") {
      if (onlineRole === "client") {
        syncClientStateFromHost(data);
      }
    }

    else if (data.type === "GOAL_EVENT") {
      playSound("goal");
      triggerGoalVisualEffect(data.scoredBy);
    }

    else if (data.type === "COUNTDOWN_EVENT") {
      playSound("beep");
      triggerCountdownVisual(data.number);
    }

    else if (data.type === "GAME_OVER_EVENT") {
      playSound("whistle");
      renderGameOverScreen(data.homeScore, data.awayScore);
    }

    else if (data.type === "REMATCH_REQUEST") {
      if (onlineRole === "host") {
        // Automatically re-init the game on hostile approval
        initNewMatch();
        sendOnlinePayload({
          type: "REMATCH_APPROVED"
        });
      }
    }

    else if (data.type === "REMATCH_APPROVED") {
      if (onlineRole === "client") {
        // Redirect client to their playing board screen directly
        showScreen("game-screen");
      }
    }
  };
}

// Client moves sync storage
let clientNetworkInputStore = { dx: 0, dy: 0, shoot: false, switchActive: false };
function updateClientControlsFromNetwork(data) {
  clientNetworkInputStore = {
    dx: data.dx,
    dy: data.dy,
    shoot: data.shoot,
    switchActive: data.switchActive
  };
}

// Client render frame receiver
function syncClientStateFromHost(data) {
  players = data.players;
  ball = data.ball;
  scoreHome = data.scoreHome;
  scoreAway = data.scoreAway;
  timeRemaining = data.timeRemaining;
  currentPhase = data.currentPhase;
  homeActiveId = data.homeActiveId;
  awayActiveId = data.awayActiveId;

  // Refresh clock and names tags
  document.getElementById("hud-score-home").textContent = scoreHome;
  document.getElementById("hud-score-away").textContent = scoreAway;
  updateTimerUI(timeRemaining);

  // In Client, we reverse the perspective - self is left, rival is right
  renderPitch();
}


// --- 5. CORE O'YIN HISOB-KITOB MANTIQLARI (PHYSICS & MULTIPLAYER SIM) ---
function initNewMatch() {
  scoreHome = 0;
  scoreAway = 0;
  timeRemaining = window.matchDurationSeconds || 120; // respects custom setMatchDuration selection
  currentPhase = "countdown";
  startDelayRemaining = 3;
  kickCooldown = 0;
  tackleCooldown = 0;

  // Render score names appropriately
  document.getElementById("hud-name-home").textContent = mySelectedTeam.name;
  document.getElementById("hud-badge-home").textContent = mySelectedTeam.short;
  document.getElementById("hud-badge-home").style.backgroundColor = mySelectedTeam.color;
  document.getElementById("hud-badge-home").style.color = getTextContrastColor(mySelectedTeam.color);

  document.getElementById("hud-name-away").textContent = defenderSelectedTeam.name;
  document.getElementById("hud-badge-away").textContent = defenderSelectedTeam.short;
  document.getElementById("hud-badge-away").style.backgroundColor = defenderSelectedTeam.color;
  document.getElementById("hud-badge-away").style.color = getTextContrastColor(defenderSelectedTeam.color);

  document.getElementById("hud-score-home").textContent = "0";
  document.getElementById("hud-score-away").textContent = "0";
  updateTimerUI(timeRemaining);

  setupTeamPlayers();
  resetFieldPositions();

  showScreen("game-screen");
  initThree();

  // Clear timers
  if (gameLoopId) cancelAnimationFrame(gameLoopId);
  if (matchTimerInterval) clearInterval(matchTimerInterval);

  // Home player loop sequence
  gameLoop();
  
  if (gameMode !== "online" || onlineRole === "host") {
    matchTimerInterval = setInterval(() => {
      if (currentPhase === "playing") {
        timeRemaining--;
        if (typeof updateTimerUI === "function") {
          updateTimerUI(timeRemaining);
        }
        if (timeRemaining <= 0) {
          timeRemaining = 0;
          endTheMatch();
        }
      }
    }, 1000);

    triggerCountdownSequence();
  }
}

function setupTeamPlayers() {
  players = [];

  // Team 1 (Home - Left)
  players.push({
    id: 0, team: "home", role: "GK", name: "GK", x: 50, y: 280,
    lx: 1, ly: 0, color: "#8a96a3", radius: PLAYER_RADIUS, num: 1
  });
  players.push({
    id: 1, team: "home", role: "DF", name: "DF1", x: 250, y: 160,
    lx: 1, ly: 0, color: mySelectedTeam.color, radius: PLAYER_RADIUS, num: 3
  });
  players.push({
    id: 2, team: "home", role: "DF", name: "DF2", x: 250, y: 400,
    lx: 1, ly: 0, color: mySelectedTeam.color, radius: PLAYER_RADIUS, num: 4
  });
  players.push({
    id: 3, team: "home", role: "AT", name: "AT1", x: 420, y: 180,
    lx: 1, ly: 0, color: mySelectedTeam.color, radius: PLAYER_RADIUS, num: 7
  });
  players.push({
    id: 4, team: "home", role: "AT", name: "AT2", x: 420, y: 380,
    lx: 1, ly: 0, color: mySelectedTeam.color, radius: PLAYER_RADIUS, num: 10
  });

  // Team 2 (Away - Right)
  players.push({
    id: 5, team: "away", role: "GK", name: "GK", x: 850, y: 280,
    lx: -1, ly: 0, color: "#a18a5e", radius: PLAYER_RADIUS, num: 12
  });
  players.push({
    id: 6, team: "away", role: "DF", name: "DF1", x: 650, y: 160,
    lx: -1, ly: 0, color: defenderSelectedTeam.color, radius: PLAYER_RADIUS, num: 2
  });
  players.push({
    id: 7, team: "away", role: "DF", name: "DF2", x: 650, y: 400,
    lx: -1, ly: 0, color: defenderSelectedTeam.color, radius: PLAYER_RADIUS, num: 6
  });
  players.push({
    id: 8, team: "away", role: "AT", name: "AT1", x: 480, y: 180,
    lx: -1, ly: 0, color: defenderSelectedTeam.color, radius: PLAYER_RADIUS, num: 9
  });
  players.push({
    id: 9, team: "away", role: "AT", name: "AT2", x: 480, y: 380,
    lx: -1, ly: 0, color: defenderSelectedTeam.color, radius: PLAYER_RADIUS, num: 11
  });

  // Outfield controlled start
  homeActiveId = 1; 
  awayActiveId = 6;

  if (threeInitialized) {
    rebuildPlayerMeshes();
    setup3DBall();
  }
}

function resetFieldPositions() {
  ball.x = 450;
  ball.y = 280;
  ball.vx = 0;
  ball.vy = 0;
  ball.possessor = null;

  // Left Players (Home)
  players[0].x = 50;  players[0].y = 280; // GK
  players[1].x = 250; players[1].y = 160; // DF1
  players[2].x = 250; players[2].y = 400; // DF2
  players[3].x = 410; players[3].y = 180; // AT1
  players[4].x = 410; players[4].y = 380; // AT2

  // Right Players (Away)
  players[5].x = 850; players[5].y = 280; // GK
  players[6].x = 650; players[6].y = 160; // DF1
  players[7].x = 650; players[7].y = 400; // DF2
  players[8].x = 490; players[8].y = 180; // AT1
  players[9].x = 490; players[9].y = 380; // AT2

  players.forEach(p => {
    p.lx = p.team === "home" ? 1 : -1;
    p.ly = 0;
  });
}

// Master Countdown loop sequence
function triggerCountdownSequence() {
  currentPhase = "countdown";
  let count = 3;
  triggerCountdownVisual(count);

  if (gameMode === "online" && onlineRole === "host") {
    sendOnlinePayload({ type: "COUNTDOWN_EVENT", number: count });
  } else {
    playSound("beep");
  }

  const interval = setInterval(() => {
    count--;
    if (count > 0) {
      triggerCountdownVisual(count);
      if (gameMode === "online" && onlineRole === "host") {
        sendOnlinePayload({ type: "COUNTDOWN_EVENT", number: count });
      } else {
        playSound("beep");
      }
    } else {
      clearInterval(interval);
      triggerCountdownVisual("START!");
      if (gameMode === "online" && onlineRole === "host") {
        sendOnlinePayload({ type: "COUNTDOWN_EVENT", number: "START!" });
      } else {
        playSound("whistle");
      }
      setTimeout(() => {
        document.getElementById("countdown-overlay").style.display = "none";
        currentPhase = "playing";
      }, 700);
    }
  }, 1000);
}

function triggerCountdownVisual(val) {
  const overlay = document.getElementById("countdown-overlay");
  const numberText = document.getElementById("countdown-text");
  overlay.style.display = "flex";
  numberText.textContent = val;
}

// format remaining seconds to standard scoreboard syntax MM:SS
function formatGameTime(num) {
  const m = Math.floor(num / 60);
  const s = num % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

// Animate & update match countdown timer dynamically
function updateTimerUI(seconds) {
  const el = document.getElementById("hud-timer");
  if (!el) return;
  el.textContent = formatGameTime(seconds);

  // Apply heartbeat pulse animation
  el.style.transform = "scale(1.15)";
  el.style.transition = "transform 0.12s cubic-bezier(0.16, 1, 0.3, 1), color 0.12s ease-out";
  setTimeout(() => {
    el.style.transform = "scale(1)";
  }, 120);

  // High intensity colors when time is ticking down
  if (seconds <= 15) {
    el.style.color = "#ff4444"; 
    el.style.textShadow = "0 0 12px rgba(255, 68, 68, 0.75)";
    if (seconds % 2 === 0) {
      el.style.transform = "scale(1.22)";
    }
  } else if (seconds <= 30) {
    el.style.color = "#ffd60a"; 
    el.style.textShadow = "0 0 6px rgba(255, 214, 10, 0.4)";
  } else {
    el.style.color = "#ffffff";
    el.style.textShadow = "none";
  }
}

// Keyboard binding
window.addEventListener("keydown", (e) => {
  keysPressed[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (e) => {
  keysPressed[e.key.toLowerCase()] = false;
  if (e.key.toLowerCase() === " ") shootTriggered = true;
  if (e.key.toLowerCase() === "e") switchTriggered = true;
});

// Primary Game Tick Loop run by Host or simple Bot AI
function gameLoop() {
  if (currentPhase !== "gameover") {
    if (gameMode !== "online" || onlineRole === "host") {
      updatePhysicsHost();
      
      // If Host, synchronize completed positions down to Client
      if (gameMode === "online" && onlineRole === "host") {
        sendOnlinePayload({
          type: "GAME_STATE",
          players: players,
          ball: ball,
          scoreHome: scoreHome,
          scoreAway: scoreAway,
          timeRemaining: timeRemaining,
          currentPhase: currentPhase,
          homeActiveId: homeActiveId,
          awayActiveId: awayActiveId
        });
      }
    } else {
      // In Client mode, gather inputs from keys/touch overlay and send to Host
      sendClientInputsToHost();
    }

    renderPitch();
    gameLoopId = requestAnimationFrame(gameLoop);
  }
}

// Client transmit loop
let clientLastSent = 0;
function sendClientInputsToHost() {
  const now = Date.now();
  if (now - clientLastSent > 30) { // transmit every 30ms for hyper-low latency
    let dx = 0;
    let dy = 0;
    
    // Virtual or Arrow keyboard input gatherer
    if (keysPressed["w"] || keysPressed["arrowup"] || dpadPressed.up) dy = -1;
    if (keysPressed["s"] || keysPressed["arrowdown"] || dpadPressed.down) dy = 1;
    if (keysPressed["a"] || keysPressed["arrowleft"] || dpadPressed.left) dx = -1;
    if (keysPressed["d"] || keysPressed["arrowright"] || dpadPressed.right) dx = 1;

    // Apply touch joystick direction if active on overlay
    if (touchDirection.x !== 0 || touchDirection.y !== 0) {
      dx = touchDirection.x;
      dy = touchDirection.y;
    }

    sendOnlinePayload({
      type: "CLIENT_INPUT",
      dx: dx,
      dy: dy,
      shoot: shootTriggered,
      switchActive: switchTriggered
    });

    shootTriggered = false;
    switchTriggered = false;
    clientLastSent = now;
  }
}

// Master Physical Loop calculation engine inside Host (or local Bot run)
function updatePhysicsHost() {
  if (kickCooldown > 0) kickCooldown--;
  if (tackleCooldown > 0) tackleCooldown--;

  // Resolve user local keyboard or overlay directions
  let h_dx = 0;
  let h_dy = 0;
  if (keysPressed["w"] || keysPressed["arrowup"] || dpadPressed.up) h_dy = -1;
  if (keysPressed["s"] || keysPressed["arrowdown"] || dpadPressed.down) h_dy = 1;
  if (keysPressed["a"] || keysPressed["arrowleft"] || dpadPressed.left) h_dx = -1;
  if (keysPressed["d"] || keysPressed["arrowright"] || dpadPressed.right) h_dx = 1;

  if (touchDirection.x !== 0 || touchDirection.y !== 0) {
    h_dx = touchDirection.x;
    h_dy = touchDirection.y;
  }

  // Phase condition move gating
  if (currentPhase === "playing") {
    // 1. UPDATE HOME PLAYERS (User in both VS Bot and Host-Online)
    const activeHome = players[homeActiveId];
    if (h_dx !== 0 || h_dy !== 0) {
      // Normalize movement direction
      const len = Math.sqrt(h_dx * h_dx + h_dy * h_dy);
      activeHome.x += (h_dx / len) * PLAYER_SPEED;
      activeHome.y += (h_dy / len) * PLAYER_SPEED;
      activeHome.lx = h_dx / len;
      activeHome.ly = h_dy / len;
    }

    // Home teammates run-along movement support & defensive aggressive pressing logic
    for (let i = 1; i <= 4; i++) {
      if (i === homeActiveId) continue;
      const tm = players[i];
      if (!tm) continue;

      let tx = ball.x;
      let ty = ball.y;

      if (ball.possessor && ball.possessor.team === "home") {
        // Run forward / support in space when team has possession
        tx = ball.x + 85 + (i * 12);
        ty = ball.y + (i % 2 === 0 ? 55 : -55);
      } else {
        // Aggressively press ball carrier / free ball if other team has it ("yopishib yuradi")
        tx = ball.x;
        ty = ball.y;
      }

      const dx = tx - tm.x;
      const dy = ty - tm.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d > 22) { // keep small physical padding size so players don't merge/overlap completely
        tm.lx = dx / d;
        tm.ly = dy / d;
        tm.x += tm.lx * (PLAYER_SPEED * 0.78);
        tm.y += tm.ly * (PLAYER_SPEED * 0.78);
      }
    }

    // Process manual switch triggers
    if (switchTriggered || keysPressed["e"]) {
      switchTriggered = false;
      keysPressed["e"] = false;
      switchActivePlayer("home");
    }

    // Process home possession shoots
    if (shootTriggered || keysPressed[" "]) {
      shootTriggered = false;
      keysPressed[" "] = false;
      if (ball.possessor && ball.possessor.id === homeActiveId) {
        shootBall(ball.possessor);
      }
    }

    // 2. UPDATE AWAY PLAYERS (Client in Online; Bot in single-player)
    if (gameMode === "online") {
      // Client online player behavior
      const activeAway = players[awayActiveId];
      const network_dx = clientNetworkInputStore.dx;
      const network_dy = clientNetworkInputStore.dy;

      if (network_dx !== 0 || network_dy !== 0) {
        const len = Math.sqrt(network_dx * network_dx + network_dy * network_dy);
        activeAway.x += (network_dx / len) * PLAYER_SPEED;
        activeAway.y += (network_dy / len) * PLAYER_SPEED;
        activeAway.lx = network_dx / len;
        activeAway.ly = network_dy / len;
      }

      if (clientNetworkInputStore.switchActive) {
        clientNetworkInputStore.switchActive = false;
        switchActivePlayer("away");
      }

      if (clientNetworkInputStore.shoot) {
        clientNetworkInputStore.shoot = false;
        if (ball.possessor && ball.possessor.id === awayActiveId) {
          shootBall(ball.possessor);
        }
      }
    } else {
      // Computes Bot AI controls for Single Match
      updateBotAI();
    }

    // Clamps all outfield players within pitch borders nicely
    clampPlayersInsidePitch();

    // 3. RUN PHYSICS ON BALL
    if (ball.possessor === null) {
      ball.x += ball.vx;
      ball.y += ball.vy;
      
      // Decay velocities (slow down)
      ball.vx *= FRICTION;
      ball.vy *= FRICTION;

      // Top and bottom boundaries bouncing
      if (ball.y < BALL_RADIUS) {
        ball.y = BALL_RADIUS;
        ball.vy = -ball.vy * 0.7;
        playSound("bounce");
      }
      if (ball.y > PITCH_HEIGHT - BALL_RADIUS) {
        ball.y = PITCH_HEIGHT - BALL_RADIUS;
        ball.vy = -ball.vy * 0.7;
        playSound("bounce");
      }

      // Check left/right ends (Bouncing walls or entering real Goal Nets)
      // Goal dimensions: Y is 220 to 340
      const isWithinGoalY = ball.y >= 220 && ball.y <= 340;

      if (ball.x < BALL_RADIUS) {
        if (isWithinGoalY) {
          // Goal away scores!
          scoreAway++;
          triggerGoalAnimation("away");
        } else {
          // Bounce off left wall
          ball.x = BALL_RADIUS;
          ball.vx = -ball.vx * 0.7;
          playSound("bounce");
        }
      }

      if (ball.x > PITCH_WIDTH - BALL_RADIUS) {
        if (isWithinGoalY) {
          // Goal home scores!
          scoreHome++;
          triggerGoalAnimation("home");
        } else {
          // Bounce off right wall
          ball.x = PITCH_WIDTH - BALL_RADIUS;
          ball.vx = -ball.vx * 0.7;
          playSound("bounce");
        }
      }

      // Ball touches and grabs checking
      checkBallPossessionGrabs();
    } else {
      // Ball lock offset following possessor movement direction
      const bp = ball.possessor;
      ball.x = bp.x + bp.lx * 16;
      ball.y = bp.y + bp.ly * 16;
      ball.vx = 0;
      ball.vy = 0;

      // Goalkeeper holding ball auto-kickout & forward run out of baseline
      if (bp.role === "GK") {
        gkHoldTimer++;

        // Keeper runs out of line!
        if (bp.team === "home") {
          bp.x += 1.8;
          bp.lx = 1;
          bp.ly = 0;
        } else {
          bp.x -= 1.8;
          bp.lx = -1;
          bp.ly = 0;
        }

        // After holding for 50 frames, automatically kick it forward
        if (gkHoldTimer >= 50) {
          ball.possessor = null;
          const kickDir = bp.team === "home" ? 1 : -1;
          const scatterY = (Math.random() - 0.5) * 6;

          ball.vx = kickDir * 14;
          ball.vy = scatterY;

          kickCooldown = 40; // prevent immediate grab
          gkHoldTimer = 0;
          playSound("kick");

          // Reset GK active indicators to another player
          if (bp.team === "home") {
            for (let id = 1; id <= 4; id++) {
              if (players[id]) {
                homeActiveId = id;
                break;
              }
            }
          }
        }
      } else {
        gkHoldTimer = 0;
      }

      // Handle randomized tackle attempts if rival is close
      processStealsAndTackles();
    }
  }

  // Clear triggers at the end of the frame
  shootTriggered = false;
  switchTriggered = false;
}

function clampPlayersInsidePitch() {
  players.forEach(p => {
    // Clamping limits
    if (p.role === "GK") {
      // Goalkeepers must stay locked near goals, but if they holding the ball, they can go further out of the line!
      const maxGKX = (ball.possessor && ball.possessor.id === p.id) ? 160 : 110;
      const minGKX = (ball.possessor && ball.possessor.id === p.id) ? 740 : 790;
      if (p.team === "home") {
        p.x = Math.max(15, Math.min(maxGKX, p.x));
      } else {
        p.x = Math.max(minGKX, Math.min(885, p.x));
      }
      p.y = Math.max(200, Math.min(360, p.y));
    } else {
      // Outfield limits
      p.x = Math.max(15, Math.min(885, p.x));
      p.y = Math.max(15, Math.min(545, p.y));
    }
  });
}

function checkBallPossessionGrabs() {
  if (kickCooldown > 0) return;

  for (let i = 0; i < players.length; i++) {
    const p = players[i];
    const dx = ball.x - p.x;
    const dy = ball.y - p.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Grab threshold (radii check + slight tolerance)
    if (dist < PLAYER_RADIUS + BALL_RADIUS + 3) {
      ball.possessor = p;
      playSound("bounce");
      
      // Auto switch active local controllers to ball catcher if applicable
      if (p.team === "home" && p.role !== "GK") {
        homeActiveId = p.id;
      } else if (p.team === "away" && p.role !== "GK" && gameMode === "online") {
        awayActiveId = p.id;
      }
      break;
    }
  }
}

function processStealsAndTackles() {
  if (tackleCooldown > 0) return;

  const holder = ball.possessor;
  if (!holder) return;

  // Goalkeepers cannot have the ball stolen while holding it (Immunity rule)
  if (holder.role === "GK") return;

  players.forEach(miner => {
    if (miner.team !== holder.team) {
      const dx = holder.x - miner.x;
      const dy = holder.y - miner.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Steel checking proximity
      if (dist < 32) {
        // 4% probability to steal per frame
        if (Math.random() < 0.04) {
          ball.possessor = miner;
          tackleCooldown = 30; // tackle cooloff prevents jittery ping-pong possession
          playSound("tackle");

          // Reset triggers
          if (miner.team === "home" && miner.role !== "GK") {
            homeActiveId = miner.id;
          } else if (miner.team === "away" && miner.role !== "GK" && gameMode === "online") {
            awayActiveId = miner.id;
          }
        }
      }
    }
  });
}

function shootBall(p) {
  // Shoot speed vector setup
  ball.vx = p.lx * 9.8;
  ball.vy = p.ly * 9.8;

  // Offset immediately outside teammate body
  ball.x = p.x + p.lx * 22;
  ball.y = p.y + p.ly * 22;
  ball.possessor = null;

  kickCooldown = 15; // kicker cooldown
  playSound("kick");
}

function switchActivePlayer(side) {
  const startIdx = side === "home" ? 1 : 6;
  const endIdx = side === "home" ? 5 : 10;
  
  let closestId = startIdx;
  let minDist = 999999;

  for (let i = startIdx; i < endIdx; i++) {
    const p = players[i];
    const dx = ball.x - p.x;
    const dy = ball.y - p.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < minDist) {
      minDist = dist;
      closestId = p.id;
    }
  }

  if (side === "home") {
    homeActiveId = closestId;
  } else {
    awayActiveId = closestId;
  }
  playSound("beep");
}


// --- 6. INTELLEKTUAL BOT AI MANTIQI (SINGLE-PLAYER COMP REJIM) ---
function updateBotAI() {
  // Goalkeepers behavior
  // Left Goalkeeper (Team 1 GK)
  const lGK = players[0];
  if (ball.possessor === null || ball.possessor.team !== "home") {
    // Trace ball Y axis smoothly
    const diffY = ball.y - lGK.y;
    lGK.y += Math.sign(diffY) * Math.min(Math.abs(diffY), 1.9);
  }

  // Right Goalkeeper (Team 2 GK - bot)
  const rGK = players[5];
  const diffYAway = ball.y - rGK.y;
  rGK.y += Math.sign(diffYAway) * Math.min(Math.abs(diffYAway), 1.9);

  // Outfields Bot AI Chasing logic
  // Determine goalkeeper/outfield closest chaser to chase
  let closestAwayId = 6;
  let minDist = 999999;
  for (let i = 6; i < 10; i++) {
    const p = players[i];
    const dx = ball.x - p.x;
    const dy = ball.y - p.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d < minDist) {
      minDist = d;
      closestAwayId = p.id;
    }
  }
  // Store computed chaser index on awayActiveId so highlight indicators are drawn correctly
  awayActiveId = closestAwayId;

  // Update Away Team players positions (6, 7, 8, 9)
  for (let i = 6; i < 10; i++) {
    const bot = players[i];

    if (ball.possessor && ball.possessor.id === bot.id) {
      // Bot has balls, run straight to attack home goal on Left!
      const targetX = 0;
      const targetY = 280;
      const dx = targetX - bot.x;
      const dy = targetY - bot.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 0) {
        bot.lx = dx / dist;
        bot.ly = dy / dist;
        bot.x += bot.lx * PLAYER_SPEED;
        bot.y += bot.ly * PLAYER_SPEED;
      }

      // Shoot once deep inside range (closer than 240 pixels to target)
      if (bot.x < 240) {
        shootBall(bot);
      }
    } 
    else if (i === closestAwayId) {
      // Closest outfield bot chases the ball aggressively
      const dx = ball.x - bot.x;
      const dy = ball.y - bot.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 0) {
        bot.lx = dx / dist;
        bot.ly = dy / dist;
        bot.x += bot.lx * PLAYER_SPEED;
        bot.y += bot.ly * PLAYER_SPEED;
      }
    } 
    else {
      // Passive away teammates now press or support aggressively (yopishib yuradi)
      let targetX = ball.x;
      let targetY = ball.y;

      if (ball.possessor && ball.possessor.team === "away") {
        // Run forward to target attack towards left side
        targetX = ball.x - 85 - (bot.id * 10);
        targetY = ball.y + (bot.id % 2 === 0 ? 55 : -55);
      } else {
        // Press ball carrier or target free ball
        targetX = ball.x;
        targetY = ball.y;
      }

      const dx = targetX - bot.x;
      const dy = targetY - bot.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 22) {
        bot.lx = dx / dist;
        bot.ly = dy / dist;
        bot.x += bot.lx * (PLAYER_SPEED * 0.78);
        bot.y += bot.ly * (PLAYER_SPEED * 0.78);
      }
    }
  }
}


// --- 7. GOAL CELEBRATIONS & FINALS ---
function triggerGoalAnimation(team) {
  currentPhase = "goal";
  goalScoredBy = team;

  playSound("goal");
  triggerGoalVisualEffect(team);

  // Send trigger online
  if (gameMode === "online" && onlineRole === "host") {
    sendOnlinePayload({
      type: "GOAL_EVENT",
      scoredBy: team
    });
  }

  // Update Score HUD boards
  document.getElementById("hud-score-home").textContent = scoreHome;
  document.getElementById("hud-score-away").textContent = scoreAway;

  // Wait 1.8 seconds, then reset starting postures
  setTimeout(() => {
    document.getElementById("goal-overlay").style.display = "none";
    if (timeRemaining > 0) {
      resetFieldPositions();
      if (gameMode !== "online" || onlineRole === "host") {
        triggerCountdownSequence();
      }
    } else {
      endTheMatch();
    }
  }, 1900);
}

function triggerGoalVisualEffect(team) {
  const overlay = document.getElementById("goal-overlay");
  overlay.style.display = "flex";
  
  const text = overlay.querySelector(".goal-text-huge");
  if (team === "home") {
    text.innerHTML = `GOAL!<br><span class="text-xs text-emerald-400" style="font-size: 1.5rem; display: block; margin-top: 10px;">${mySelectedTeam.name.toUpperCase()} URDI!</span>`;
  } else {
    text.innerHTML = `GOAL!<br><span class="text-xs text-rose-500" style="font-size: 1.5rem; display: block; margin-top: 10px;">${defenderSelectedTeam.name.toUpperCase()} URDI!</span>`;
  }
}

function endTheMatch() {
  currentPhase = "gameover";
  playSound("whistle");

  if (gameMode === "online" && onlineRole === "host") {
    sendOnlinePayload({
      type: "GAME_OVER_EVENT",
      homeScore: scoreHome,
      awayScore: scoreAway
    });
  }

  renderGameOverScreen(scoreHome, scoreAway);
}

function renderGameOverScreen(homeS, awayS) {
  showScreen("game-over-screen");

  // Load badge meta
  const bHome = document.getElementById("final-badge-home");
  bHome.style.backgroundColor = mySelectedTeam.color;
  bHome.style.color = getTextContrastColor(mySelectedTeam.color);
  bHome.textContent = mySelectedTeam.short;
  document.getElementById("final-name-home").textContent = mySelectedTeam.name;

  const bAway = document.getElementById("final-badge-away");
  bAway.style.backgroundColor = defenderSelectedTeam.color;
  bAway.style.color = getTextContrastColor(defenderSelectedTeam.color);
  bAway.textContent = defenderSelectedTeam.short;
  document.getElementById("final-name-away").textContent = defenderSelectedTeam.name;

  document.getElementById("final-score-home").textContent = homeS;
  document.getElementById("final-score-away").textContent = awayS;

  const winnerBanner = document.getElementById("winner-banner");
  let xpEarned = 0;
  let xpReason = "";
  const goalsXp = homeS * 15;

  if (homeS > awayS) {
    winnerBanner.textContent = `🏆 ${mySelectedTeam.name.toUpperCase()} G'OLIB BO'LDI!`;
    winnerBanner.style.borderColor = "#ffd60a";
    winnerBanner.style.color = "#ffd60a";
    if (isTournamentMode) {
      xpEarned = 150 + goalsXp;
      xpReason = `Chorak-Yarim bosqich uchrashuvidagi g'alaba (+150 XP) va gollar (+${goalsXp} XP)`;
    } else {
      xpEarned = 100 + goalsXp;
      xpReason = `Uchrashuvdagi yorqin g'alaba (+100 XP) va gollar (+${goalsXp} XP)`;
    }
  } else if (awayS > homeS) {
    winnerBanner.textContent = `🏆 ${defenderSelectedTeam.name.toUpperCase()} G'OLIB BO'LDI!`;
    winnerBanner.style.borderColor = "#ffff00";
    winnerBanner.style.color = "#ffff00";
    xpEarned = 10 + goalsXp;
    xpReason = `Merosiy o'yindagi ishtirok (+10 XP) va gollar (+${goalsXp} XP)`;
  } else {
    winnerBanner.textContent = "🤝 DURANG! DO'STLIK G'ALABA QOZONDI.";
    winnerBanner.style.borderColor = "#94a3b8";
    winnerBanner.style.color = "#94a3b8";
    xpEarned = 30 + goalsXp;
    xpReason = `Durang natija (+30 XP) va gollar (+${goalsXp} XP)`;
  }

  // Award user XP
  if (typeof window.awardUserXp === "function") {
    window.awardUserXp(xpEarned, xpReason);
  }

  // Hook into tournament match results
  const backBtn = document.getElementById("backToTournamentBtn");
  const rematchBtn = document.getElementById("btn-rematch");
  const homeBtn = document.getElementById("btn-results-home");
  
  if (isTournamentMode) {
    handleTournamentMatchResult(homeS, awayS);
  } else {
    if (backBtn) backBtn.style.display = "none";
    if (rematchBtn) rematchBtn.style.display = "block";
    if (homeBtn) homeBtn.style.display = "block";
  }
}

function closeCurrentMatch() {
  if (gameLoopId) cancelAnimationFrame(gameLoopId);
  if (matchTimerInterval) clearInterval(matchTimerInterval);
  currentPhase = "loading";
}


// --- 8. CANVAS RENDERING ENGINE ---
function renderPitch() {
  ctx.clearRect(0, 0, PITCH_WIDTH, PITCH_HEIGHT);

  // Determine if display coordinates need to be reversed (For Client view Online mode)
  const isClientFlipped = (gameMode === "online" && onlineRole === "client");

  // A. DRAW GRASS STRIPES (alternating yashil stripes)
  const stripeWidth = PITCH_WIDTH / 15;
  for (let i = 0; i < 15; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#1e9645" : "#157534";
    ctx.fillRect(i * stripeWidth, 0, stripeWidth, PITCH_HEIGHT);
  }

  // B. DRAW PITCH MARKINGS (Chiziqlar)
  ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
  ctx.lineWidth = 4;

  // Boundary lines
  ctx.strokeRect(4, 4, PITCH_WIDTH - 8, PITCH_HEIGHT - 8);

  // Center division
  ctx.beginPath();
  ctx.moveTo(PITCH_WIDTH / 2, 4);
  ctx.lineTo(PITCH_WIDTH / 2, PITCH_HEIGHT - 4);
  ctx.stroke();

  // Center Circle
  ctx.beginPath();
  ctx.arc(PITCH_WIDTH / 2, PITCH_HEIGHT / 2, 85, 0, Math.PI * 2);
  ctx.stroke();

  // Center dot
  ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
  ctx.beginPath();
  ctx.arc(PITCH_WIDTH / 2, PITCH_HEIGHT / 2, 5, 0, Math.PI * 2);
  ctx.fill();

  // Left Defender penalty D-box (X goes from left)
  // Draw semi-rectangle for futsal keeper
  ctx.beginPath();
  ctx.arc(0, PITCH_HEIGHT / 2, 120, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.beginPath();
  ctx.arc(100, PITCH_HEIGHT / 2, 4, 0, Math.PI * 2);
  ctx.fill();

  // Right Defender penalty D-box (X goes from right)
  ctx.beginPath();
  ctx.arc(PITCH_WIDTH, PITCH_HEIGHT / 2, 120, Math.PI / 2, -Math.PI / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(PITCH_WIDTH - 100, PITCH_HEIGHT / 2, 4, 0, Math.PI * 2);
  ctx.fill();

  // C. DRAW INER PHYSICAL MOUNT NETS (behind posts Y: 220 to 340)
  ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
  ctx.fillRect(-15, 220, 15, 120);
  ctx.fillRect(PITCH_WIDTH, 220, 15, 120);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
  ctx.lineWidth = 2;
  // Net pattern left
  for (let y = 224; y < 340; y += 12) {
    ctx.beginPath();
    ctx.moveTo(-15, y);
    ctx.lineTo(0, y);
    ctx.stroke();
  }
  // Net pattern right
  for (let y = 224; y < 340; y += 12) {
    ctx.beginPath();
    ctx.moveTo(PITCH_WIDTH, y);
    ctx.lineTo(PITCH_WIDTH + 15, y);
    ctx.stroke();
  }

  // D. DRAW BALL SHADOW (helps realism depth vibe)
  // Compute flipped coordinates for drawing
  const rawBallX = ball.x;
  const rawBallY = ball.y;
  const dispBallX = isClientFlipped ? (PITCH_WIDTH - rawBallX) : rawBallX;
  const dispBallY = rawBallY;

  ctx.fillStyle = "rgba(0, 0, 0, 0.28)";
  ctx.beginPath();
  ctx.arc(dispBallX + 3, dispBallY + 5, BALL_RADIUS - 1, 0, Math.PI * 2);
  ctx.fill();

  // E. DRAW ALL PLAYERS
  players.forEach(p => {
    // Coordinate translation
    const rawPx = p.x;
    const rawPy = p.y;
    const dispPx = isClientFlipped ? (PITCH_WIDTH - rawPx) : rawPx;
    const dispPy = rawPy;
    
    // Invert facing directories for rendering flips
    const facingMult = isClientFlipped ? -1 : 1;
    const renderLx = p.lx * facingMult;
    const renderLy = p.ly;

    // Is active local controlled player indicator highlights?
    // Home team is what the local user is controlling on their end!
    const isThisMeActive = (p.team === "home" && p.id === homeActiveId && !isClientFlipped) ||
                           (p.team === "away" && p.id === awayActiveId && isClientFlipped);

    // AI Chaser highlight / Rival highlighted trigger
    const isThisRivalActive = (p.team === "away" && p.id === awayActiveId && !isClientFlipped) ||
                              (p.team === "home" && p.id === homeActiveId && isClientFlipped);

    // Active controller highlight background ring yellow/cyan
    if (isThisMeActive && currentPhase === "playing") {
      ctx.strokeStyle = "#ffd60a";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(dispPx, dispPy, PLAYER_RADIUS + 7, 0, Math.PI * 2);
      ctx.stroke();

      // Small pointer triangle facing where player is looking
      ctx.fillStyle = "#ffd60a";
      ctx.beginPath();
      const pointerX = dispPx + renderLx * 24;
      const pointerY = dispPy + renderLy * 24;
      ctx.arc(pointerX, pointerY, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (isThisRivalActive && currentPhase === "playing") {
      ctx.strokeStyle = "rgba(255, 71, 87, 0.4)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(dispPx, dispPy, PLAYER_RADIUS + 6, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Player body fill circles
    ctx.shadowColor = "rgba(0,0,0,0.3)";
    ctx.shadowBlur = 8;
    ctx.fillStyle = p.color;

    // Special GK clothing color override
    if (p.role === "GK") {
      ctx.fillStyle = p.team === "home" ? "#4f5d73" : "#bf8a11";
    }

    ctx.beginPath();
    ctx.arc(dispPx, dispPy, PLAYER_RADIUS, 0, Math.PI * 2);
    ctx.fill();

    // Dark border line
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(0,0,0,0.65)";
    ctx.stroke();

    // Reset shadow values immediately
    ctx.shadowBlur = 0;

    // Goalkeepers small gloves marker accents
    if (p.role === "GK") {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(dispPx - 8 * renderLx, dispPy - 10, 3, 0, Math.PI * 2);
      ctx.arc(dispPx - 8 * renderLx, dispPy + 10, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw player short label/number in center
    ctx.fillStyle = getTextContrastColor(ctx.fillStyle);
    ctx.font = `bold 10px ${localStorage.getItem('futsal-font-body') || 'sans-serif'}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(p.num, dispPx, dispPy);
  });

  // F. DRAW SEVERE WHITE/PITCH POST BOUND COILS (solid white capsules)
  ctx.strokeStyle = "#ffffff";
  ctx.fillStyle = "#ffffff";
  
  // Left post limits
  ctx.beginPath(); ctx.arc(0, 220, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, 340, 5, 0, Math.PI * 2); ctx.fill();

  // Right post limits
  ctx.beginPath(); ctx.arc(PITCH_WIDTH, 220, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(PITCH_WIDTH, 340, 5, 0, Math.PI * 2); ctx.fill();

  // G. DRAW REALISTIC SOCCER BALL
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(dispBallX, dispBallY, BALL_RADIUS, 0, Math.PI * 2);
  ctx.fill();

  // Ball dark segments pattern (Futsal mini hexagons)
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(dispBallX, dispBallY, BALL_RADIUS, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#1a1a1a";
  // Draw inner star patterns
  ctx.beginPath();
  ctx.moveTo(dispBallX, dispBallY);
  ctx.lineTo(dispBallX - 4, dispBallY - 4);
  ctx.moveTo(dispBallX, dispBallY);
  ctx.lineTo(dispBallX + 4, dispBallY - 4);
  ctx.moveTo(dispBallX, dispBallY);
  ctx.lineTo(dispBallX, dispBallY + 5);
  ctx.stroke();

  if (threeInitialized) {
    updateThreePositions();
    renderer.render(scene, camera);
  }
}


// --- 9. TOUCH / MOBILE JOYSTICK CONTROLLER EMULATION ---
function initTouchControls() {
  const joystickContainer = document.getElementById("touch-joystick");
  const knob = document.getElementById("joystick-knob");
  
  if (!joystickContainer) return;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  const maxRadius = 40;

  const startDrag = (clientX, clientY) => {
    isDragging = true;
    const rect = joystickContainer.getBoundingClientRect();
    startX = rect.left + rect.width / 2;
    startY = rect.top + rect.height / 2;
    
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  };

  const moveDrag = (clientX, clientY) => {
    if (!isDragging) return;
    const dx = clientX - startX;
    const dy = clientY - startY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    let angle = Math.atan2(dy, dx);
    let moveX = Math.cos(angle);
    let moveY = Math.sin(angle);

    const finalDist = Math.min(dist, maxRadius);
    const knobX = Math.cos(angle) * finalDist;
    const knobY = Math.sin(angle) * finalDist;

    knob.style.transform = `translate(${knobX}px, ${knobY}px)`;
    touchDirection = { x: moveX, y: moveY };
  };

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    knob.style.transform = "translate(0, 0)";
    touchDirection = { x: 0, y: 0 };
  };

  joystickContainer.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    startDrag(touch.clientX, touch.clientY);
  }, { passive: true });

  window.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    moveDrag(touch.clientX, touch.clientY);
  }, { passive: true });

  window.addEventListener("touchend", endDrag, { passive: true });

  joystickContainer.addEventListener("mousedown", (e) => {
    startDrag(e.clientX, e.clientY);
  });

  window.addEventListener("mousemove", (e) => {
    if (isDragging) {
      moveDrag(e.clientX, e.clientY);
    }
  });

  window.addEventListener("mouseup", endDrag);

  // Helper utility to bind actions to both touch and mouse clicks safely
  const bindAction = (buttonId, startCallback, endCallback) => {
    const btn = document.getElementById(buttonId);
    if (!btn) return;

    const onStart = (e) => {
      e.preventDefault();
      startCallback();
      btn.classList.add("active");
    };

    const onEnd = (e) => {
      if (e) e.preventDefault();
      endCallback();
      btn.classList.remove("active");
    };

    btn.addEventListener("touchstart", onStart, { passive: false });
    btn.addEventListener("touchend", onEnd, { passive: false });
    btn.addEventListener("mousedown", onStart);
    btn.addEventListener("mouseup", onEnd);
    btn.addEventListener("mouseleave", onEnd);
  };

  // Bind the 4-way D-Pad controls
  bindAction("touch-dpad-up", 
    () => { dpadPressed.up = true; }, 
    () => { dpadPressed.up = false; }
  );
  bindAction("touch-dpad-down", 
    () => { dpadPressed.down = true; }, 
    () => { dpadPressed.down = false; }
  );
  bindAction("touch-dpad-left", 
    () => { dpadPressed.left = true; }, 
    () => { dpadPressed.left = false; }
  );
  bindAction("touch-dpad-right", 
    () => { dpadPressed.right = true; }, 
    () => { dpadPressed.right = false; }
  );

  // Action buttons
  bindAction("touch-btn-shoot",
    () => {
      shootTriggered = true;
      if (gameMode === "bot" && ball.possessor && ball.possessor.id === homeActiveId) {
        shootBall(players[homeActiveId]);
      }
    },
    () => {
      shootTriggered = false;
    }
  );

  bindAction("touch-btn-switch",
    () => {
      switchTriggered = true;
      if (gameMode === "bot") {
        switchActivePlayer("home");
      }
    },
    () => {
      switchTriggered = false;
    }
  );

  document.getElementById("mobile-controls").style.display = "flex";
}

// --- 10. THREE.JS 3D LAYOUT SYSTEM ---
function initThree() {
  const container = document.querySelector(".canvas-wrapper");
  if (!container) return;

  // Create Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color("#0c111d"); // Premium stadium color theme

  // Camera setup
  camera = new THREE.PerspectiveCamera(48, PITCH_WIDTH / PITCH_HEIGHT, 10, 2000);
  camera.up.set(0, 0, 1); // Z is altitude normalized upright vector
  camera.position.set(PITCH_WIDTH / 2, -180, 500);
  camera.lookAt(new THREE.Vector3(PITCH_WIDTH / 2, PITCH_HEIGHT / 2 - 20, 0));

  // WebGL Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(PITCH_WIDTH, PITCH_HEIGHT);
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.id = "futsalThreeCanvas";

  // Hide 2D canvas dynamically, keep drawing into it in-memory
  if (canvas) {
    canvas.style.display = "none";
  }

  // Clean former canvas instances
  const existing = document.getElementById("futsalThreeCanvas");
  if (existing) existing.remove();

  container.insertBefore(renderer.domElement, container.firstChild);

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 0.55);
  dirLight.position.set(PITCH_WIDTH / 2, 0, 400);
  scene.add(dirLight);

  // Field Surface from flat 2D projection
  const groundGeo = new THREE.PlaneGeometry(PITCH_WIDTH, PITCH_HEIGHT);
  const canvasTexture = new THREE.CanvasTexture(canvas);
  canvasTexture.colorspace = THREE.SRGBColorSpace;
  const groundMat = new THREE.MeshBasicMaterial({ map: canvasTexture });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.position.set(PITCH_WIDTH / 2, PITCH_HEIGHT / 2, 0);
  scene.add(groundMesh);

  // Complete explicit goal frames
  create3DGoalposts();

  // Draw Players & Ball
  rebuildPlayerMeshes();
  setup3DBall();

  threeInitialized = true;
}

function create3DGoalposts() {
  const postMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 80 });
  const netMaterial = new THREE.MeshBasicMaterial({
    color: 0x94a3b8,
    wireframe: true,
    transparent: true,
    opacity: 0.15
  });

  // Goal cylinder height geometry
  const barGeo = new THREE.CylinderGeometry(3.5, 3.5, 120, 10);
  const postGeo = new THREE.CylinderGeometry(3.5, 3.5, 60, 10);
  postGeo.rotateX(Math.PI / 2);

  // LEFT GOAL
  const lPost1 = new THREE.Mesh(postGeo, postMaterial);
  lPost1.position.set(0, 220, 30);
  scene.add(lPost1);

  const lPost2 = new THREE.Mesh(postGeo, postMaterial);
  lPost2.position.set(0, 340, 30);
  scene.add(lPost2);

  const lCrossbar = new THREE.Mesh(barGeo, postMaterial);
  lCrossbar.position.set(0, 280, 60);
  scene.add(lCrossbar);

  const lNetGeo = new THREE.BoxGeometry(20, 120, 60);
  const lNet = new THREE.Mesh(lNetGeo, netMaterial);
  lNet.position.set(-10, 280, 30);
  scene.add(lNet);

  // RIGHT GOAL
  const rPost1 = new THREE.Mesh(postGeo, postMaterial);
  rPost1.position.set(PITCH_WIDTH, 220, 30);
  scene.add(rPost1);

  const rPost2 = new THREE.Mesh(postGeo, postMaterial);
  rPost2.position.set(PITCH_WIDTH, 340, 30);
  scene.add(rPost2);

  const rCrossbar = new THREE.Mesh(barGeo, postMaterial);
  rCrossbar.position.set(PITCH_WIDTH, 280, 60);
  scene.add(rCrossbar);

  const rNetGeo = new THREE.BoxGeometry(20, 120, 60);
  const rNet = new THREE.Mesh(rNetGeo, netMaterial);
  rNet.position.set(PITCH_WIDTH + 10, 280, 30);
  scene.add(rNet);
}

function rebuildPlayerMeshes() {
  playerMeshes.forEach(m => scene.remove(m.group));
  playerMeshes = [];

  players.forEach(p => {
    const group = new THREE.Group();

    // Body cylinder
    const bodyColor = p.color || "#ffffff";
    const bodyMat = new THREE.MeshPhongMaterial({ color: bodyColor, shininess: 40 });
    const bodyGeo = new THREE.CylinderGeometry(PLAYER_RADIUS, PLAYER_RADIUS * 0.9, 28, 16);
    bodyGeo.rotateX(Math.PI / 2);
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.set(0, 0, 14);
    group.add(bodyMesh);

    // Head sphere
    const skinMat = new THREE.MeshPhongMaterial({ color: "#fcd34d" }); // yellow-orange skin vibe
    const headGeo = new THREE.SphereGeometry(PLAYER_RADIUS * 0.65, 12, 12);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.position.set(0, 0, 32);
    group.add(headMesh);

    // Dynamic selection ring below feet
    const ringGeo = new THREE.RingGeometry(PLAYER_RADIUS + 4, PLAYER_RADIUS + 8, 16);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd60a, side: THREE.DoubleSide });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 0, 0.6);
    ringMesh.visible = false;
    group.add(ringMesh);

    // Dynamic sprite text showing player shirt number
    const canvasText = document.createElement("canvas");
    canvasText.width = 64;
    canvasText.height = 64;
    const ctxText = canvasText.getContext("2d");
    ctxText.fillStyle = "rgba(0,0,0,0)";
    ctxText.fillRect(0,0,64,64);
    ctxText.fillStyle = "#ffffff";
    ctxText.strokeStyle = "#000000";
    ctxText.lineWidth = 4;
    ctxText.font = "bold 26px sans-serif";
    ctxText.textAlign = "center";
    ctxText.textBaseline = "middle";
    ctxText.strokeText(p.num, 32, 28);
    ctxText.fillText(p.num, 32, 28);

    const texture = new THREE.CanvasTexture(canvasText);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.set(0, 0, 48); // Float high
    sprite.scale.set(40, 40, 1);
    group.add(sprite);

    scene.add(group);
    playerMeshes.push({
      playerRef: p,
      group: group,
      ringMesh: ringMesh
    });
  });
}

function setup3DBall() {
  if (ballMesh) scene.remove(ballMesh);
  if (ballShadowMesh) scene.remove(ballShadowMesh);

  const ballGeo = new THREE.SphereGeometry(BALL_RADIUS * 1.5, 16, 16);
  const ballMat = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 80 });
  ballMesh = new THREE.Mesh(ballGeo, ballMat);
  scene.add(ballMesh);

  // Flat circle on turf representing ball shadow
  const shadowGeo = new THREE.RingGeometry(0, BALL_RADIUS, 16);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide
  });
  ballShadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  scene.add(ballShadowMesh);
}

let ballZ = 0;
let ballVz = 0;

function updateThreePositions() {
  // Flag field texture refresh to paint 2D canvas details (boundary lines etc.) to 3D plane
  const ground = scene.children.find(c => c.geometry && c.geometry.type === "PlaneGeometry" && c.position.x !== 0);
  if (ground && ground.material.map) {
    ground.material.map.needsUpdate = true;
  }

  // 1. Players
  playerMeshes.forEach(m => {
    const p = m.playerRef;
    m.group.position.set(p.x, p.y, 0);

    // Orientation
    const angle = Math.atan2(p.ly, p.lx);
    m.group.rotation.z = angle;

    // Check indicator highlight ring visibility
    const isClientFlipped = (gameMode === "online" && onlineRole === "client");
    const isThisMeActive = (p.team === "home" && p.id === homeActiveId && !isClientFlipped) ||
                           (p.team === "away" && p.id === awayActiveId && isClientFlipped);

    if (isThisMeActive && currentPhase === "playing") {
      m.ringMesh.visible = true;
    } else {
      m.ringMesh.visible = false;
    }
  });

  // 2. Ball with high flight arc logic
  if (shootTriggered && ball.possessor === null && ballZ === 0) {
    ballVz = 6.5;
  }

  if (ballZ > 0 || ballVz !== 0) {
    ballZ += ballVz;
    ballVz -= 0.35; // visual ball flight gravity

    if (ballZ <= 0) {
      ballZ = 0;
      ballVz = -ballVz * 0.45; // bounce coeff
      if (Math.abs(ballVz) < 1.0) ballVz = 0;
    }
  }

  ballMesh.position.set(ball.x, ball.y, ballZ + BALL_RADIUS);
  ballMesh.rotation.y += ball.vx * 0.05;
  ballMesh.rotation.x -= ball.vy * 0.05;

  // Ball shadow positioning
  ballShadowMesh.position.set(ball.x, ball.y, 0.4);
  const shadowSize = Math.max(0.12, 1 - (ballZ * 0.015));
  ballShadowMesh.scale.set(shadowSize, shadowSize, 1);
  ballShadowMesh.material.opacity = Math.max(0.04, 0.35 - (ballZ * 0.005));
}

// --- 11. TOURNAMENT DATA AND STATE ENGINE ---
const TROPHY_IMAGES = {
  'world_cup':         'images/world_cup.jpg',
  'euro':              'images/euro.jpg',
  'copa_america':      'images/copa_america.jpg',
  'asian_cup':         'images/asian_cup.jpg',
  'nations_league':    'images/nations_league.jpg',
  'caf_cup':           'images/caf_cup.jpg',
  'champions_league':  'images/champions_league.jpg',
  'europa_league':     'images/europa_league.jpg',
  'club_world_cup':    'images/club_world_cup.jpg',
  'uzbek_superliga':   'images/uzbek_superliga.jpg'
};

const EM_FALLBACK = {
  'world_cup': '🏆',
  'club_world_cup': '🏆',
  'euro': '🏅',
  'nations_league': '🏅',
  'copa_america': '🌎',
  'asian_cup': '🌏',
  'caf_cup': '🌍',
  'champions_league': '⭐',
  'europa_league': '🥈',
  'uzbek_superliga': '🇺🇿'
};

const TOURNAMENTS = [
  { id: 'world_cup', name: "Jahon Chempionati", icon: "🏆", type: "national", size: 8, desc: "Dunyodagi liganing eng nufuzli milliy turniri.", accent: "#74acdf" },
  { id: 'euro', name: "Yevropa Chempionati (EURO)", icon: "🏅", type: "national", size: 8, desc: "Yevropa qit'asining eng sara jamoalari kurashi.", accent: "#0053a0" },
  { id: 'copa_america', name: "Copa América", icon: "🌎", type: "national", size: 8, desc: "Janubiy Amerikaning ehtirosli va shiddatli turniri.", accent: "#00a650" },
  { id: 'asian_cup', name: "Osiyo Kubogi", icon: "🌏", type: "national", size: 8, desc: "Osiyo qit'asining eng nufuzli milliy turniri.", accent: "#ffd200" },
  { id: 'nations_league', name: "UEFA Millatlar Ligasi", icon: "🏅", type: "national", size: 4, desc: "Milliy terma jamoalar uchun elita Yevropa ligasi.", accent: "#e30613" },
  { id: 'caf_cup', name: "Afrika Millatlar Kubogi", icon: "🌍", type: "national", size: 8, desc: "Afrika qit'asining daxshatli kubogi.", accent: "#008751" },
  { id: 'champions_league', name: "UEFA Chempionlar Ligasi", icon: "⭐", type: "club", size: 8, desc: "Yevropaning eng kuchli va mashhur klublari bahsi.", accent: "#001e62" },
  { id: 'europa_league', name: "UEFA Yevropa Ligasi", icon: "🥈", type: "club", size: 8, desc: "Kuchli klublar to'qnashadigan ikkinchi darajali kubok.", accent: "#f58220" },
  { id: 'club_world_cup', name: "Klublar o'rtasida JCh", icon: "🏆", type: "club", size: 8, desc: "Qit'alar chempioni bo'lgan elita klublar bellashuvi.", accent: "#cb3524" },
  { id: 'uzbek_superliga', name: "O'zbekiston Superligasi", icon: "🇺🇿", type: "club", size: 8, desc: "O'zbek futbolining eng qaynoq va mahalliy ligasi.", accent: "#0099b5" }
];

let isTournamentMode = false;
let currentTournament = null;
let selectedTournamentTeam = null;

let tournamentState = {
  stage: "Quarter-Finals", // Quarter-Finals, Semi-Finals, Final
  teams: [],
  fixtures: {
    "Quarter-Finals": [],
    "Semi-Finals": [],
    "Final": []
  },
  opponent: null,
  userTeam: null,
  stats: {
    matches: 0,
    wins: 0,
    goals: 0
  }
};

function showTournaments() {
  isTournamentMode = true;
  showScreen("tournamentScreen");
  const grid = document.getElementById("tournamentGrid");
  if (!grid) return;
  grid.innerHTML = "";

  TOURNAMENTS.forEach(t => {
    const card = document.createElement("div");
    card.className = "tournament-card rounded-2xl p-6 border flex flex-col justify-between h-[250px]";
    card.style.color = t.accent;

    card.innerHTML = `
      <div>
        <div class="flex justify-between items-start">
          <span class="text-4xl">${t.icon}</span>
          <span class="text-xs font-mono uppercase tracking-widest bg-white/5 py-1 px-2.5 rounded-full text-white/60">${t.type.toUpperCase()}</span>
        </div>
        <h3 class="text-xl font-bold font-display text-white mt-4">${t.name}</h3>
        <p class="text-xs text-neutral-400 mt-2 line-clamp-3">${t.desc}</p>
      </div>
      <div>
        <button class="neon-button w-full text-xs font-bold py-2.5" style="border-color: ${t.accent}; color: ${t.accent}" onclick="selectTournament('${t.id}')">
          TANLASH ◀
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

window.showTournaments = showTournaments;

window.selectTournament = function(id) {
  currentTournament = TOURNAMENTS.find(t => t.id === id);
  if (!currentTournament) return;

  selectedTournamentTeam = null; // reset
  const startBtn = document.getElementById("btn-start-tournament");
  if (startBtn) {
    startBtn.disabled = true;
    startBtn.classList.add("opacity-50", "cursor-not-allowed");
    startBtn.classList.remove("animate-pulseGlow", "neon-button-purple");
  }

  showScreen("tournamentTeamScreen");
  renderTournamentTeams("");

  const searchInput = document.getElementById("tournament-team-search");
  if (searchInput) {
    searchInput.value = "";
    searchInput.oninput = (e) => {
      renderTournamentTeams(e.target.value.toLowerCase());
    };
  }
};

function renderTournamentTeams(query) {
  const grid = document.getElementById("tournamentTeamsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  let pool = currentTournament.type === "national" ? NATIONAL_TEAMS : CLUBS;

  if (query) {
    pool = pool.filter(t => t.name.toLowerCase().includes(query) || t.short.toLowerCase().includes(query));
  }

  if (currentTournament.id === "uzbek_superliga") {
    // Put Uzbek clubs first
    const uzbShorts = ["UZB", "PAK", "NAS", "NAV", "NEF", "BUN", "AGM", "AND"];
    pool = [...pool].sort((a, b) => {
      const aIsUzb = uzbShorts.includes(a.short);
      const bIsUzb = uzbShorts.includes(b.short);
      if (aIsUzb && !bIsUzb) return -1;
      if (!aIsUzb && bIsUzb) return 1;
      return a.name.localeCompare(b.name);
    });
  }

  pool.forEach(t => {
    const isSelected = selectedTournamentTeam && selectedTournamentTeam.short === t.short;
    const item = document.createElement("div");
    item.className = `glass-card p-4 rounded-xl cursor-pointer border text-center transition-all ${
      isSelected ? "border-purple-500 bg-purple-500/10 scale-[1.03]" : "border-neutral-800 hover:border-neutral-700"
    }`;

    item.innerHTML = `
      <div class="w-10 h-10 rounded-full mx-auto flex items-center justify-center font-bold text-black text-sm" style="background-color: ${t.color}">
        ${t.short}
      </div>
      <div class="text-sm font-semibold text-white mt-3 truncate">${t.name}</div>
    `;

    item.onclick = () => {
      selectedTournamentTeam = t;
      renderTournamentTeams(query);

      const startBtn = document.getElementById("btn-start-tournament");
      if (startBtn) {
        startBtn.disabled = false;
        startBtn.classList.remove("opacity-50", "cursor-not-allowed");
        startBtn.classList.add("animate-pulseGlow", "neon-button-purple");
      }
    };
    grid.appendChild(item);
  });
}

function handleTournamentMatchResult(homeS, awayS) {
  const backBtn = document.getElementById("backToTournamentBtn");
  const rematchBtn = document.getElementById("btn-rematch");
  const homeBtn = document.getElementById("btn-results-home");
  const winnerBanner = document.getElementById("winner-banner");

  if (homeS > awayS) {
    // User won!
    if (backBtn) backBtn.style.display = "block";
    if (rematchBtn) rematchBtn.style.display = "none";
    if (homeBtn) homeBtn.style.display = "none";

    const currentRoundFixtures = tournamentState.fixtures[tournamentState.stage];
    const userFixture = currentRoundFixtures.find(f =>
      (f.home.short === tournamentState.userTeam.short || f.away.short === tournamentState.userTeam.short) && f.winner === null
    );

    if (userFixture) {
      userFixture.homeScore = homeS;
      userFixture.awayScore = awayS;
      userFixture.winner = tournamentState.userTeam;

      tournamentState.stats.matches++;
      tournamentState.stats.wins++;
      tournamentState.stats.goals += homeS;
    }
  } else {
    // User lost or drew! Safe guard to play again
    if (backBtn) backBtn.style.display = "none";
    if (rematchBtn) rematchBtn.style.display = "block";
    if (homeBtn) homeBtn.style.display = "block";

    if (winnerBanner) {
      winnerBanner.textContent = "😔 MAG'LUBIYAT! TURNIRDA QOLISH UCHUN QAYTADAN O'YNASHINGIZ TAVSIYA ETILADI.";
      winnerBanner.style.borderColor = "#ef4444";
      winnerBanner.style.color = "#ef4444";
    }
  }
}

function renderTournamentHub() {
  document.getElementById("hubTitle").textContent = currentTournament.name.toUpperCase();
  document.getElementById("hubSubtitle").textContent = `Sizning jamoa: ${tournamentState.userTeam.name} (${tournamentState.userTeam.short})`;

  const stagePill = document.getElementById("hubStagePill");
  const stageText = {
    "Quarter-Finals": "Chorak final",
    "Semi-Finals": "Yarim final",
    "Final": "Final"
  }[tournamentState.stage] || "Kubok G'olibi!";
  stagePill.textContent = stageText.toUpperCase();

  // Show proper UI blocks
  document.getElementById("groupStageView").style.display = "none";
  const knockoutView = document.getElementById("knockoutView");
  knockoutView.classList.remove("hidden");
  knockoutView.style.display = "block";

  // Render stats
  document.getElementById("statMatches").textContent = tournamentState.stats.matches;
  document.getElementById("statWins").textContent = tournamentState.stats.wins;
  document.getElementById("statGoals").textContent = tournamentState.stats.goals;

  // Build Knockout match tree bracket UI
  const kContainer = document.getElementById("knockoutContainer");
  kContainer.innerHTML = "";

  const rounds = ["Quarter-Finals", "Semi-Finals", "Final"];
  const roundLabels = {
    "Quarter-Finals": "⚔️ Chorak Final (Quarter-Finals)",
    "Semi-Finals": "🔥 Yarim Final (Semi-Finals)",
    "Final": "👑 KATTA FINAL"
  };

  rounds.forEach(round => {
    const fList = tournamentState.fixtures[round] || [];
    if (fList.length === 0) return;

    const rDiv = document.createElement("div");
    rDiv.className = "mb-6";
    rDiv.innerHTML = `<h4 class="text-xs font-bold text-neutral-400 mb-3 uppercase tracking-wider">${roundLabels[round]}</h4>`;

    const mGrid = document.createElement("div");
    mGrid.className = "grid grid-cols-1 sm:grid-cols-2 gap-4";

    fList.forEach(f => {
      const mDiv = document.createElement("div");

      const isUserMatch = f.home.short === tournamentState.userTeam.short || f.away.short === tournamentState.userTeam.short;
      const isCurrentActive = isUserMatch && tournamentState.stage === round && f.winner === null;

      mDiv.className = `bracket-match ${isCurrentActive ? "active-match border-purple-500/50 block scale-[1.01]" : ""}`;

      const homeWin = f.winner && f.winner.short === f.home.short;
      const awayWin = f.winner && f.winner.short === f.away.short;
      const hScore = f.homeScore !== null ? f.homeScore : "-";
      const aScore = f.awayScore !== null ? f.awayScore : "-";

      mDiv.innerHTML = `
        <div class="bracket-team-row mb-1">
          <div class="bracket-team-name ${homeWin ? "winner text-yellow-300 font-bold" : ""}">
            <span class="w-3.5 h-3.5 rounded-full inline-block" style="background-color: ${f.home.color}"></span>
            <span>${f.home.name}</span>
            ${f.home.short === tournamentState.userTeam.short ? '<span class="text-[9px] bg-purple-500/20 text-purple-400 px-1 rounded ml-1 font-bold">Siz</span>' : ''}
          </div>
          <span class="bracket-team-score ${homeWin ? "winner text-yellow-300" : "text-neutral-400"}">${hScore}</span>
        </div>
        <div class="bracket-team-row">
          <div class="bracket-team-name ${awayWin ? "winner text-yellow-300 font-bold" : ""}">
            <span class="w-3.5 h-3.5 rounded-full inline-block" style="background-color: ${f.away.color}"></span>
            <span>${f.away.name}</span>
            ${f.away.short === tournamentState.userTeam.short ? '<span class="text-[9px] bg-purple-500/20 text-purple-400 px-1 rounded ml-1 font-bold">Siz</span>' : ''}
          </div>
          <span class="bracket-team-score ${awayWin ? "winner text-yellow-300" : "text-neutral-400"}">${aScore}</span>
        </div>
      `;
      mGrid.appendChild(mDiv);
    });

    rDiv.appendChild(mGrid);
    kContainer.appendChild(rDiv);
  });

  // Highlight next match
  const currentRoundFixtures = tournamentState.fixtures[tournamentState.stage];
  const userFixture = currentRoundFixtures.find(f =>
    (f.home.short === tournamentState.userTeam.short || f.away.short === tournamentState.userTeam.short) && f.winner === null
  );

  if (userFixture) {
    const opp = userFixture.home.short === tournamentState.userTeam.short ? userFixture.away : userFixture.home;
    tournamentState.opponent = opp;

    const nextMatchContainer = document.getElementById("nextMatchTeams");
    nextMatchContainer.innerHTML = `
      <div class="text-center w-[120px]">
        <div class="w-14 h-14 rounded-full mx-auto flex items-center justify-center font-bold text-black shadow-lg" style="background-color: ${tournamentState.userTeam.color}">
          ${tournamentState.userTeam.short}
        </div>
        <div class="text-xs font-semibold text-white mt-2 truncate">${tournamentState.userTeam.name}</div>
      </div>
      <div class="text-2xl font-black text-neutral-500 px-2">VS</div>
      <div class="text-center w-[120px]">
        <div class="w-14 h-14 rounded-full mx-auto flex items-center justify-center font-bold text-black shadow-lg" style="background-color: ${opp.color}">
          ${opp.short}
        </div>
        <div class="text-xs font-semibold text-white mt-2 truncate">${opp.name}</div>
      </div>
    `;
  }
}

function advanceTournamentStage() {
  const currentStage = tournamentState.stage;
  const fixtures = tournamentState.fixtures[currentStage];

  // Simulated results of match actions
  fixtures.forEach(f => {
    if (f.winner === null) {
      // simulate realistic scores
      const hScore = Math.floor(Math.random() * 4);
      const aScore = Math.floor(Math.random() * 3);
      f.homeScore = hScore;
      f.awayScore = aScore;
      if (hScore >= aScore) f.winner = f.home;
      else f.winner = f.away;
    }
  });

  const winners = fixtures.map(f => f.winner);

  if (currentStage === "Quarter-Finals") {
    const sfFixtures = [
      { home: winners[0], away: winners[1], homeScore: null, awayScore: null, winner: null },
      { home: winners[2], away: winners[3], homeScore: null, awayScore: null, winner: null }
    ];
    tournamentState.fixtures["Semi-Finals"] = sfFixtures;
    tournamentState.stage = "Semi-Finals";

    showScreen("tournamentHubScreen");
    renderTournamentHub();
  }
  else if (currentStage === "Semi-Finals") {
    const finalFixtures = [
      { home: winners[0], away: winners[1], homeScore: null, awayScore: null, winner: null }
    ];
    tournamentState.fixtures["Final"] = finalFixtures;
    tournamentState.stage = "Final";

    showScreen("tournamentHubScreen");
    renderTournamentHub();
  }
  else if (currentStage === "Final") {
    showTrophyScreen();
  }
}

function showTrophyScreen() {
  showScreen("trophyScreen");
  playSound("goal"); // play celebratory melody

  // Reward high championship bonus XP
  if (typeof window.awardUserXp === "function") {
    window.awardUserXp(350, "CUP CHAMPION! Barcha bosqichlar yakuniy g'olibi (+350 XP) 🏆");
  }

  const userTeam = tournamentState.userTeam;
  const tournamentName = currentTournament.name;

  const trophyImg = document.getElementById("trophyImage");
  const fallbackEmoji = document.getElementById("trophyEmoji");

  const imgUrl = TROPHY_IMAGES[currentTournament.id];
  if (imgUrl) {
    trophyImg.src = imgUrl;
    trophyImg.style.display = "block";
    fallbackEmoji.style.display = "none";
  } else {
    trophyImg.style.display = "none";
    fallbackEmoji.style.display = "block";
    fallbackEmoji.textContent = EM_FALLBACK[currentTournament.id] || "🏆";
  }

  document.getElementById("trophyTeamName").textContent = userTeam.name.toUpperCase();
  const colorStrip = document.getElementById("trophyTeamColor");
  if (colorStrip) colorStrip.style.backgroundColor = userTeam.color;
  document.getElementById("trophyTournamentName").textContent = tournamentName;

  document.getElementById("podium1Name").textContent = userTeam.name;

  const finalMatches = tournamentState.fixtures["Final"];
  const finalMatch = finalMatches[0];
  const runnerUp = finalMatch.home.short === userTeam.short ? finalMatch.away : finalMatch.home;
  document.getElementById("podium2Name").textContent = runnerUp.name;

  const sfMatches = tournamentState.fixtures["Semi-Finals"];
  const sfLosers = [];
  sfMatches.forEach(f => {
    if (f.winner.short !== f.home.short) sfLosers.push(f.home);
    else sfLosers.push(f.away);
  });
  const thirdPlace = sfLosers[Math.floor(Math.random() * sfLosers.length)] || finalMatch.away;
  document.getElementById("podium3Name").textContent = thirdPlace.name;

  document.getElementById("tsMatches").textContent = tournamentState.stats.matches;
  document.getElementById("tsWins").textContent = tournamentState.stats.wins;
  document.getElementById("tsGoals").textContent = tournamentState.stats.goals;

  triggerConfetti();
}

function triggerConfetti() {
  const container = document.getElementById("confettiContainer");
  if (!container) return;
  container.innerHTML = "";

  const colors = ["#ffd60a", "#00d96a", "#74acdf", "#ef4444", "#a855f7", "#ec4899", "#ffffff"];
  for (let i = 0; i < 110; i++) {
    const p = document.createElement("div");
    p.className = "confetti-particle";
    p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    p.style.left = Math.random() * 100 + "%";
    p.style.top = -Math.random() * 20 + "px";

    const size = Math.random() * 6 + 6;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";

    p.style.animationDuration = Math.random() * 3 + 2.5 + "s";
    p.style.animationDelay = Math.random() * 3 + "s";

    container.appendChild(p);
  }
}

// =========================================================================
// 📱 TELEGRAM MINI APP INTEGRATION, DURATIONS & LIVE LEADERBOARDS
// =========================================================================

window.matchDurationSeconds = parseInt(localStorage.getItem("futsal_match_duration")) || 120;

// User session storage
let userXp = parseInt(localStorage.getItem("futsat_pro_xp"));
if (isNaN(userXp)) userXp = 120; // starter XP

let userUsername = localStorage.getItem("futsat_pro_username") || "";
let isTelegramWebApp = false;

// Initialize TG Webapp
try {
  const tg = window.Telegram?.WebApp;
  if (tg) {
    tg.ready();
    tg.expand();
    isTelegramWebApp = true;
    const tgUser = tg.initDataUnsafe?.user;
    if (tgUser) {
      userUsername = tgUser.username ? ("@" + tgUser.username) : (tgUser.first_name || "Telegram_PRO");
      localStorage.setItem("futsat_pro_username", userUsername);
    }
  }
} catch (e) {
  console.log("Not in Telegram WebApp context yet (falling back perfectly to local storage)", e);
}

// Generate fallback username
if (!userUsername) {
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  userUsername = "Guest_" + randomSuffix;
  localStorage.setItem("futsat_pro_username", userUsername);
}

// Global leaderboard seeding
let officialLeaderboard = JSON.parse(localStorage.getItem("futsal_pro_leaderboard"));
if (!officialLeaderboard) {
  officialLeaderboard = [
    { username: "@Uz_Sniper", xp: 3400, isSelf: false },
    { username: "@Sher_Futzal", xp: 2450, isSelf: false },
    { username: "@Aka_Cristiano", xp: 1900, isSelf: false },
    { username: "@MessiUz", xp: 1250, isSelf: false },
    { username: "@Umid_Goal", xp: 750, isSelf: false }
  ];
  localStorage.setItem("futsal_pro_leaderboard", JSON.stringify(officialLeaderboard));
}

// Update Match Duration
window.setMatchDuration = function(seconds) {
  window.matchDurationSeconds = seconds;
  localStorage.setItem("futsal_match_duration", seconds.toString());
  
  // Highlight chosen pill
  document.querySelectorAll(".duration-btn").forEach(btn => {
    btn.classList.remove("active", "border-emerald-500", "bg-emerald-500/10", "text-emerald-400");
    btn.classList.add("border-neutral-800", "text-neutral-400");
  });

  const activeBtn = document.getElementById("duration-" + seconds);
  if (activeBtn) {
    activeBtn.classList.add("active", "border-emerald-500", "bg-emerald-500/10", "text-emerald-400");
    activeBtn.classList.remove("border-neutral-800", "text-neutral-400");
  }

  // Update badge display
  const badge = document.getElementById("selected-duration-badge");
  if (badge) {
    const mins = seconds / 60;
    badge.textContent = `${mins} daqiqa`;
  }
};

// Edit guest profile nickname
window.editGuestNickname = function() {
  if (isTelegramWebApp) {
    showXpToast("ℹ️ Telegram foydalanuvchisi o'zgartirilmaydi.");
    return;
  }
  const currentNick = localStorage.getItem("futsat_pro_username") || userUsername;
  const newName = prompt("Yangi taxallusingizni kiriting:", currentNick);
  if (newName && newName.trim().length >= 3) {
    const cleaned = newName.trim().replace(/\s+/g, "_");
    userUsername = cleaned.startsWith("@") ? cleaned : "@" + cleaned;
    localStorage.setItem("futsat_pro_username", userUsername);
    showXpToast("✅ Taxallus muvaffaqiyatli o'zgartirildi!");
    renderHomeProfileModule();
  }
};

// Calculate and render current User profile & leveling
function renderHomeProfileModule() {
  const level = Math.floor(userXp / 500) + 1;
  const currentXpInLevel = userXp % 500;
  const xpOfRequired = 500;
  const ratioPercent = Math.min(100, Math.floor((currentXpInLevel / xpOfRequired) * 100));

  // Update DOM pieces
  const nickSpan = document.getElementById("player-username");
  if (nickSpan) nickSpan.textContent = userUsername;

  const xpNumSpan = document.getElementById("player-total-xp");
  if (xpNumSpan) xpNumSpan.textContent = `${userXp.toLocaleString()} XP`;

  const ratSpan = document.getElementById("xp-ratio");
  if (ratSpan) ratSpan.textContent = `${currentXpInLevel} / ${xpOfRequired} XP`;

  const bar = document.getElementById("xp-progress-bar");
  if (bar) bar.style.width = `${ratioPercent}%`;

  const lvlBadge = document.getElementById("user-level-badge");
  if (lvlBadge) lvlBadge.textContent = level.toString();

  const statusLabel = document.getElementById("player-status");
  if (statusLabel) {
    if (isTelegramWebApp) {
      statusLabel.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Telegramda Faol`;
      statusLabel.className = "text-[11px] text-[#00d96a] font-medium tracking-wide flex items-center gap-1.5 uppercase";
    } else {
      statusLabel.innerHTML = `<span class="w-2 h-2 rounded-full bg-yellow-400 animate-ping"></span> Guest (Sinov Rejimi)`;
      statusLabel.className = "text-[11px] text-[#ffd60a] font-medium tracking-wide flex items-center gap-1.5 uppercase";
    }
  }

  // Set avatar letter monogram
  const avatar = document.getElementById("user-avatar");
  if (avatar) {
    const rawNick = userUsername.replace("@", "").trim();
    avatar.textContent = (rawNick.charAt(0) || "F").toUpperCase();
  }

  // Update Level title text
  const levelTitle = document.getElementById("level-title");
  if (levelTitle) {
    let leagueText = "Novda Ligasi (Rookie)";
    if (level >= 8) leagueText = "Chempionlar Ligasi (Master)";
    else if (level >= 5) leagueText = "Professional Liga (Pro)";
    else if (level >= 3) leagueText = "Tajribali Liga (Veteran)";
    levelTitle.textContent = `${leagueText} • LVL ${level}`;
  }

  // Re-load and render dynamic leaderboards
  renderLiveLeaderboard();
}

// Build, Sort, Persist, and Render rating lists globally
window.fetchAndDisplayLeaderboard = function() {
  const container = document.getElementById("leaderboard-items");
  if (!container) return [];

  // 1. Fetch current leaderboard from persistence
  let board = null;
  try {
    board = JSON.parse(localStorage.getItem("futsal_pro_leaderboard"));
  } catch(e) {
    console.error(e);
  }
  if (!board || !Array.isArray(board)) {
    board = [
      { username: "@Uz_Sniper", xp: 3400, isSelf: false },
      { username: "@Sher_Futzal", xp: 2450, isSelf: false },
      { username: "@Aka_Cristiano", xp: 1900, isSelf: false },
      { username: "@MessiUz", xp: 1250, isSelf: false },
      { username: "@Umid_Goal", xp: 750, isSelf: false }
    ];
  }

  // 2. Clear old self reference names to avoid duplicates, find/upsert user record
  board = board.filter(item => !item.isSelf && item.username !== userUsername);
  board.push({ username: userUsername, xp: userXp, isSelf: true });

  // 3. Sort descending based on total XP
  board.sort((a, b) => b.xp - a.xp);

  // 4. Persist updated leaderboard so decreases/increases track perfectly across sessions
  localStorage.setItem("futsal_pro_leaderboard", JSON.stringify(board));
  officialLeaderboard = board;

  // 5. Update UI DOM for Top 5 Players
  container.innerHTML = "";
  const top5 = board.slice(0, 5);
  top5.forEach((player, index) => {
    const isUser = player.isSelf || player.username === userUsername;
    const rankNum = index + 1;
    let rankBadge = "";
    if (rankNum === 1) rankBadge = "🥇";
    else if (rankNum === 2) rankBadge = "🥈";
    else if (rankNum === 3) rankBadge = "🥉";
    else rankBadge = `<span class="text-xs text-neutral-500 font-mono font-semibold ml-1">${rankNum}</span>`;

    const row = document.createElement("div");
    row.id = `leaderboard-rank-row-${rankNum}`;
    row.className = `flex items-center justify-between p-2.5 rounded-xl border transition-all duration-300 ${
      isUser 
        ? "border-emerald-500/40 bg-emerald-500/5 shadow-inner shadow-emerald-500/5" 
        : "border-neutral-800/45 bg-neutral-900/30 hover:border-neutral-700/50"
    }`;

    // Left team initials from the moniker
    const displayUser = player.username || "Futzalchi";
    const initials = displayUser.replace("@", "").substring(0, 2).toUpperCase() || "FT";

    row.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-7 h-7 flex items-center justify-center">
          ${rankBadge}
        </div>
        <div class="w-8 h-8 rounded-full bg-neutral-800 border ${isUser ? "border-emerald-500/50" : "border-neutral-700/60"} flex items-center justify-center text-[11px] font-bold font-mono">
          ${initials}
        </div>
        <div class="min-w-0">
          <span class="text-sm font-semibold truncate block ${isUser ? "text-emerald-400" : "text-white"}">
            ${displayUser} ${isUser ? '<span class="text-[9px] bg-emerald-500/20 text-emerald-300 px-1 py-0.2 rounded ml-1 font-bold">SIZ</span>' : ''}
          </span>
          <span class="text-[9px] text-neutral-500 uppercase tracking-widest font-sans font-medium block">
            Rank #${rankNum} • LVL ${Math.floor(player.xp / 500) + 1}
          </span>
        </div>
      </div>
      <div class="text-right">
        <span class="text-xs font-mono font-bold text-white">${player.xp.toLocaleString()}</span>
        <span class="text-[9px] text-[#ffd60a] block font-mono font-medium">XP</span>
      </div>
    `;
    container.appendChild(row);
  });

  return top5;
};

// Build & Sort rating lists
function renderLiveLeaderboard() {
  return window.fetchAndDisplayLeaderboard();
}

// Award user XP & trigger gorgeous feedback toast
window.awardUserXp = function(points, reason) {
  if (isNaN(points) || points <= 0) return;
  
  const oldLevel = Math.floor(userXp / 500) + 1;
  userXp += points;
  localStorage.setItem("futsat_pro_xp", userXp.toString());

  // Also simulate other players competing in real-time when user wins XP!
  try {
    let board = JSON.parse(localStorage.getItem("futsal_pro_leaderboard")) || [];
    if (board.length > 0) {
      board.forEach(p => {
        if (!p.isSelf && p.username !== userUsername) {
          // 40% chance other player grows between 20 - 120 XP
          if (Math.random() < 0.45) {
            p.xp += Math.floor(20 + Math.random() * 100);
          }
        }
      });
      localStorage.setItem("futsal_pro_leaderboard", JSON.stringify(board));
    }
  } catch (e) {
    console.log("Compete simulation error:", e);
  }

  const newLevel = Math.floor(userXp / 500) + 1;

  // Level Up Celebrations!
  if (newLevel > oldLevel) {
    showXpToast(`🎉 DARAJA OPRILDINGIZ! Siz ${newLevel}-darajaga yetdingiz! 🚀`, true);
    triggerConfetti();
  } else {
    showXpToast(`⚽ +${points} XP: ${reason}`);
  }

  // Instantly make sure UI renders
  renderHomeProfileModule();
};

// Draw dynamic toast
function showXpToast(message, isBigAlert = false) {
  // Remove preexisting toasts
  const oldToast = document.getElementById("xp-floating-toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.id = "xp-floating-toast";
  
  // Custom styles for high visual response
  if (isBigAlert) {
    toast.className = "fixed top-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-emerald-500 text-black px-6 py-4.5 rounded-2xl font-bold text-sm shadow-2xl z-50 animate-scaleUp text-center max-w-sm border border-white/20";
  } else {
    toast.className = "fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#121829] text-white border border-emerald-500/40 px-5 py-3 rounded-xl font-medium text-xs shadow-xl z-50 animate-fadeIn text-center max-w-xs flex items-center gap-2";
  }

  toast.innerHTML = `
    <div class="flex items-center gap-2">
      <span class="text-base">⚡</span>
      <p class="leading-relaxed font-sans font-semibold">${message}</p>
    </div>
  `;
  document.body.appendChild(toast);

  // Animate removal after 4.5s
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    toast.style.transition = "all 0.4s ease";
    setTimeout(() => toast.remove(), 400);
  }, 4500);
}

// Global window variables setup
window.goHome = function() {
  isTournamentMode = false;
  showScreen("home-screen");
  // Refresh home stats
  renderHomeProfileModule();
};


// Initializing hook
window.addEventListener("load", () => {
  initTouchControls();
  
  // Custom Telegram & duration setups on home screen
  if (typeof window.setMatchDuration === "function") {
    window.setMatchDuration(window.matchDurationSeconds || 120);
  }
  if (typeof renderHomeProfileModule === "function") {
    renderHomeProfileModule();
  }

  showScreen("home-screen");

  // Tournament elements event click handlers
  const btnTourn = document.getElementById("btn-tournaments");
  if (btnTourn) {
    btnTourn.addEventListener("click", () => {
      showTournaments();
    });
  }

  const btnStartT = document.getElementById("btn-start-tournament");
  if (btnStartT) {
    btnStartT.addEventListener("click", () => {
      if (!selectedTournamentTeam) return;

      let pool = currentTournament.type === "national" ? NATIONAL_TEAMS : CLUBS;
      pool = pool.filter(t => t.short !== selectedTournamentTeam.short);

      const shuffled = [...pool].sort(() => 0.5 - Math.random());
      const rivals = shuffled.slice(0, 7);
      const allTeams = [selectedTournamentTeam, ...rivals];

      const qfFixtures = [
        { home: selectedTournamentTeam, away: rivals[0], homeScore: null, awayScore: null, winner: null },
        { home: rivals[1], away: rivals[2], homeScore: null, awayScore: null, winner: null },
        { home: rivals[3], away: rivals[4], homeScore: null, awayScore: null, winner: null },
        { home: rivals[5], away: rivals[6], homeScore: null, awayScore: null, winner: null }
      ];

      tournamentState = {
        stage: "Quarter-Finals",
        teams: allTeams,
        fixtures: {
          "Quarter-Finals": qfFixtures,
          "Semi-Finals": [],
          "Final": []
        },
        opponent: null,
        userTeam: selectedTournamentTeam,
        stats: {
          matches: 0,
          wins: 0,
          goals: 0
        }
      };

      showScreen("tournamentHubScreen");
      renderTournamentHub();
      playSound("whistle");
    });
  }

  const btnStartNextM = document.getElementById("btn-start-next-match");
  if (btnStartNextM) {
    btnStartNextM.addEventListener("click", () => {
      if (!tournamentState.opponent) return;

      mySelectedTeam = tournamentState.userTeam;
      defenderSelectedTeam = tournamentState.opponent;

      playSound("whistle");
      showScreen("game-screen");

      scoreHome = 0;
      scoreAway = 0;

      initNewMatch();
      initThree();
    });
  }

  const backToTournBtn = document.getElementById("backToTournamentBtn");
  if (backToTournBtn) {
    backToTournBtn.addEventListener("click", () => {
      advanceTournamentStage();
    });
  }
});
