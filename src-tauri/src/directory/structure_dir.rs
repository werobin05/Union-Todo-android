
use serde::{Serialize, Deserialize};

#[derive(Serialize, Deserialize, Clone)]
pub struct DirectoryEntry {
    pub directory_id: u32,
    pub directory_name: String,
    pub directory_path: String,
}