"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGetList } from "react-admin";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

// ---------------------------------------------------------------------------
// Types des entités brutes, telles que renvoyées par ton dataProvider
// (basés sur les champs visibles dans EventList/SessionList/etc.)
// ---------------------------------------------------------------------------

interface RawEvent {
  id: string | number;
  title: string;
  createdAt?: string;
}

interface RawRoom {
  id: string | number;
  name: string;
}

interface RawSpeaker {
  id: string | number;
  name: string;
  createdAt?: string;
}

interface RawSession {
  id: string | number;
  title: string;
  startTime: string; // ISO ou "HH:MM"
  roomId?: string | number;
  room?: { id: string | number; name: string };
  speakers?: (string | number)[]; // tableau d'IDs d'intervenants, pas d'objets
}

interface RawQuestion {
  id: string | number;
  content: string;
  votes: number;
  sessionId: string | number;
}

// ---------------------------------------------------------------------------
// Types dérivés, utilisés pour le rendu (calculés à partir des données brutes)
// ---------------------------------------------------------------------------

interface SessionItem {
  id: string;
  title: string;
  startTime: string;
  room: string;
  speaker: string;
  questionCount: number;
}

interface RoomStat {
  room: string;
  sessionCount: number;
}

// Formate une heure ISO ("2026-06-28T09:30:00.000Z") ou déjà au format "HH:MM"
function formatTime(value: string): string {
  if (!value) return "--:--";
  if (/^\d{1,2}:\d{2}$/.test(value)) return value;
  const d = new Date(value);
  if (isNaN(d.getTime())) return value;
  return `${d.getHours().toString().padStart(2, "0")}:${d
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;
}

// ---------------------------------------------------------------------------
// Styles (inline / objets JS — pas de dépendance Tailwind)
// ---------------------------------------------------------------------------

const colors = {
  // Surfaces type "ardoise" sur fond noir, cohérentes avec darkTheme
  surface1: "#1E1F22",
  surfaceHover: "#26282C",
  border: "rgba(255,255,255,0.08)",
  borderStrong: "rgba(255,255,255,0.16)",
  textPrimary: "#F2F1ED",
  textSecondary: "#B7B5AE",
  textMuted: "#8A8983",
  accent: "#5B9BD9",
  accentSoft: "rgba(91,155,217,0.16)",
  success: "#4ADE80",
};

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    maxWidth: 980,
    margin: "0 auto",
    padding: "1.5rem",
    color: colors.textPrimary,
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: "1.25rem",
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: colors.textMuted,
    margin: "0 0 2px",
  },
  title: {
    margin: 0,
    fontSize: 22,
    fontWeight: 500,
    color: colors.textPrimary,
  },
  clockLabel: {
    fontSize: 12,
    color: colors.textMuted,
    margin: 0,
    textAlign: "right",
  },
  clockValue: {
    fontSize: 13,
    fontWeight: 500,
    margin: 0,
    fontFamily: "monospace",
    textAlign: "right",
    color: colors.textPrimary,
  },
  tickerBar: {
    background: colors.surface1,
    borderRadius: 8,
    padding: "10px 16px",
    marginBottom: "1.5rem",
    display: "flex",
    alignItems: "center",
    gap: 14,
    overflow: "hidden",
  },
  tickerLabel: {
    fontSize: 11,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: colors.textMuted,
    whiteSpace: "nowrap",
  },
  tickerTrack: {
    flex: 1,
    overflow: "hidden",
    whiteSpace: "nowrap",
    position: "relative",
    height: 20,
  },
  tickerText: {
    position: "absolute",
    whiteSpace: "nowrap",
    fontFamily: "monospace",
    fontSize: 13,
    color: colors.textPrimary,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: 12,
    marginBottom: "1.75rem",
  },
  statCard: {
    background: colors.surface1,
    border: `0.5px solid ${colors.border}`,
    borderRadius: 10,
    padding: "1rem",
    cursor: "pointer",
    transition: "background 0.15s ease, border-color 0.15s ease, transform 0.1s ease",
  },
  statLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    margin: "0 0 6px",
  },
  statValue: {
    fontSize: 28,
    fontWeight: 500,
    margin: 0,
    color: colors.textPrimary,
  },
  statDeltaPositive: {
    fontSize: 12,
    color: colors.success,
    margin: "4px 0 0",
  },
  statDeltaMuted: {
    fontSize: 12,
    color: colors.textMuted,
    margin: "4px 0 0",
  },
  twoColRow: {
    display: "grid",
    gridTemplateColumns: "1.3fr 1fr",
    gap: 16,
    marginBottom: "1.75rem",
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: 500,
    margin: "0 0 10px",
    color: colors.textPrimary,
  },
  chartWrap: {
    position: "relative",
    width: "100%",
    height: 220,
  },
  barRowLabel: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 12,
    marginBottom: 3,
  },
  barTrack: {
    height: 6,
    background: colors.surface1,
    borderRadius: 3,
  },
  barFill: {
    height: "100%",
    background: colors.accent,
    borderRadius: 3,
  },
  scheduleRow: {
    display: "grid",
    gridTemplateColumns: "70px 1fr 90px 70px",
    gap: 10,
    padding: "10px 4px",
    borderBottom: `0.5px solid ${colors.border}`,
    alignItems: "center",
  },
  scheduleRowLast: {
    display: "grid",
    gridTemplateColumns: "70px 1fr 90px 70px",
    gap: 10,
    padding: "10px 4px",
    alignItems: "center",
  },
  scheduleTime: {
    fontFamily: "monospace",
    fontSize: 13,
    color: colors.textPrimary,
  },
  scheduleTitle: {
    margin: 0,
    fontSize: 13,
    fontWeight: 500,
    color: colors.textPrimary,
  },
  scheduleSpeaker: {
    margin: 0,
    fontSize: 12,
    color: colors.textSecondary,
  },
  scheduleRoom: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  scheduleQuestions: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: "right",
  },
};

// ---------------------------------------------------------------------------
// Sous-composants
// ---------------------------------------------------------------------------

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const pad = (n: number) => n.toString().padStart(2, "0");
    const update = () => {
      const d = new Date();
      setTime(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return <p style={styles.clockValue}>{time || "--:--:--"}</p>;
}

function ScheduleTicker({ sessions }: { sessions: SessionItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);

  const items = sessions.map(
    (s) => `${s.startTime}  ${s.room}  ${s.title}`
  );
  const tickerText = items.join("   •   ") + "   •   " + items.join("   •   ");

  useEffect(() => {
    let frameId: number;
    const el = trackRef.current;
    if (!el) return;

    const step = () => {
      posRef.current -= 0.6;
      if (Math.abs(posRef.current) > el.scrollWidth / 2) {
        posRef.current = 0;
      }
      el.style.transform = `translateX(${posRef.current}px)`;
      frameId = requestAnimationFrame(step);
    };
    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <div style={styles.tickerBar}>
      <span style={styles.tickerLabel}>● En direct</span>
      <div style={styles.tickerTrack}>
        <div ref={trackRef} style={styles.tickerText}>
          {tickerText}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  delta,
  deltaPositive,
  onClick,
}: {
  label: string;
  value: number | string;
  delta?: string;
  deltaPositive?: boolean;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.statCard,
        background: hovered ? colors.surfaceHover : colors.surface1,
        borderColor: hovered ? colors.borderStrong : colors.border,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <p style={styles.statLabel}>{label}</p>
        {onClick && (
          <span style={{ fontSize: 13, color: hovered ? colors.accent : colors.textMuted }}>
            →
          </span>
        )}
      </div>
      <p style={styles.statValue}>{value}</p>
      {delta && (
        <p style={deltaPositive ? styles.statDeltaPositive : styles.statDeltaMuted}>
          {delta}
        </p>
      )}
    </div>
  );
}

function RoomBarChart({ data }: { data: RoomStat[] }) {
  const chartData = {
    labels: data.map((d) => d.room),
    datasets: [
      {
        data: data.map((d) => d.sessionCount),
        backgroundColor: colors.accent,
        borderRadius: 4,
        maxBarThickness: 32,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 3, color: colors.textMuted },
        grid: { color: "rgba(255,255,255,0.06)" },
      },
      x: {
        ticks: { color: colors.textMuted },
        grid: { display: false },
      },
    },
  };

  return (
    <div style={styles.chartWrap}>
      <Bar
        data={chartData}
        options={options}
        role="img"
        aria-label="Diagramme en barres du nombre de sessions par salle aujourd'hui"
      />
    </div>
  );
}

function TopQuestionsList({ sessions }: { sessions: SessionItem[] }) {
  const maxCount = Math.max(1, ...sessions.map((s) => s.questionCount));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {sessions.map((s) => (
        <div key={s.id}>
          <div style={styles.barRowLabel}>
            <span style={{ color: colors.textSecondary }}>{s.title}</span>
            <span style={{ fontWeight: 500, color: colors.textPrimary }}>
              {s.questionCount}
            </span>
          </div>
          <div style={styles.barTrack}>
            <div
              style={{
                ...styles.barFill,
                width: `${(s.questionCount / maxCount) * 100}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function UpcomingScheduleTable({ sessions }: { sessions: SessionItem[] }) {
  return (
    <div>
      {sessions.map((s, idx) => (
        <div
          key={s.id}
          style={idx === sessions.length - 1 ? styles.scheduleRowLast : styles.scheduleRow}
        >
          <span style={styles.scheduleTime}>{s.startTime}</span>
          <div>
            <p style={styles.scheduleTitle}>{s.title}</p>
            <p style={styles.scheduleSpeaker}>{s.speaker}</p>
          </div>
          <span style={styles.scheduleRoom}>{s.room}</span>
          <span style={styles.scheduleQuestions}>💬 {s.questionCount}</span>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Composant principal
// ---------------------------------------------------------------------------

export default function Dashboard() {
  const navigate = useNavigate();

  // Récupération des vraies données via le dataProvider, comme dans EventList/SessionList/etc.
  const { data: events, isPending: eventsLoading } = useGetList<RawEvent>("events", {
    pagination: { page: 1, perPage: 1000 },
  });
  const { data: sessions, isPending: sessionsLoading } = useGetList<RawSession>("sessions", {
    pagination: { page: 1, perPage: 1000 },
  });
  const { data: speakers, isPending: speakersLoading } = useGetList<RawSpeaker>("speakers", {
    pagination: { page: 1, perPage: 1000 },
  });
  const { data: rooms } = useGetList<RawRoom>("rooms", {
    pagination: { page: 1, perPage: 1000 },
  });
  const { data: questions, isPending: questionsLoading } = useGetList<RawQuestion>("questions", {
    pagination: { page: 1, perPage: 1000 },
  });

  const isLoading =
    eventsLoading || sessionsLoading || speakersLoading || questionsLoading;

  // Nombre de questions + somme des votes par sessionId, calculé une seule fois
  const questionStatsBySession = useMemo(() => {
    const map = new Map<string, { count: number; votes: number }>();
    (questions ?? []).forEach((q) => {
      const key = String(q.sessionId);
      const entry = map.get(key) ?? { count: 0, votes: 0 };
      entry.count += 1;
      entry.votes += q.votes ?? 0;
      map.set(key, entry);
    });
    return map;
  }, [questions]);

  // Sessions enrichies avec nom de salle, intervenant principal, et nombre de questions
  const enrichedSessions: SessionItem[] = useMemo(() => {
    return (sessions ?? []).map((s) => {
      const roomName =
        s.room?.name ??
        rooms?.find((r) => String(r.id) === String(s.roomId))?.name ??
        "—";
      const firstSpeakerId = s.speakers?.[0];
      const speakerName =
        speakers?.find((sp) => String(sp.id) === String(firstSpeakerId))?.name ?? "—";
      const stats = questionStatsBySession.get(String(s.id));
      return {
        id: String(s.id),
        title: s.title,
        startTime: formatTime(s.startTime),
        room: roomName,
        speaker: speakerName,
        questionCount: stats?.count ?? 0,
      };
    });
  }, [sessions, rooms, speakers, questionStatsBySession]);

  // Nombre de sessions par salle
  const roomStats: RoomStat[] = useMemo(() => {
    const map = new Map<string, number>();
    enrichedSessions.forEach((s) => {
      map.set(s.room, (map.get(s.room) ?? 0) + 1);
    });
    return Array.from(map.entries())
      .map(([room, sessionCount]) => ({ room, sessionCount }))
      .sort((a, b) => b.sessionCount - a.sessionCount);
  }, [enrichedSessions]);

  // Top 5 des sessions les plus questionnées
  const topSessions = useMemo(() => {
    return [...enrichedSessions]
      .sort((a, b) => b.questionCount - a.questionCount)
      .slice(0, 5);
  }, [enrichedSessions]);

  // Prochaines sessions, triées par heure, pour le bandeau défilant et le tableau
  const upcomingSessions = useMemo(() => {
    return [...enrichedSessions]
      .sort((a, b) => a.startTime.localeCompare(b.startTime))
      .slice(0, 6);
  }, [enrichedSessions]);

  const totalVotes = (questions ?? []).reduce((sum, q) => sum + (q.votes ?? 0), 0);
  const roomCount = rooms?.length ?? new Set(enrichedSessions.map((s) => s.room)).size;

  if (isLoading) {
    return (
      <div style={styles.wrapper}>
        <p style={{ color: colors.textMuted, fontSize: 14 }}>Chargement du tableau de bord…</p>
      </div>
    );
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.headerRow}>
        <div>
          <p style={styles.eyebrow}>EventSync</p>
          <h1 style={styles.title}>Tableau de bord</h1>
        </div>
        <div>
          <p style={styles.clockLabel}>Mis à jour</p>
          <LiveClock />
        </div>
      </div>

      <ScheduleTicker sessions={upcomingSessions} />

      <div style={styles.statsGrid}>
        <StatCard
          label="Événements actifs"
          value={events?.length ?? 0}
          onClick={() => navigate("/events")}
        />
        <StatCard
          label="Sessions programmées"
          value={sessions?.length ?? 0}
          delta={`sur ${roomCount} salle${roomCount > 1 ? "s" : ""}`}
          onClick={() => navigate("/sessions")}
        />
        <StatCard
          label="Intervenants"
          value={speakers?.length ?? 0}
          onClick={() => navigate("/speakers")}
        />
        <StatCard
          label="Questions du public"
          value={questions?.length ?? 0}
          delta={`${totalVotes} vote${totalVotes > 1 ? "s" : ""} cumulé${totalVotes > 1 ? "s" : ""}`}
          deltaPositive
          onClick={() => navigate("/questions")}
        />
      </div>

      <div style={styles.twoColRow}>
        <div>
          <p style={styles.sectionLabel}>Sessions par salle</p>
          {roomStats.length > 0 ? (
            <RoomBarChart data={roomStats} />
          ) : (
            <p style={{ color: colors.textMuted, fontSize: 13 }}>Aucune session pour le moment.</p>
          )}
        </div>
        <div>
          <p style={styles.sectionLabel}>Questions par session, top 5</p>
          {topSessions.length > 0 ? (
            <TopQuestionsList sessions={topSessions} />
          ) : (
            <p style={{ color: colors.textMuted, fontSize: 13 }}>Aucune question pour le moment.</p>
          )}
        </div>
      </div>

      <p style={styles.sectionLabel}>Prochaines sessions</p>
      {upcomingSessions.length > 0 ? (
        <UpcomingScheduleTable sessions={upcomingSessions} />
      ) : (
        <p style={{ color: colors.textMuted, fontSize: 13 }}>Aucune session programmée.</p>
      )}
    </div>
  );
}