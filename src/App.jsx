import { useState, useEffect, useMemo } from "react";

// ─── Data ───────────────────────────────────────────────────────────────────
const ALBUM_DATA = [
  { id: "INT", name: "🌍 International / Special", count: 20 },
  // Gastgeber (CONCACAF)
  { id: "USA", name: "🇺🇸 USA", count: 20 },
  { id: "MEX", name: "🇲🇽 Mexiko", count: 20 },
  { id: "CAN", name: "🇨🇦 Kanada", count: 20 },
  // UEFA (16)
  { id: "GER", name: "🇩🇪 Deutschland", count: 20 },
  { id: "ENG", name: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 England", count: 20 },
  { id: "FRA", name: "🇫🇷 Frankreich", count: 20 },
  { id: "ESP", name: "🇪🇸 Spanien", count: 20 },
  { id: "POR", name: "🇵🇹 Portugal", count: 20 },
  { id: "NED", name: "🇳🇱 Niederlande", count: 20 },
  { id: "BEL", name: "🇧🇪 Belgien", count: 20 },
  { id: "CRO", name: "🇭🇷 Kroatien", count: 20 },
  { id: "NOR", name: "🇳🇴 Norwegen", count: 20 },
  { id: "SUI", name: "🇨🇭 Schweiz", count: 20 },
  { id: "SCO", name: "🏴󠁧󠁢󠁳󠁣󠁴󠁿 Schottland", count: 20 },
  { id: "AUT", name: "🇦🇹 Österreich", count: 20 },
  { id: "BIH", name: "🇧🇦 Bosnien-Herzegowina", count: 20 },
  { id: "SWE", name: "🇸🇪 Schweden", count: 20 },
  { id: "TUR", name: "🇹🇷 Türkei", count: 20 },
  { id: "CZE", name: "🇨🇿 Tschechien", count: 20 },
  // CONMEBOL (6)
  { id: "ARG", name: "🇦🇷 Argentinien", count: 20 },
  { id: "BRA", name: "🇧🇷 Brasilien", count: 20 },
  { id: "URU", name: "🇺🇾 Uruguay", count: 20 },
  { id: "COL", name: "🇨🇴 Kolumbien", count: 20 },
  { id: "ECU", name: "🇪🇨 Ecuador", count: 20 },
  { id: "PAR", name: "🇵🇾 Paraguay", count: 20 },
  // CAF (10)
  { id: "ALG", name: "🇩🇿 Algerien", count: 20 },
  { id: "CPV", name: "🇨🇻 Kap Verde", count: 20 },
  { id: "COD", name: "🇨🇩 DR Kongo", count: 20 },
  { id: "EGY", name: "🇪🇬 Ägypten", count: 20 },
  { id: "GHA", name: "🇬🇭 Ghana", count: 20 },
  { id: "CIV", name: "🇨🇮 Elfenbeinküste", count: 20 },
  { id: "MAR", name: "🇲🇦 Marokko", count: 20 },
  { id: "SEN", name: "🇸🇳 Senegal", count: 20 },
  { id: "RSA", name: "🇿🇦 Südafrika", count: 20 },
  { id: "TUN", name: "🇹🇳 Tunesien", count: 20 },
  // AFC (9)
  { id: "AUS", name: "🇦🇺 Australien", count: 20 },
  { id: "IRN", name: "🇮🇷 Iran", count: 20 },
  { id: "IRQ", name: "🇮🇶 Irak", count: 20 },
  { id: "JPN", name: "🇯🇵 Japan", count: 20 },
  { id: "JOR", name: "🇯🇴 Jordanien", count: 20 },
  { id: "QAT", name: "🇶🇦 Katar", count: 20 },
  { id: "KSA", name: "🇸🇦 Saudi-Arabien", count: 20 },
  { id: "KOR", name: "🇰🇷 Südkorea", count: 20 },
  { id: "UZB", name: "🇺🇿 Usbekistan", count: 20 },
  // CONCACAF (weitere Qualifikanten)
  { id: "CUW", name: "🇨🇼 Curaçao", count: 20 },
  { id: "HAI", name: "🇭🇹 Haiti", count: 20 },
  { id: "PAN", name: "🇵🇦 Panama", count: 20 },
  // OFC (1)
  { id: "NZL", name: "🇳🇿 Neuseeland", count: 20 },
];

const TOTAL_STICKERS = ALBUM_DATA.reduce((s, t) => s + t.count, 0);

// Generate all sticker IDs
const ALL_STICKERS = ALBUM_DATA.flatMap((team) =>
  Array.from({ length: team.count }, (_, i) => `${team.id}-${i + 1}`)
);

const STORAGE_KEY = "panini-wm-tracker-v2";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { owned: {}, doubles: {} };
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ─── Components ─────────────────────────────────────────────────────────────

function StickerGrid({ teamId, count, owned, doubles, onToggle, onDoubleToggle }) {
  return (
    <div className="sticker-grid">
      {Array.from({ length: count }, (_, i) => {
        const key = `${teamId}-${i + 1}`;
        const have = !!owned[key];
        const dbl = !!doubles[key];
        return (
          <div
            key={key}
            className={`sticker ${have ? "owned" : "missing"} ${dbl ? "double" : ""}`}
            title={`#${i + 1}${dbl ? " (doppelt)" : ""}`}
          >
            <span className="sticker-num">{i + 1}</span>
            <div className="sticker-actions">
              <button
                className="btn-have"
                onClick={() => onToggle(key)}
                title={have ? "Entfernen" : "Habe ich"}
              >
                {have ? "✓" : "+"}
              </button>
              {have && (
                <button
                  className="btn-double"
                  onClick={() => onDoubleToggle(key)}
                  title={dbl ? "Nicht doppelt" : "Doppelt"}
                >
                  {dbl ? "2" : "D"}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function App() {
  const [state, setState] = useState(loadState);
  const [activeTeam, setActiveTeam] = useState(null);
  const [view, setView] = useState("album"); // album | missing | doubles
  const [search, setSearch] = useState("");
  const [importText, setImportText] = useState("");
  const [showImport, setShowImport] = useState(false);

  useEffect(() => saveState(state), [state]);

  const stats = useMemo(() => {
    const ownedCount = Object.values(state.owned).filter(Boolean).length;
    const doublesCount = Object.values(state.doubles).filter(Boolean).length;
    const missingCount = TOTAL_STICKERS - ownedCount;
    const pct = Math.round((ownedCount / TOTAL_STICKERS) * 100);
    return { ownedCount, doublesCount, missingCount, pct };
  }, [state]);

  const toggle = (key) => {
    setState((prev) => {
      const newOwned = { ...prev.owned, [key]: !prev.owned[key] };
      const newDoubles = { ...prev.doubles };
      if (!newOwned[key]) delete newDoubles[key];
      return { owned: newOwned, doubles: newDoubles };
    });
  };

  const doubleToggle = (key) => {
    setState((prev) => ({
      ...prev,
      doubles: { ...prev.doubles, [key]: !prev.doubles[key] },
    }));
  };

  const teamStats = (team) => {
    const owned = Array.from({ length: team.count }, (_, i) => `${team.id}-${i + 1}`).filter(
      (k) => state.owned[k]
    ).length;
    return owned;
  };

  // Missing stickers flat list
  const missingSorted = useMemo(() => {
    return ALL_STICKERS.filter((k) => !state.owned[k]);
  }, [state.owned]);

  const doublesSorted = useMemo(() => {
    return ALL_STICKERS.filter((k) => state.doubles[k]);
  }, [state.doubles]);

  const filteredTeams = ALBUM_DATA.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  // Bulk import: e.g. "GER-1 GER-5 INT-3"
  const handleImport = () => {
    const tokens = importText.trim().split(/[\s,;]+/);
    const valid = tokens.filter((t) => ALL_STICKERS.includes(t));
    setState((prev) => {
      const newOwned = { ...prev.owned };
      valid.forEach((k) => (newOwned[k] = true));
      return { ...prev, owned: newOwned };
    });
    setImportText("");
    setShowImport(false);
  };

  const resetAll = () => {
    if (confirm("Wirklich alles zurücksetzen?")) {
      setState({ owned: {}, doubles: {} });
    }
  };

  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@400;500;600;700&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0d0d12;
          --surface: #16161f;
          --card: #1e1e2a;
          --border: #2a2a3a;
          --accent: #f7c521;
          --accent2: #e84855;
          --green: #27c77f;
          --blue: #3a86ff;
          --text: #f0f0f0;
          --muted: #666680;
          --radius: 10px;
        }

        body { background: var(--bg); color: var(--text); font-family: 'Barlow', sans-serif; }

        .app { min-height: 100vh; max-width: 1100px; margin: 0 auto; padding: 0 16px 60px; }

        /* ── Header ── */
        .header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 24px 0 20px;
          border-bottom: 2px solid var(--border);
          flex-wrap: wrap; gap: 12px;
        }
        .header-title { font-family: 'Bebas Neue', sans-serif; font-size: 2.4rem; letter-spacing: 2px; }
        .header-title span { color: var(--accent); }
        .header-sub { font-size: 0.8rem; color: var(--muted); margin-top: 2px; }

        .header-actions { display: flex; gap: 8px; flex-wrap: wrap; }

        /* ── Stats Bar ── */
        .stats-bar {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 12px; margin: 20px 0;
        }
        .stat-card {
          background: var(--card); border: 1px solid var(--border);
          border-radius: var(--radius); padding: 14px 16px;
          text-align: center;
        }
        .stat-card .val {
          font-family: 'Bebas Neue', sans-serif; font-size: 2rem;
          line-height: 1;
        }
        .stat-card .lbl { font-size: 0.72rem; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-top: 4px; }
        .stat-card.green .val { color: var(--green); }
        .stat-card.red .val { color: var(--accent2); }
        .stat-card.blue .val { color: var(--blue); }
        .stat-card.yellow .val { color: var(--accent); }

        /* ── Progress ── */
        .progress-wrap { margin-bottom: 20px; }
        .progress-bar-bg {
          background: var(--border); border-radius: 99px; height: 10px; overflow: hidden;
        }
        .progress-bar-fill {
          height: 100%; border-radius: 99px;
          background: linear-gradient(90deg, var(--green), var(--accent));
          transition: width .4s ease;
        }
        .progress-label { font-size: 0.78rem; color: var(--muted); margin-top: 6px; text-align: right; }

        /* ── Nav Tabs ── */
        .nav-tabs { display: flex; gap: 4px; margin-bottom: 20px; border-bottom: 1px solid var(--border); }
        .nav-tab {
          padding: 10px 20px; font-family: 'Barlow', sans-serif; font-weight: 600;
          font-size: 0.85rem; letter-spacing: .5px; border: none; background: none;
          color: var(--muted); cursor: pointer; border-bottom: 2px solid transparent;
          transition: all .15s; margin-bottom: -1px;
        }
        .nav-tab:hover { color: var(--text); }
        .nav-tab.active { color: var(--accent); border-bottom-color: var(--accent); }

        /* ── Search ── */
        .search-row { display: flex; gap: 8px; margin-bottom: 16px; align-items: center; }
        .search-input {
          flex: 1; background: var(--card); border: 1px solid var(--border);
          border-radius: var(--radius); padding: 10px 14px; color: var(--text);
          font-family: 'Barlow', sans-serif; font-size: 0.9rem; outline: none;
          transition: border .15s;
        }
        .search-input:focus { border-color: var(--accent); }
        .search-input::placeholder { color: var(--muted); }

        /* ── Team Cards ── */
        .teams-grid { display: flex; flex-direction: column; gap: 12px; }
        .team-card {
          background: var(--card); border: 1px solid var(--border);
          border-radius: var(--radius); overflow: hidden;
        }
        .team-card.active { border-color: var(--accent); }

        .team-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 18px; cursor: pointer; user-select: none;
          transition: background .15s;
        }
        .team-header:hover { background: rgba(247,197,33,.04); }
        .team-name { font-weight: 700; font-size: 1rem; }
        .team-meta { display: flex; align-items: center; gap: 12px; }
        .team-progress-mini {
          width: 80px; height: 6px; background: var(--border); border-radius: 99px; overflow: hidden;
        }
        .team-progress-mini-fill {
          height: 100%; border-radius: 99px; background: var(--green); transition: width .3s;
        }
        .team-count { font-size: 0.8rem; color: var(--muted); white-space: nowrap; }
        .team-chevron { color: var(--muted); transition: transform .2s; }
        .team-card.active .team-chevron { transform: rotate(180deg); }

        .team-body { padding: 0 18px 18px; }

        /* ── Sticker Grid ── */
        .sticker-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(52px, 1fr));
          gap: 6px;
        }
        .sticker {
          position: relative; aspect-ratio: 1;
          border-radius: 7px; border: 1.5px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          cursor: default; overflow: hidden;
          transition: all .12s;
        }
        .sticker.owned { background: rgba(39,199,127,.15); border-color: var(--green); }
        .sticker.missing { background: var(--surface); }
        .sticker.double { background: rgba(58,134,255,.18); border-color: var(--blue); }

        .sticker-num { font-size: 0.72rem; font-weight: 700; color: var(--muted); }
        .sticker.owned .sticker-num { color: var(--green); }
        .sticker.double .sticker-num { color: var(--blue); }

        .sticker-actions {
          position: absolute; inset: 0;
          display: flex; gap: 2px;
          opacity: 0; transition: opacity .12s;
          padding: 3px;
        }
        .sticker:hover .sticker-actions { opacity: 1; }
        .btn-have, .btn-double {
          flex: 1; border: none; border-radius: 4px;
          font-size: 0.7rem; font-weight: 700;
          cursor: pointer; transition: background .1s;
        }
        .btn-have { background: var(--green); color: #000; }
        .sticker.owned .btn-have { background: var(--accent2); }
        .btn-double { background: var(--blue); color: #fff; }
        .sticker.double .btn-double { background: var(--muted); }

        /* ── Missing / Doubles Lists ── */
        .flat-list { display: flex; flex-direction: column; gap: 16px; }
        .flat-section { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; }
        .flat-section-title { font-family: 'Bebas Neue', sans-serif; letter-spacing: 1px; font-size: 1.1rem; margin-bottom: 10px; color: var(--muted); }
        .flat-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .chip {
          padding: 4px 10px; border-radius: 99px; font-size: 0.78rem; font-weight: 600;
          border: 1px solid; cursor: default;
        }
        .chip.missing { color: var(--accent2); border-color: var(--accent2); background: rgba(232,72,85,.1); }
        .chip.double { color: var(--blue); border-color: var(--blue); background: rgba(58,134,255,.1); }

        .empty-state { text-align: center; padding: 60px 20px; color: var(--muted); }
        .empty-icon { font-size: 3rem; margin-bottom: 12px; }
        .empty-text { font-size: 1.1rem; }

        /* ── Buttons ── */
        .btn {
          padding: 9px 16px; border-radius: 8px; border: 1px solid var(--border);
          font-family: 'Barlow', sans-serif; font-weight: 600; font-size: 0.82rem;
          cursor: pointer; transition: all .15s; letter-spacing: .3px;
        }
        .btn-primary { background: var(--accent); color: #000; border-color: var(--accent); }
        .btn-primary:hover { filter: brightness(1.1); }
        .btn-ghost { background: none; color: var(--muted); }
        .btn-ghost:hover { color: var(--text); border-color: var(--text); }
        .btn-danger { background: none; color: var(--accent2); border-color: var(--accent2); }
        .btn-danger:hover { background: rgba(232,72,85,.1); }

        /* ── Import Modal ── */
        .modal-overlay {
          position: fixed; inset: 0; background: rgba(0,0,0,.7);
          display: flex; align-items: center; justify-content: center; z-index: 100;
          padding: 20px;
        }
        .modal {
          background: var(--card); border: 1px solid var(--border);
          border-radius: 14px; padding: 28px; width: 100%; max-width: 500px;
        }
        .modal h3 { font-family: 'Bebas Neue', sans-serif; font-size: 1.6rem; letter-spacing: 1px; margin-bottom: 8px; }
        .modal p { color: var(--muted); font-size: 0.85rem; margin-bottom: 16px; }
        .import-textarea {
          width: 100%; height: 120px; background: var(--surface);
          border: 1px solid var(--border); border-radius: 8px;
          color: var(--text); font-family: 'Barlow', sans-serif; font-size: 0.85rem;
          padding: 10px 12px; resize: vertical; outline: none; margin-bottom: 14px;
        }
        .import-textarea:focus { border-color: var(--accent); }
        .modal-actions { display: flex; gap: 8px; justify-content: flex-end; }

        @media (max-width: 560px) {
          .stats-bar { grid-template-columns: repeat(2, 1fr); }
          .header-title { font-size: 1.8rem; }
          .sticker-grid { grid-template-columns: repeat(auto-fill, minmax(42px, 1fr)); }
        }
      `}</style>

      {/* Header */}
      <div className="header">
        <div>
          <div className="header-title">
            ⚽ Panini <span>WM 2026</span> Tracker
          </div>
          <div className="header-sub">Sticker Album Manager</div>
        </div>
        <div className="header-actions">
          <button className="btn btn-ghost" onClick={() => setShowImport(true)}>
            📥 Import
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => {
              const data = JSON.stringify(state, null, 2);
              const blob = new Blob([data], { type: "application/json" });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(blob);
              a.download = "panini-backup.json";
              a.click();
            }}
          >
            💾 Export
          </button>
          <button className="btn btn-danger" onClick={resetAll}>
            🗑 Reset
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-card green">
          <div className="val">{stats.ownedCount}</div>
          <div className="lbl">Vorhanden</div>
        </div>
        <div className="stat-card red">
          <div className="val">{stats.missingCount}</div>
          <div className="lbl">Fehlend</div>
        </div>
        <div className="stat-card blue">
          <div className="val">{stats.doublesCount}</div>
          <div className="lbl">Doppelt</div>
        </div>
        <div className="stat-card yellow">
          <div className="val">{stats.pct}%</div>
          <div className="lbl">Komplett</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-wrap">
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${stats.pct}%` }} />
        </div>
        <div className="progress-label">
          {stats.ownedCount} / {TOTAL_STICKERS} Sticker
        </div>
      </div>

      {/* Nav */}
      <div className="nav-tabs">
        {[
          { key: "album", label: "📋 Album" },
          { key: "missing", label: `❌ Fehlend (${stats.missingCount})` },
          { key: "doubles", label: `📋 Doppelt (${stats.doublesCount})` },
        ].map((t) => (
          <button
            key={t.key}
            className={`nav-tab ${view === t.key ? "active" : ""}`}
            onClick={() => setView(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Album View */}
      {view === "album" && (
        <>
          <div className="search-row">
            <input
              className="search-input"
              placeholder="Team suchen..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="teams-grid">
            {filteredTeams.map((team) => {
              const owned = teamStats(team);
              const pct = Math.round((owned / team.count) * 100);
              const isOpen = activeTeam === team.id;
              return (
                <div key={team.id} className={`team-card ${isOpen ? "active" : ""}`}>
                  <div className="team-header" onClick={() => setActiveTeam(isOpen ? null : team.id)}>
                    <span className="team-name">{team.name}</span>
                    <div className="team-meta">
                      <span className="team-count">{owned}/{team.count}</span>
                      <div className="team-progress-mini">
                        <div
                          className="team-progress-mini-fill"
                          style={{ width: `${pct}%`, background: pct === 100 ? "var(--accent)" : "var(--green)" }}
                        />
                      </div>
                      <span className="team-chevron">▾</span>
                    </div>
                  </div>
                  {isOpen && (
                    <div className="team-body">
                      <StickerGrid
                        teamId={team.id}
                        count={team.count}
                        owned={state.owned}
                        doubles={state.doubles}
                        onToggle={toggle}
                        onDoubleToggle={doubleToggle}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Missing View */}
      {view === "missing" && (
        <div className="flat-list">
          {missingSorted.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🏆</div>
              <div className="empty-text">Album komplett! Glückwunsch!</div>
            </div>
          ) : (
            ALBUM_DATA.map((team) => {
              const missing = Array.from({ length: team.count }, (_, i) => `${team.id}-${i + 1}`).filter(
                (k) => !state.owned[k]
              );
              if (!missing.length) return null;
              return (
                <div key={team.id} className="flat-section">
                  <div className="flat-section-title">
                    {team.name} — {missing.length} fehlend
                  </div>
                  <div className="flat-chips">
                    {missing.map((k) => {
                      const num = k.split("-")[1];
                      return (
                        <span key={k} className="chip missing" title={`Klick zum Hinzufügen`} onClick={() => toggle(k)} style={{ cursor: "pointer" }}>
                          #{num}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Doubles View */}
      {view === "doubles" && (
        <div className="flat-list">
          {doublesSorted.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✨</div>
              <div className="empty-text">Keine Doppelten — alles einmalig!</div>
            </div>
          ) : (
            ALBUM_DATA.map((team) => {
              const dbl = Array.from({ length: team.count }, (_, i) => `${team.id}-${i + 1}`).filter(
                (k) => state.doubles[k]
              );
              if (!dbl.length) return null;
              return (
                <div key={team.id} className="flat-section">
                  <div className="flat-section-title">
                    {team.name} — {dbl.length} doppelt
                  </div>
                  <div className="flat-chips">
                    {dbl.map((k) => {
                      const num = k.split("-")[1];
                      return (
                        <span key={k} className="chip double">
                          #{num}
                        </span>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Import Modal */}
      {showImport && (
        <div className="modal-overlay" onClick={() => setShowImport(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>📥 Sticker Importieren</h3>
            <p>
              IDs eingeben, getrennt durch Leerzeichen oder Komma.<br />
              Format: <code style={{ color: "var(--accent)" }}>GER-1 GER-5 INT-3 AUT-12</code>
            </p>
            <textarea
              className="import-textarea"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="GER-1 GER-2 GER-3 AUT-1 ..."
            />
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setShowImport(false)}>
                Abbrechen
              </button>
              <button className="btn btn-primary" onClick={handleImport}>
                Importieren
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
