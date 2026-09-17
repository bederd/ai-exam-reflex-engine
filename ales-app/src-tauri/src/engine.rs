// Yerel Claude CLI'yi (terminaldeki gibi) buton arkasında çalıştırır.
// Windows'ta konsol penceresi flaşlamaz; API anahtarı gerektirmez.
use std::path::Path;
use std::process::Command;

#[cfg(windows)]
const CREATE_NO_WINDOW: u32 = 0x0800_0000;

#[cfg(windows)]
fn claude_cmd(args: &[&str]) -> Command {
    use std::os::windows::process::CommandExt;
    let mut c = Command::new("cmd");
    c.arg("/C").arg("claude").args(args);
    c.creation_flags(CREATE_NO_WINDOW);
    c
}

#[cfg(not(windows))]
fn claude_cmd(args: &[&str]) -> Command {
    let mut c = Command::new("claude");
    c.args(args);
    c
}

pub fn claude_available() -> bool {
    claude_cmd(&["--version"])
        .output()
        .map(|o| o.status.success())
        .unwrap_or(false)
}

/// `claude -p "<prompt>"` — cwd = ALES kökü, düzenlemelere izinli.
pub fn run_claude(root: &Path, prompt: &str) -> Result<String, String> {
    let mut cmd = claude_cmd(&["-p", prompt, "--permission-mode", "acceptEdits"]);
    cmd.current_dir(root);
    let output = cmd
        .output()
        .map_err(|e| format!("claude başlatılamadı: {e}. Claude Code kurulu mu?"))?;
    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
    } else {
        let err = String::from_utf8_lossy(&output.stderr).trim().to_string();
        Err(if err.is_empty() {
            "claude bir hata döndürdü".into()
        } else {
            err
        })
    }
}
