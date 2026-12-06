mod system;

use system::SystemMetrics;

#[tauri::command]
fn get_system_metrics() -> Result<SystemMetrics, String> {
    system::collect_metrics()
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_system_metrics])
        .run(tauri::generate_context!())
        .expect("error while running Dorei");
}
