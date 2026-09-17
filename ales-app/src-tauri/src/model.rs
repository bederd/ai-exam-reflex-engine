// Frontend (types.ts) ile birebir aynı şekle serialize olur (camelCase).
use serde::Serialize;
use std::collections::HashMap;

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct ReflexCard {
    pub id: String,
    pub title: String,
    pub topic: String,
    pub status: String, // "RED" | "YELLOW" | "GREEN"
    pub target_seconds: u32,
    pub hero: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub shortcut: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub recognition: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub trap: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub example: Option<String>,
    pub zone: f32,
    pub due_days: i32,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct ErrorEntry {
    pub id: String,
    pub mistake: String,
    #[serde(rename = "where")]
    pub location: String,
    pub remedy: String,
    pub frequency: u32,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct WeakTopic {
    pub card_id: String,
    pub title: String,
    pub verdict: String,
    pub zone: f32,
    pub topic: String,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Contributor {
    pub name: String,
    pub value: String,
    pub verdict: String,
    pub zone: f32,
    pub spark: Vec<u32>,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct DrillOption {
    pub label: String,
    pub text: String,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct DrillQuestion {
    pub no: u32,
    pub prompt: String,
    pub options: Vec<DrillOption>,
    pub correct: String,
    pub reflex_note: String,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct DrillSet {
    pub trick: String,
    pub title: String,
    pub set_no: u32,
    pub level: u32,
    pub target_seconds: u32,
    pub reminder: String,
    pub questions: Vec<DrillQuestion>,
}

#[derive(Serialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct Workspace {
    pub score: u32,
    pub score_verdict: String,
    pub score_delta: String,
    pub streak_days: u32,
    pub contributors: Vec<Contributor>,
    pub weak_topics: Vec<WeakTopic>,
    pub weekly_bars: Vec<u32>,
    pub heatmap: Vec<u8>,
    pub cards: Vec<ReflexCard>,
    pub errors: Vec<ErrorEntry>,
    pub drills: HashMap<String, DrillSet>,
}

pub fn status_zone(status: &str) -> f32 {
    match status {
        "RED" => 0.20,
        "YELLOW" => 0.70,
        _ => 0.82,
    }
}
