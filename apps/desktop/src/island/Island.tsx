import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { invoke } from "@tauri-apps/api/core";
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
    });
  };

  return (
    <motion.section
      className={`island ${expanded ? "island-expanded" : "island-collapsed"}`}
      initial={false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
    >
      <button
        className="island-trigger"
        onClick={toggleIsland}
        aria-expanded={expanded}
        aria-label={expanded ? "Collapse Dorei Island" : "Expand Dorei Island"}
        data-tauri-drag-region
      >
        <span className="brand-mark">d</span>
        <span className="brand-copy">
          <span className="island-title">dorei</span>
          <span className="live-indicator" />
        </span>
        <span className="trigger-spacer" />
        <span className="quick-stat"><span>CPU</span><strong>{available ? `${cpu}%` : "--"}</strong></span>
        <span className="quick-divider" />
        <span className="quick-stat"><span>RAM</span><strong>{available ? `${memoryUsed} GB` : "--"}</strong></span>
        <span className={`chevron ${expanded ? "chevron-up" : ""}`}>⌄</span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="island-content"
            initial={{ opacity: 0, y: -8, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.99 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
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
