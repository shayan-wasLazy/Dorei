use serde::Serialize;
use sysinfo::System;

#[derive(Debug, Clone, Serialize)]
pub struct SystemMetrics {
    pub cpu_usage: f32,
    pub memory_total: u64,
    pub memory_used: u64,
    pub process_count: usize,
    pub uptime_seconds: u64,
}

/// Collect a fresh snapshot of basic host metrics.
///
/// Memory values are reported in bytes. CPU utilization is a percentage.
pub fn collect_metrics() -> Result<SystemMetrics, String> {
    let mut system = System::new_all();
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
