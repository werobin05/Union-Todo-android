use std::fs;
use tauri::{AppHandle, Manager};
use tauri::path::BaseDirectory;

use crate::directory::structure_dir::DirectoryEntry;

#[tauri::command]
pub fn find_directory(app_handle: AppHandle) -> Result<Vec<DirectoryEntry>, String> {
    let json_path = app_handle
        .path()
        .resolve("directory/directory.json", BaseDirectory::AppData)
        .map_err(|e| e.to_string())?;

    println!("📂 Чтение JSON: {}", json_path.display());

    if !json_path.exists() {
        if let Some(parent) = json_path.parent() {
            fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        fs::write(&json_path, "[]").map_err(|e| e.to_string())?;
        return Ok(Vec::new());
    }

    let data = fs::read_to_string(&json_path).map_err(|e| e.to_string())?;
    let entries: Vec<DirectoryEntry> = serde_json::from_str(&data).unwrap_or_default();

    Ok(entries)
}
