import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { invoke } from "@tauri-apps/api/core";
import { DOREI_MASCOT_SRC } from "../assets/mascot";
import { useSystemMetrics } from "../hooks/useSystemMetrics";

function formatUptime(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export function Island() {
  const [expanded, setExpanded] = useState(false);
  const { metrics, memoryPercent, available } = useSystemMetrics();

  const cpu = Math.round(metrics.cpu_usage);
  const memoryUsed = (metrics.memory_used / 1024 ** 3).toFixed(1);
  const memoryTotal = (metrics.memory_total / 1024 ** 3).toFixed(1);

  const toggleIsland = () => {
    const next = !expanded;
    setExpanded(next);
    void invoke("set_island_expanded", { expanded: next }).catch((error) => {
      console.error("Unable to resize Dorei Island:", error);
      setExpanded(!next);
    });
  };

  return (
    <motion.section
      className={`island ${expanded ? "island-expanded" : "island-collapsed"}`}
      layout
      transition={{
        layout: { type: "spring", stiffness: 285, damping: 30, mass: 0.78 }
      }}
    >
      <motion.button
        className={`island-trigger ${expanded ? "island-trigger-expanded" : "island-trigger-collapsed"}`}
        onClick={toggleIsland}
        aria-expanded={expanded}
        aria-label={expanded ? "Collapse Dorei Island" : "Open Dorei Island"}
        data-tauri-drag-region
        whileHover={{ scale: expanded ? 1 : 1.025 }}
        whileTap={{ scale: 0.965 }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
      >
        {!expanded ? (
          <span className="mascot-notch-frame">
            <motion.img
              src={DOREI_MASCOT_SRC}
              alt="Dorei mascot"
              className="mascot-notch-image"
              draggable={false}
              initial={{ y: -7, opacity: 0.65 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 250, damping: 18 }}
            />
            <span className="notch-bottom-glow" />
          </span>
        ) : (
          <>
            <span className="brand-mark">
              <img src={DOREI_MASCOT_SRC} alt="" draggable={false} />
            </span>
            <span className="brand-copy">
              <span className="island-title">dorei</span>
              <span className="live-indicator" />
            </span>
            <span className="trigger-spacer" />
            <span className="quick-stat"><span>CPU</span><strong>{available ? `${cpu}%` : "--"}</strong></span>
            <span className="quick-divider" />
            <span className="quick-stat"><span>RAM</span><strong>{available ? `${memoryUsed} GB` : "--"}</strong></span>
            <span className="chevron chevron-up">⌄</span>
          </>
        )}
      </motion.button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="island-content"
            initial={{ opacity: 0, y: -10, scale: 0.985, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -7, scale: 0.99, filter: "blur(3px)" }}
            transition={{ type: "spring", stiffness: 330, damping: 30, mass: 0.72 }}
          >
            <div className="panel-heading">
              <div>
                <span className="eyebrow">D O R E I&nbsp; / &nbsp;SYSTEM</span>
                <h2>Your machine</h2>
              </div>
              <span className={`connection-state ${available ? "connected" : ""}`}>
                <i />{available ? "LIVE" : "CONNECTING"}
              </span>
            </div>

            <div className="metrics-grid">
              <article className="metric-card cpu-card">
                <div className="metric-topline"><span>PROCESSOR</span><span className="metric-symbol">◉</span></div>
                <div className="metric-value">{available ? `${cpu}%` : "--"}</div>
                <div className="metric-track"><span style={{ width: `${Math.min(metrics.cpu_usage, 100)}%` }} /></div>
                <small>Current utilization</small>
              </article>

              <article className="metric-card memory-card">
                <div className="metric-topline"><span>MEMORY</span><span className="metric-symbol">▤</span></div>
                <div className="metric-value">{available ? <>{memoryUsed} <small>GB</small></> : "--"}</div>
                <div className="metric-track"><span style={{ width: `${Math.min(memoryPercent, 100)}%` }} /></div>
                <small>{available ? `of ${memoryTotal} GB total` : "Waiting for system data"}</small>
              </article>

              <article className="detail-card">
                <span className="detail-icon">⌘</span>
                <div><small>RUNNING PROCESSES</small><strong>{available ? metrics.process_count : "--"}</strong></div>
              </article>
              <article className="detail-card">
                <span className="detail-icon">◷</span>
                <div><small>SYSTEM UPTIME</small><strong>{available ? formatUptime(metrics.uptime_seconds) : "--"}</strong></div>
              </article>
            </div>

            <div className="panel-footer">
              <span><i className="footer-pulse" /> Dorei Core</span>
              <span>Running locally · Private by design</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
