mod system;

use system::SystemMetrics;
use tauri::{Manager, PhysicalPosition, PhysicalSize, WebviewWindow};

#[tauri::command]
fn get_system_metrics() -> Result<SystemMetrics, String> {
    system::collect_metrics()
}

#[tauri::command]
fn set_island_expanded(expanded: bool, window: WebviewWindow) -> Result<(), String> {
    let (width, height) = if expanded { (560_u32, 330_u32) } else { (520_u32, 76_u32) };

    if let Ok(Some(monitor)) = window.current_monitor() {
        let monitor_width = monitor.size().width;
        let x = ((monitor_width.saturating_sub(width)) / 2) as i32;
        window
            .set_position(PhysicalPosition::new(x, 12))
            .map_err(|error| error.to_string())?;
    }

    window
        .set_size(PhysicalSize::new(width, height))
        .map_err(|error| error.to_string())?;

    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_system_metrics, set_island_expanded])
        .setup(|app| {
            if let Some(window) = app.get_webview_window("main") {
                if let Ok(Some(monitor)) = window.current_monitor() {
                    let width = 520_u32;
                    let x = ((monitor.size().width.saturating_sub(width)) / 2) as i32;
                    let _ = window.set_position(PhysicalPosition::new(x, 12));
                }
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Dorei");
}
