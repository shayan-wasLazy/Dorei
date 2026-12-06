import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Metric } from "../components/Metric";
import { useSystemMetrics } from "../hooks/useSystemMetrics";

export function Island() {
  const [expanded, setExpanded] = useState(false);
  const { metrics, memoryPercent, available } = useSystemMetrics();

  const cpu = metrics.cpu_usage.toFixed(0);
  const memoryUsed = (metrics.memory_used / 1024 ** 3).toFixed(1);
  const memoryTotal = (metrics.memory_total / 1024 ** 3).toFixed(1);

  return (
    <motion.section
      className={`island ${expanded ? "island-expanded" : ""}`}
      layout
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
    >
      <button
        className="island-trigger"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-label={expanded ? "Collapse Dorei Island" : "Expand Dorei Island"}
        data-tauri-drag-region
      >
        <span className="brand-mark">d</span>
        <span className="island-title">dorei</span>
        <span className="live-indicator" />
        <span className="island-summary">
          {available ? `CPU ${cpu}%` : "CORE"}
        </span>
        <span className={`chevron ${expanded ? "chevron-up" : ""}`}>⌄</span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            className="island-content"
            initial={{ opacity: 0, y: -7 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.16 }}
          >
            <div className="section-heading">
              <div>
                <span className="eyebrow">SYSTEM OVERVIEW</span>
                <h2>Your machine</h2>
              </div>
              <span className={`connection-state ${available ? "connected" : ""}`}>
                {available ? "LIVE" : "WAITING"}
              </span>
            </div>

            <div className="metrics-grid">
              <Metric label="CPU" value={available ? `${cpu}%` : "--"} percent={metrics.cpu_usage} detail="Total utilization" />
              <Metric label="MEMORY" value={available ? `${memoryUsed} GB` : "--"} percent={memoryPercent} detail={available ? `of ${memoryTotal} GB` : "Waiting for core"} />
            </div>

            <div className="system-footer">
              <span>{available ? `${metrics.process_count} processes` : "Start the desktop app to connect Rust"}</span>
              <span>Dorei Core · Rust</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
