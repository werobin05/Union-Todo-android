use std::fs;
use tauri::{AppHandle, Manager};
use tauri::path::BaseDirectory;

use crate::directory::structure_dir::DirectoryEntry;

#[tauri::command]
pub async fn add_dir(directory_name: String, app_handle: AppHandle) -> Result<DirectoryEntry, String> {
    let base_dir = app_handle
        .path()
        .resolve("directory", BaseDirectory::AppData)
        .map_err(|_| "Не удалось получить путь к данным приложения")?;
    
    let base_path = base_dir.join(&directory_name);
    let json_path = base_dir.join("directory.json");

    if base_path.exists() {
        return Err("Такая директория уже существует".into());
    }

    fs::create_dir_all(&base_path).map_err(|e| e.to_string())?;

    let mut entries: Vec<DirectoryEntry> = if json_path.exists() {
        let data = fs::read_to_string(&json_path).map_err(|e| e.to_string())?;
        serde_json::from_str(&data).unwrap_or_default()
    } else {
        vec![]
    };

    let new_id = entries.last().map(|e| e.directory_id + 1).unwrap_or(1);
    let entry = DirectoryEntry {
        directory_id: new_id,
        directory_name: directory_name,
        directory_path: base_path.to_string_lossy().to_string(),
    };
    
    entries.push(entry.clone());
    let json = serde_json::to_string_pretty(&entries)
        .map_err(|e| e.to_string())?;
    fs::write(&json_path, json).map_err(|e| e.to_string())?;

    Ok(entry)
}