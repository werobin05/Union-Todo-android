use serde::{Serialize, Deserialize};

#[derive(Serialize, Deserialize, Clone)]
pub struct TaskEntry {
    pub task_id: u32,
    pub task_name: String,
    pub status: TaskStatus,
}

#[derive(Serialize, Deserialize, Clone)]
#[serde(rename_all = "PascalCase")]
pub enum TaskStatus {
    Pending,
    Done,
    Close,
}