// Research integration test; copied ONLY into disposable dsrp checkout by CI.
use local_store::{AppPreferences, LocalStore};

fn flags(p: &AppPreferences) -> [bool; 8] {
    [p.no_typing_animation,p.exact_timestamps,p.unindent,p.fix_codeblock_gap,
     p.reply_timestamp,p.plain_folder_icon,p.no_server_emojis,p.copy_emoji_markdown]
}
fn set(p: &mut AppPreferences, i: usize, value: bool) {
    match i {
        0 => p.no_typing_animation=value, 1 => p.exact_timestamps=value,
        2 => p.unindent=value, 3 => p.fix_codeblock_gap=value,
        4 => p.reply_timestamp=value, 5 => p.plain_folder_icon=value,
        6 => p.no_server_emojis=value, 7 => p.copy_emoji_markdown=value,
        _ => unreachable!()
    }
}
#[test]
fn r18_each_mod_persists_and_disables_across_reopens() {
    let legacy: AppPreferences=serde_json::from_str("{}").unwrap();
    assert_eq!(flags(&legacy),[false;8]);
    let root=std::env::temp_dir().join(format!("r18-mod-prefs-{}",std::process::id()));
    std::fs::create_dir(&root).unwrap();
    let path=root.join("preferences.sqlite3");
    for i in 0..8 {
        let mut want=[false;8];
        {
            let store=LocalStore::open(&path).unwrap();
            let mut p=store.app_preferences().unwrap();
            assert_eq!(flags(&p),want);
            set(&mut p,i,true);
            store.save_app_preferences(&p).unwrap();
        }
        want[i]=true;
        {
            let store=LocalStore::open(&path).unwrap();
            let mut p=store.app_preferences().unwrap();
            assert_eq!(flags(&p),want);
            set(&mut p,i,false);
            store.save_app_preferences(&p).unwrap();
        }
        let store=LocalStore::open(&path).unwrap();
        assert_eq!(flags(&store.app_preferences().unwrap()),[false;8]);
    }
    std::fs::remove_dir_all(root).unwrap();
}
