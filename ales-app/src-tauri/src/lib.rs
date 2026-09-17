mod engine;
mod model;
mod parse;
mod workspace;

use model::Workspace;
use std::path::PathBuf;
use std::sync::Mutex;
use tauri::{Emitter, Manager, State};

struct AppState {
    root: Mutex<PathBuf>,
}

fn detect_root() -> PathBuf {
    let mut cands: Vec<PathBuf> = Vec::new();
    if let Ok(cd) = std::env::current_dir() {
        cands.push(cd.clone());
        if let Some(p) = cd.parent() {
            cands.push(p.to_path_buf());
            if let Some(pp) = p.parent() {
                cands.push(pp.to_path_buf());
            }
        }
    }
    cands.push(PathBuf::from(r"C:\Users\Bedirhan\Desktop\ALES"));
    for c in &cands {
        if c.join("refleks-karnesi.md").exists() {
            return c.clone();
        }
    }
    PathBuf::from(r"C:\Users\Bedirhan\Desktop\ALES")
}

fn root_of(state: &State<AppState>) -> PathBuf {
    state.root.lock().unwrap().clone()
}

#[tauri::command]
fn get_root(state: State<AppState>) -> String {
    root_of(&state).to_string_lossy().to_string()
}

#[tauri::command]
fn set_root(state: State<AppState>, path: String) -> Result<Workspace, String> {
    let p = PathBuf::from(&path);
    if !p.join("refleks-karnesi.md").exists() {
        return Err("Bu klasörde refleks-karnesi.md yok — doğru ALES klasörünü seç.".into());
    }
    *state.root.lock().unwrap() = p.clone();
    Ok(workspace::build(&p))
}

#[tauri::command]
fn engine_available() -> bool {
    engine::claude_available()
}

#[tauri::command]
fn load_workspace(state: State<AppState>) -> Workspace {
    workspace::build(&root_of(&state))
}

#[tauri::command]
fn import_images(
    state: State<AppState>,
    sources: Vec<String>,
    exam_name: String,
) -> Result<String, String> {
    let root = root_of(&state);
    let mut slug = parse::slugify(&exam_name);
    if slug.is_empty() {
        slug = "deneme".into();
    }
    let dir = root.join("denemeler").join(&slug).join("gorseller");
    std::fs::create_dir_all(&dir).map_err(|e| format!("klasör oluşturulamadı: {e}"))?;
    for (i, s) in sources.iter().enumerate() {
        let src = PathBuf::from(s);
        let ext = src
            .extension()
            .and_then(|e| e.to_str())
            .unwrap_or("jpg")
            .to_lowercase();
        let dest = dir.join(format!("sayfa-{:02}.{}", i + 1, ext));
        std::fs::copy(&src, &dest).map_err(|e| format!("kopyalanamadı: {e}"))?;
    }
    Ok(slug)
}

#[tauri::command]
async fn analyze_exam(
    state: State<'_, AppState>,
    app: tauri::AppHandle,
    exam: Option<String>,
) -> Result<Workspace, String> {
    let root = root_of(&state);
    let _ = app.emit("engine:started", "analiz");
    let prompt = match exam {
        Some(e) if !e.is_empty() => format!(
            "analiz-protokolu.md ve BASLA.md dosyalarını oku. Sonra 'denemeler/{e}' klasöründeki \
             gorseller/ fotoğraflarını analiz et; analiz.md üret ve refleks-karnesi.md ile \
             hata-defteri.md'yi güncelle. Sade ve kısa tut."
        ),
        _ => "analiz-protokolu.md ve BASLA.md dosyalarını oku. denemeler/ altındaki en son \
              eklenen denemeyi analiz et; analiz.md üret ve refleks-karnesi.md ile hata-defteri.md'yi \
              güncelle. Sade ve kısa tut."
            .to_string(),
    };
    let root2 = root.clone();
    let res = tauri::async_runtime::spawn_blocking(move || engine::run_claude(&root2, &prompt))
        .await
        .map_err(|e| e.to_string())?;
    match res {
        Ok(_) => {
            let _ = app.emit("engine:done", "analiz");
            Ok(workspace::build(&root))
        }
        Err(e) => {
            let _ = app.emit("engine:error", &e);
            Err(e)
        }
    }
}

#[tauri::command]
async fn generate_drill(
    state: State<'_, AppState>,
    app: tauri::AppHandle,
    trick: String,
) -> Result<Workspace, String> {
    let root = root_of(&state);
    let _ = app.emit("engine:started", "drill");
    let prompt = format!(
        "soru-uret-protokolu.md ve refleks-karnesi.md dosyalarını oku. '{trick}' trick'i için \
         5 yeni soru üret ve 'alistirmalar/{trick}/' altına yeni bir set-XX.md olarak kaydet; \
         cevapları <details> içinde gizle."
    );
    let root2 = root.clone();
    let res = tauri::async_runtime::spawn_blocking(move || engine::run_claude(&root2, &prompt))
        .await
        .map_err(|e| e.to_string())?;
    match res {
        Ok(_) => {
            let _ = app.emit("engine:done", "drill");
            Ok(workspace::build(&root))
        }
        Err(e) => {
            let _ = app.emit("engine:error", &e);
            Err(e)
        }
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            app.manage(AppState {
                root: Mutex::new(detect_root()),
            });
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_root,
            set_root,
            engine_available,
            load_workspace,
            import_images,
            analyze_exam,
            generate_drill
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
