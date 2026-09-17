// Sezgisel markdown parser: mevcut insan-yazımı dosyaları tiplenmiş veriye çevirir.
// `json ales` bloğu eklenene kadarki yedek yol. Kırılmaz olmaya çalışır (panik yok).
use crate::model::*;
use regex::Regex;

pub fn slugify(s: &str) -> String {
    let mut out = String::new();
    for ch in s.chars() {
        let c = match ch {
            'ç' | 'Ç' => 'c',
            'ğ' | 'Ğ' => 'g',
            'ı' | 'İ' | 'I' => 'i',
            'ö' | 'Ö' => 'o',
            'ş' | 'Ş' => 's',
            'ü' | 'Ü' => 'u',
            _ => ch,
        };
        if c.is_ascii_alphanumeric() {
            out.push(c.to_ascii_lowercase());
        } else {
            out.push('-');
        }
    }
    // ardışık '-' sadeleştir
    let mut collapsed = String::new();
    let mut prev_dash = false;
    for c in out.chars() {
        if c == '-' {
            if !prev_dash {
                collapsed.push('-');
            }
            prev_dash = true;
        } else {
            collapsed.push(c);
            prev_dash = false;
        }
    }
    collapsed.trim_matches('-').to_string()
}

fn slug_two(title: &str) -> String {
    slugify(title)
        .split('-')
        .filter(|s| !s.is_empty())
        .take(2)
        .collect::<Vec<_>>()
        .join("-")
}

pub fn target_seconds(s: &str) -> u32 {
    let re = Regex::new(r"~?\s*([0-9]+(?:[.,][0-9]+)?)\s*(dk|dakika|sn|saniye)").unwrap();
    if let Some(c) = re.captures(s) {
        let num: f32 = c[1].replace(',', ".").parse().unwrap_or(0.0);
        let unit = &c[2];
        if unit.starts_with("dk") || unit.starts_with("dak") {
            return (num * 60.0) as u32;
        }
        return num as u32;
    }
    90
}

fn clean_hero(s: &str) -> String {
    let s = s.trim();
    let s = s.trim_start_matches('🧠').trim();
    let s = s
        .strip_prefix("**Kafanı nasıl çalıştır:**")
        .unwrap_or(s)
        .trim();
    let s = s
        .strip_prefix("**Kafanı nasıl çalıştır**")
        .unwrap_or(s)
        .trim();
    s.to_string()
}

fn bullet<'a>(rest: &'a str, key: &str) -> Option<String> {
    if rest.starts_with(key) {
        if let Some(idx) = rest.find(':') {
            return Some(rest[idx + 1..].trim().to_string());
        }
    }
    None
}

struct CB {
    id: String,
    title: String,
    status: String,
    target: u32,
    hero: String,
    hero_open: bool,
    shortcut: Option<String>,
    recognition: Option<String>,
    trap: Option<String>,
    example: Option<String>,
}

impl CB {
    fn build(self) -> ReflexCard {
        let due = match self.status.as_str() {
            "RED" => 0,
            "YELLOW" => 2,
            _ => 5,
        };
        ReflexCard {
            topic: slug_two(&self.title),
            zone: status_zone(&self.status),
            id: self.id,
            title: self.title,
            status: self.status,
            target_seconds: self.target,
            hero: self.hero,
            shortcut: self.shortcut,
            recognition: self.recognition,
            trap: self.trap,
            example: self.example,
            due_days: due,
        }
    }
}

pub fn parse_cards(md: &str) -> Vec<ReflexCard> {
    let re_g = Regex::new(r"^-\s*\*\*(G\d+)\s*·\s*(.+?)\*\*\s*—\s*(.+)$").unwrap();
    let mut cards: Vec<ReflexCard> = Vec::new();
    let mut status = String::from("GREEN");
    let mut cur: Option<CB> = None;

    for raw in md.lines() {
        let line = raw.trim_end();
        let trimmed = line.trim_start();

        if trimmed.starts_with("## ") {
            if line.contains('🔴') {
                status = "RED".into();
            } else if line.contains('🟡') {
                status = "YELLOW".into();
            } else if line.contains('🟢') {
                status = "GREEN".into();
            }
            continue;
        }

        // 🟡 satır-içi G kartları
        if let Some(c) = re_g.captures(trimmed) {
            if let Some(b) = cur.take() {
                cards.push(b.build());
            }
            let hero_raw = c[3].to_string();
            let example = Regex::new(r"\((S\d+[^)]*)\)")
                .ok()
                .and_then(|r| r.captures(&hero_raw).map(|m| m[1].to_string()));
            cards.push(
                CB {
                    id: c[1].to_string(),
                    title: c[2].trim().to_string(),
                    status: "YELLOW".into(),
                    target: 45,
                    hero: clean_hero(&hero_raw),
                    hero_open: false,
                    shortcut: None,
                    recognition: None,
                    trap: None,
                    example,
                }
                .build(),
            );
            continue;
        }

        if let Some(head) = trimmed.strip_prefix("### ") {
            if let Some(b) = cur.take() {
                cards.push(b.build());
            }
            let head = head.trim();
            let (id, remainder) = match head.split_once(" — ") {
                Some((a, b)) => (a.trim().to_string(), b),
                None => (
                    head.split_whitespace().next().unwrap_or("").to_string(),
                    head,
                ),
            };
            let title = remainder.split(" · ").next().unwrap_or(remainder).trim().to_string();
            cur = Some(CB {
                id,
                title,
                status: status.clone(),
                target: target_seconds(head),
                hero: String::new(),
                hero_open: false,
                shortcut: None,
                recognition: None,
                trap: None,
                example: None,
            });
            continue;
        }

        if let Some(c) = cur.as_mut() {
            if line.contains('🧠') && c.hero.is_empty() {
                c.hero = clean_hero(line);
                c.hero_open = true;
            } else if let Some(rest) = trimmed.strip_prefix("- ") {
                c.hero_open = false;
                if let Some(v) = bullet(rest, "Kısayol") {
                    c.shortcut.get_or_insert(v);
                } else if let Some(v) = bullet(rest, "Tanıma sinyali") {
                    c.recognition.get_or_insert(v);
                } else if let Some(v) = bullet(rest, "Tuzak") {
                    c.trap.get_or_insert(v);
                } else if let Some(v) = bullet(rest, "Örnek") {
                    c.example.get_or_insert(v);
                }
            } else if c.hero_open && !trimmed.is_empty() && !trimmed.starts_with('#') {
                // sarılan hero satırının devamı
                c.hero.push(' ');
                c.hero.push_str(trimmed);
            } else if trimmed.is_empty() {
                c.hero_open = false;
            }
        }
    }
    if let Some(b) = cur.take() {
        cards.push(b.build());
    }
    cards
}

// '|' ile böl ama backtick içindeki '|' karakterlerini yok say.
fn split_pipes(line: &str) -> Vec<String> {
    let mut cells = Vec::new();
    let mut cur = String::new();
    let mut in_code = false;
    for ch in line.chars() {
        match ch {
            '`' => {
                in_code = !in_code;
                cur.push(ch);
            }
            '|' if !in_code => {
                cells.push(cur.trim().to_string());
                cur = String::new();
            }
            _ => cur.push(ch),
        }
    }
    cells.push(cur.trim().to_string());
    cells
}

pub fn parse_errors(md: &str) -> Vec<ErrorEntry> {
    let id_re = Regex::new(r"^H\d+$").unwrap();
    let mut out = Vec::new();
    for line in md.lines() {
        let l = line.trim();
        if !l.starts_with('|') {
            continue;
        }
        let cells: Vec<String> = split_pipes(l)
            .into_iter()
            .filter(|c| !c.is_empty())
            .collect();
        if cells.len() < 5 {
            continue;
        }
        if !id_re.is_match(&cells[0]) {
            continue;
        }
        let freq = cells[4].chars().filter(|c| *c == '●').count() as u32;
        out.push(ErrorEntry {
            id: cells[0].clone(),
            mistake: cells[1].clone(),
            location: cells[2].clone(),
            remedy: cells[3].clone(),
            frequency: freq.max(1),
        });
    }
    out
}

pub fn parse_drill(md: &str, trick: &str) -> Option<DrillSet> {
    let mut title = trick.to_string();
    let mut set_no = 1u32;
    let mut level = 1u32;
    let mut reminder = String::new();
    let target = target_seconds(md);

    // Başlık satırı: "# Mutlak Değer — Set 01 · Seviye: 2 · Hedef: ~60 sn/soru"
    if let Some(h) = md.lines().find(|l| l.starts_with("# ")) {
        let head = h.trim_start_matches('#').trim();
        if let Some((t, _)) = head.split_once(" — ") {
            title = t.trim().to_string();
        }
        if let Some(c) = Regex::new(r"Set\s*0*(\d+)").unwrap().captures(head) {
            set_no = c[1].parse().unwrap_or(1);
        }
        if let Some(c) = Regex::new(r"Seviye:?\s*(\d+)").unwrap().captures(head) {
            level = c[1].parse().unwrap_or(1);
        }
    }
    if let Some(h) = md.lines().find(|l| l.contains('🧠')) {
        reminder = clean_hero(h)
            .trim_start_matches("**Hatırlatma")
            .to_string();
        // "Hatırlatma (R1):**" başlığını at
        if let Some(idx) = reminder.find(":**") {
            reminder = reminder[idx + 3..].trim().to_string();
        }
    }

    // Sorular: "1) prompt" + sonraki satırda "A) .. B) .."
    let q_head = Regex::new(r"^(\d+)\)\s+(.*\S)\s*$").unwrap();
    let opt_re = Regex::new(r"([A-E])\)\s*([^\sA-E][^\s]*)").unwrap();
    let ans_re = Regex::new(r"^(\d+)\)\s*\*\*([A-E])\)[^*]*\*\*\s*(.*)$").unwrap();

    let lines: Vec<&str> = md.lines().collect();
    let mut questions: Vec<DrillQuestion> = Vec::new();
    let mut in_details = false;

    for i in 0..lines.len() {
        let l = lines[i];
        let lt = l.trim();
        if lt.contains("<details>") {
            in_details = true;
        }
        if !in_details {
            if let Some(c) = q_head.captures(lt) {
                // sonraki dolu satır seçenekler mi?
                let no: u32 = c[1].parse().unwrap_or(0);
                let prompt = c[2].trim().to_string();
                let mut options = Vec::new();
                for j in (i + 1)..lines.len().min(i + 4) {
                    let cand = lines[j].trim();
                    if cand.is_empty() {
                        continue;
                    }
                    for oc in opt_re.captures_iter(cand) {
                        options.push(DrillOption {
                            label: oc[1].to_string(),
                            text: oc[2].to_string(),
                        });
                    }
                    break;
                }
                if !options.is_empty() {
                    questions.push(DrillQuestion {
                        no,
                        prompt,
                        options,
                        correct: String::new(),
                        reflex_note: String::new(),
                    });
                }
            }
        } else if let Some(c) = ans_re.captures(lt) {
            let no: u32 = c[1].parse().unwrap_or(0);
            let label = c[2].to_string();
            let note = c[3].trim().to_string();
            if let Some(q) = questions.iter_mut().find(|q| q.no == no) {
                q.correct = label;
                q.reflex_note = note;
            }
        }
    }

    if questions.is_empty() {
        return None;
    }
    // cevabı çözülemeyen soruları düşür
    questions.retain(|q| !q.correct.is_empty());
    if questions.is_empty() {
        return None;
    }

    Some(DrillSet {
        trick: trick.to_string(),
        title,
        set_no,
        level,
        target_seconds: if target > 0 { target } else { 60 },
        reminder,
        questions,
    })
}
