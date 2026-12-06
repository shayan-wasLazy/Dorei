import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

export type SystemMetrics = {
  cpu_usage: number;
  memory_total: number;
  memory_used: number;
  process_count: number;
  uptime_seconds: number;
};

const emptyMetrics: SystemMetrics = {
  cpu_usage: 0,
  memory_total: 0,
  memory_used: 0,
  process_count: 0,
  uptime_seconds: 0
};

export function useSystemMetrics() {
  const [metrics, setMetrics] = useState<SystemMetrics>(emptyMetrics);
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let active = true;

    const refresh = async () => {
      try {
        const result = await invoke<SystemMetrics>("get_system_metrics");
        if (active) {
          setMetrics(result);
          setAvailable(true);
        }
      } catch {
        // In browser-only Vite preview there is no Tauri command handler.
        if (active) setAvailable(false);
      }
    };

    void refresh();
    const timer = window.setInterval(() => void refresh(), 1500);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, []);

  const memoryPercent = metrics.memory_total > 0
    ? (metrics.memory_used / metrics.memory_total) * 100
    : 0;

  return { metrics, memoryPercent, available };
}
