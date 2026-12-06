use serde::Serialize;
use std::sync::{Mutex, OnceLock};
use sysinfo::System;

static SYSTEM: OnceLock<Mutex<System>> = OnceLock::new();

#[derive(Debug, Clone, Serialize)]
pub struct SystemMetrics {
    pub cpu_usage: f32,
    pub memory_total: u64,
    pub memory_used: u64,
    pub process_count: usize,
    pub uptime_seconds: u64,
}

/// Collect a snapshot using a persistent sampler so CPU utilization is
/// calculated across refreshes rather than from a newly-created System.
pub fn collect_metrics() -> Result<SystemMetrics, String> {
    let system = SYSTEM.get_or_init(|| Mutex::new(System::new_all()));
    let mut system = system.lock().map_err(|error| error.to_string())?;
    system.refresh_all();

    Ok(SystemMetrics {
        cpu_usage: system.global_cpu_usage(),
        memory_total: system.total_memory(),
        memory_used: system.used_memory(),
        process_count: system.processes().len(),
        uptime_seconds: System::uptime(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn metrics_are_non_negative_and_memory_is_consistent() {
        let metrics = collect_metrics().expect("system metrics should be available");
        assert!(metrics.cpu_usage >= 0.0);
        assert!(metrics.memory_used <= metrics.memory_total);
        assert!(metrics.process_count > 0);
    }
}
