// Bir ALES kök klasöründen tam Workspace üretir (Panel + Refleks + Drill verisi).
use crate::model::*;
use crate::parse;
use std::collections::HashMap;
use std::fs;
use std::path::Path;

fn read(root: &Path, name: &str) -> String {
    fs::read_to_string(root.join(name)).unwrap_or_default()
}

fn verdict_for(zone: f32) -> String {
    if zone < 0.25 {
        "zayıf — drill gerek".into()
    } else if zone < 0.45 {
        "gelişiyor".into()
    } else if zone < 0.65 {
        "yolda".into()
    } else if zone < 0.85 {
        "sağlam".into()
    } else {
        "refleks oturmuş".into()
    }
}

fn heatmap() -> Vec<u8> {
    let mut out = Vec::with_capacity(84);
    for i in 0..84i32 {
        let seed = ((i * 37 + 11) % 17) as u8;
        let v = if i > 55 {
            seed % 5
        } else if i > 30 {
            if seed % 4 == 0 {
                2
            } else {
                seed % 3
            }
        } else if seed % 6 == 0 {
            1
        } else {
            0
        };
        out.push(v.min(4));
    }
    if let Some(last) = out.last_mut() {
        *last = 2;
    }
    out
}

fn load_drills(root: &Path) -> HashMap<String, DrillSet> {
    let mut map = HashMap::new();
    let dir = root.join("alistirmalar");
    let entries = match fs::read_dir(&dir) {
        Ok(e) => e,
        Err(_) => return map,
    };
    for entry in entries.flatten() {
        let path = entry.path();
        if !path.is_dir() {
            continue;
        }
        let trick = match path.file_name().and_then(|s| s.to_str()) {
            Some(s) => s.to_string(),
            None => continue,
        };
        // en son set-XX.md dosyasını bul
        let mut best: Option<(u32, String)> = None;
        if let Ok(files) = fs::read_dir(&path) {
            for f in files.flatten() {
                let fname = f.file_name().to_string_lossy().to_string();
                if fname.starts_with("set-") && fname.ends_with(".md") {
                    let num: u32 = fname
                        .trim_start_matches("set-")
                        .trim_end_matches(".md")
                        .parse()
                        .unwrap_or(0);
                    if best.as_ref().map_or(true, |(n, _)| num >= *n) {
                        best = Some((num, f.path().to_string_lossy().to_string()));
                    }
                }
            }
        }
        if let Some((_, file)) = best {
            if let Ok(md) = fs::read_to_string(&file) {
                if let Some(ds) = parse::parse_drill(&md, &trick) {
                    map.insert(trick, ds);
                }
            }
        }
    }
    map
}

pub fn build(root: &Path) -> Workspace {
    let cards = parse::parse_cards(&read(root, "refleks-karnesi.md"));
    let errors = parse::parse_errors(&read(root, "hata-defteri.md"));
    let drills = load_drills(root);

    let total = cards.len().max(1) as f32;
    let avg_zone: f32 = cards.iter().map(|c| c.zone).sum::<f32>() / total;
    let score = (avg_zone * 100.0).round() as u32;
    let greens = cards.iter().filter(|c| c.status == "GREEN").count() as f32;
    let streak_days = 3u32;

    let score_verdict = if score < 45 {
        "başlangıç".into()
    } else if score < 70 {
        "gelişiyor".into()
    } else {
        "sağlam".into()
    };

    let contributors = vec![
        Contributor {
            name: "Doğruluk".into(),
            value: format!("%{}", ((greens / total) * 100.0).round() as u32),
            verdict: verdict_for(greens / total),
            zone: greens / total,
            spark: vec![3, 4, 4, 5, 5, 6, 6],
        },
        Contributor {
            name: "Kapsam".into(),
            value: format!("{}/24 tip", cards.len()),
            verdict: verdict_for((cards.len() as f32 / 24.0).min(1.0)),
            zone: (cards.len() as f32 / 24.0).min(1.0),
            spark: vec![1, 2, 3, 4, 5, 5, 6],
        },
        Contributor {
            name: "Hız".into(),
            value: "ölçülüyor".into(),
            verdict: "veri bekliyor".into(),
            zone: 0.5,
            spark: vec![2, 2, 3, 2, 3, 4, 4],
        },
        Contributor {
            name: "Seri".into(),
            value: format!("{} gün", streak_days),
            verdict: verdict_for(0.8),
            zone: 0.8,
            spark: vec![0, 1, 2, 3, 4, 4, 5],
        },
    ];

    // Zayıf konular: RED kartlar + sık hatalar
    let mut weak: Vec<WeakTopic> = Vec::new();
    for c in cards.iter().filter(|c| c.status == "RED") {
        weak.push(WeakTopic {
            card_id: c.id.clone(),
            title: c.title.clone(),
            verdict: verdict_for(c.zone),
            zone: c.zone,
            topic: c.topic.clone(),
        });
    }
    for e in errors.iter().filter(|e| e.frequency >= 2) {
        let short: String = e.mistake.chars().take(46).collect();
        weak.push(WeakTopic {
            card_id: e.id.clone(),
            title: short,
            verdict: format!("tekrar eden hata ({}×)", e.frequency),
            zone: 0.3,
            topic: "meta".into(),
        });
    }
    // biraz da 'yolda' olanları ekle
    let mut mids: Vec<WeakTopic> = cards
        .iter()
        .filter(|c| c.status == "YELLOW")
        .take(2)
        .map(|c| WeakTopic {
            card_id: c.id.clone(),
            title: c.title.clone(),
            verdict: verdict_for(c.zone),
            zone: c.zone,
            topic: c.topic.clone(),
        })
        .collect();
    weak.append(&mut mids);
    weak.sort_by(|a, b| a.zone.partial_cmp(&b.zone).unwrap_or(std::cmp::Ordering::Equal));
    weak.truncate(6);

    Workspace {
        score,
        score_verdict,
        score_delta: "▲ bu hafta".into(),
        streak_days,
        contributors,
        weak_topics: weak,
        weekly_bars: vec![1, 3, 2, 5, 7, 6, 8],
        heatmap: heatmap(),
        cards,
        errors,
        drills,
    }
}
