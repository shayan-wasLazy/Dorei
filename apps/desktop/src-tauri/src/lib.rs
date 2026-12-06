mod system;

use std::sync::atomic::{AtomicU64, Ordering};
use std::time::Duration;
use system::SystemMetrics;
use tauri::{Manager, PhysicalPosition, PhysicalSize, WebviewWindow};

static RESIZE_SEQUENCE: AtomicU64 = AtomicU64::new(0);

#[tauri::command]
fn get_system_metrics() -> Result<SystemMetrics, String> {
    system::collect_metrics()
}

/// Smoothly morph the compact top notch into the expanded Dorei panel.
/// The generation counter prevents an earlier animation from fighting a newer toggle.
#[tauri::command]
fn set_island_expanded(expanded: bool, window: WebviewWindow) -> Result<(), String> {
    let (target_width, target_height) = if expanded {
        (560_u32, 360_u32)
    } else {
        (160_u32, 62_u32)
    };

    let start_size = window.outer_size().map_err(|error| error.to_string())?;
    let monitor_bounds = window.current_monitor().ok().flatten().map(|monitor| {
        (
            monitor.position().x,
            monitor.position().y,
            monitor.size().width,
        )
    });
    let generation = RESIZE_SEQUENCE.fetch_add(1, Ordering::Relaxed) + 1;

    std::thread::spawn(move || {
        const STEPS: u32 = 14;
        for step in 1..=STEPS {
            if RESIZE_SEQUENCE.load(Ordering::Relaxed) != generation {
                break;
            }

            let progress = step as f64 / STEPS as f64;
            let eased = 1.0 - (1.0 - progress).powi(3);
            let width = (start_size.width as f64
                + (target_width as f64 - start_size.width as f64) * eased)
                .round()
                .max(1.0) as u32;
            let height = (start_size.height as f64
                + (target_height as f64 - start_size.height as f64) * eased)
                .round()
                .max(1.0) as u32;

            let _ = window.set_size(PhysicalSize::new(width, height));
            if let Some((monitor_x, monitor_y, monitor_width)) = monitor_bounds {
                let x = monitor_x + ((monitor_width.saturating_sub(width)) / 2) as i32;
                let _ = window.set_position(PhysicalPosition::new(x, monitor_y));
            }

            std::thread::sleep(Duration::from_millis(16));
        }
    });

    Ok(())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_system_metrics, set_island_expanded])
        .setup(|app| {
            if let Some(window) = app.get_webview_window("main") {
                if let Ok(Some(monitor)) = window.current_monitor() {
                    let width = 160_u32;
                    let x = monitor.position().x
                        + ((monitor.size().width.saturating_sub(width)) / 2) as i32;
                    let _ = window.set_position(PhysicalPosition::new(x, monitor.position().y));
                }
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Dorei");
}
