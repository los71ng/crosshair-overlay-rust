//! Загрузка и сохранение профилей прицела в `%APPDATA%\crosshair-overlay\config.json`.
//!
//! В файле хранится [`AppConfig`] — набор именованных профилей и имя активного.
//! Старый формат (один `Crosshair` без обёртки) по-прежнему читается: при
//! загрузке он автоматически превращается в профиль `Default`.

use crate::crosshair::Crosshair;
use anyhow::{Context, Result};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::io::ErrorKind;
use std::path::PathBuf;

/// Имя профиля, который создаётся при первом запуске и при миграции.
pub const DEFAULT_PROFILE: &str = "Default";

/// Весь файл конфигурации: профили и имя активного.
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct AppConfig {
    /// Имя профиля, который был выбран при последнем выходе.
    #[serde(default)]
    pub active_profile: String,
    /// Все профили по именам. Имена непустые и уникальные.
    #[serde(default)]
    pub profiles: HashMap<String, Crosshair>,
}

impl Default for AppConfig {
    fn default() -> Self {
        let mut profiles = HashMap::new();
        profiles.insert(DEFAULT_PROFILE.to_owned(), Crosshair::default());
        Self {
            active_profile: DEFAULT_PROFILE.to_owned(),
            profiles,
        }
    }
}

impl AppConfig {
    /// Приводит конфиг в согласованное состояние после чтения или правки.
    ///
    /// Если профилей нет — создаёт `Default`. Если активного профиля нет
    /// в списке — выбирает первый по алфавиту.
    pub fn normalize(&mut self) {
        if self.profiles.is_empty() {
            *self = Self::default();
            return;
        }

        if !self.profiles.contains_key(&self.active_profile) {
            if let Some(first) = self.profiles.keys().min() {
                self.active_profile = first.clone();
            }
        }
    }

    /// Настройки активного профиля (или дефолтные, если профиль пропал).
    pub fn active_crosshair(&self) -> Crosshair {
        self.profiles
            .get(&self.active_profile)
            .copied()
            .unwrap_or_default()
    }
}

/// Путь к файлу конфигурации.
pub fn config_path() -> Result<PathBuf> {
    let appdata = std::env::var("APPDATA")
        .context("переменная окружения APPDATA не задана (ожидается Windows)")?;
    Ok(PathBuf::from(appdata)
        .join("crosshair-overlay")
        .join("config.json"))
}

/// Читает профили с диска.
///
/// Если файла нет — создаёт конфиг по умолчанию и сразу записывает его.
/// Старый формат (просто `Crosshair`) оборачивается в профиль `Default`.
pub fn load_config() -> Result<AppConfig> {
    let path = config_path()?;
    let text = match fs::read_to_string(&path) {
        Ok(text) => text,
        Err(error) if error.kind() == ErrorKind::NotFound => {
            let config = AppConfig::default();
            save_config(&config)?;
            return Ok(config);
        }
        Err(error) => {
            return Err(error).with_context(|| format!("не удалось прочитать {}", path.display()));
        }
    };

    parse_config(&text).with_context(|| format!("некорректный конфиг {}", path.display()))
}

/// Сохраняет профили на диск, создавая каталог при необходимости.
pub fn save_config(config: &AppConfig) -> Result<()> {
    let path = config_path()?;
    if let Some(dir) = path.parent() {
        fs::create_dir_all(dir)
            .with_context(|| format!("не удалось создать каталог {}", dir.display()))?;
    }
    let text = serde_json::to_string_pretty(config).context("не удалось сериализовать профили")?;
    fs::write(&path, text).with_context(|| format!("не удалось записать {}", path.display()))?;
    Ok(())
}

/// Разбирает JSON в [`AppConfig`], поддерживая старый формат.
///
/// Наличие ключа `profiles` однозначно указывает на новый формат. Так мы не
/// перепутаем его со старым `Crosshair`: у того все поля необязательные, и
/// serde мог бы молча разобрать новый файл как пустой прицел.
fn parse_config(text: &str) -> Result<AppConfig> {
    let value: serde_json::Value = serde_json::from_str(text).context("некорректный JSON")?;

    if value.get("profiles").is_some() {
        let mut config: AppConfig =
            serde_json::from_value(value).context("не удалось разобрать профили")?;
        config.normalize();
        Ok(config)
    } else {
        let crosshair: Crosshair =
            serde_json::from_value(value).context("не удалось разобрать старый конфиг")?;
        let mut profiles = HashMap::new();
        profiles.insert(DEFAULT_PROFILE.to_owned(), crosshair);
        Ok(AppConfig {
            active_profile: DEFAULT_PROFILE.to_owned(),
            profiles,
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn default_has_single_default_profile() {
        let config = AppConfig::default();
        assert_eq!(config.active_profile, DEFAULT_PROFILE);
        assert_eq!(config.profiles.len(), 1);
        assert_eq!(
            config.profiles.get(DEFAULT_PROFILE).copied(),
            Some(Crosshair::default())
        );
    }

    #[test]
    fn old_single_crosshair_becomes_default_profile() {
        let json = r#"{
            "size": 30.0,
            "thickness": 7.0,
            "gap": 9.0,
            "color": [0, 255, 0, 255],
            "visible": true,
            "kind": "Cross"
        }"#;

        let config = parse_config(json).expect("старый конфиг должен читаться");
        assert_eq!(config.active_profile, DEFAULT_PROFILE);
        assert_eq!(config.profiles.len(), 1);
        let crosshair = config.active_crosshair();
        assert_eq!(crosshair, Crosshair::default());
    }

    #[test]
    fn new_format_roundtrip() {
        let mut config = AppConfig::default();
        let second = Crosshair {
            rotation: 45.0,
            ..Crosshair::default()
        };
        config.profiles.insert("AWP".to_owned(), second);
        config.active_profile = "AWP".to_owned();

        let json = serde_json::to_string(&config).expect("сериализация");
        let parsed = parse_config(&json).expect("разбор");
        assert_eq!(parsed.active_profile, "AWP");
        assert_eq!(parsed.profiles.len(), 2);
        assert_eq!(parsed.active_crosshair(), second);
    }

    #[test]
    fn missing_active_profile_falls_back_to_sorted_first() {
        let json = r#"{
            "active_profile": "nope",
            "profiles": {
                "Zulu": {"visible": true},
                "Alpha": {"visible": true}
            }
        }"#;

        let config = parse_config(json).expect("конфиг должен читаться");
        assert_eq!(config.active_profile, "Alpha");
    }

    #[test]
    fn empty_profiles_are_replaced_with_default() {
        let json = r#"{ "active_profile": "X", "profiles": {} }"#;
        let config = parse_config(json).expect("конфиг должен читаться");
        assert_eq!(config.active_profile, DEFAULT_PROFILE);
        assert_eq!(config.profiles.len(), 1);
    }
}
