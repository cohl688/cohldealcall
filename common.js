// ==========================================
// common.js - 全站共用核心模組
// ==========================================

const globalTranslations = {
    'zh-HK': { 
        'nav_home': '主頁','nav_hr': '人力資源',
        'theme_light': '淺色', 'theme_dark': '深色',
        'hr_title': '人力資源控制台', 
        'hr_desc': '上載更表、管理備份，並進入各項目報更頁面。',
        'nav_vv_title': '維港·灣畔', 'nav_vv_desc': 'VV 報更生成',
        'nav_tv_title': '維港·雙鑽', 'nav_tv_desc': 'TV 報更生成',
        'nav_word_title': '出勤紀錄', 'nav_word_desc': 'HR Word 匯出',
        'lbl_upload_pdf': '更表數據管理', 'btn_select_pdf': '點擊上載 PDF 更表', 'pdf_desc': '系統會自動解析員工及更期',
        'lbl_manual_date': '手動設定年份 / 月份', 'btn_apply_manual': '套用手動年月',
        'lbl_manual_year': '年份', 'lbl_manual_month': '月份',
        'btn_clear_manual': '清除手動設定', 'alert_manual_cleared': '已清除手動年月設定，將重新跟隨 PDF 日期。',
        'status_details_success': '({year}年{month}月份，共 {count} 位員工)',
        'lbl_backup': '數據備份與還原', 'btn_export': '備份所有數據', 'btn_import': '還原數據', 'backup_hint': '建議定期備份，以免瀏覽器清理緩存導致數據丟失。',
        'status_waiting': '等待上傳...', 'status_parsing': '正在解析 PDF，請稍候...', 'status_success': '解析成功！', 'status_error': '解析失敗：',
        'alert_date_saved': '已設定手動年份和月份。', 'alert_date_invalid': '請輸入年份和月份',
        'title_vv': '維港·灣畔 報更', 'title_tv': '維港·雙鑽 報更', 'title_word': '出勤紀錄表生成',
        'label_duty_list': '當值名單設定', 'label_date_staff': '日期與人數設定', 'label_showflat': '示範單位設定', 'label_generated_msg': '生成的文案',
        'hint_sales_team': '銷售團隊 (逗號分隔)', 'hint_interns': '實習生 (留空則隱藏)', 'ph_intern_empty': '無實習生請留空',
        'hint_weekday_amb': '平日大使:', 'hint_holiday_amb': '假日大使:', 'hint_cleaner': '清潔人數:',
        'chk_manual_holiday': '手動設為假日', 'btn_add_flat': '+ 新增戶型', 'btn_delete': '刪', 'btn_copy_msg': '複製 (Copy to WhatsApp)',
        'ph_flat_label': '戶型', 'ph_flat_value': '單位號碼', 'ph_remarks': '備註...', 'alert_copied': '已複製', 'alert_copied_fallback': '已複製 (Fallback)',
        'msg_loading': '請先上傳更表或選擇日期...', 
        'lbl_logo': '公司 Logo (只需上載一次)', 'lbl_select_emp': '選擇員工', 'lbl_position': '職位', 'lbl_emp_id': '員工編號', 'btn_export_word': '匯出 Word 出勤記錄表 (.doc)',
        'ph_select_emp': '-- 請選擇員工 --', 'ph_upload_pdf_first': '-- 請先在主頁上傳更表 PDF --', 'alert_no_emp': '請先選擇員工！', 'alert_logo_saved': 'Logo 已成功儲存！',
        'menu_hr_console': '控制台', 'menu_hr_vv': '維港·灣畔 報更', 'menu_hr_tv': '維港·雙鑽 報更', 'menu_hr_word': '出勤紀錄'
    },
    'zh-CN': { 
        'nav_home': '主页','nav_hr': '人力资源',
        'theme_light': '浅色', 'theme_dark': '深色',
        'hr_title': '人力资源控制台', 
        'hr_desc': '上载更表、管理备份，并进入各项目报更页面。',
        'nav_vv_title': '维港湾畔', 'nav_vv_desc': 'VV 报更生成',
        'nav_tv_title': '维港双钻', 'nav_tv_desc': 'TV 报更生成',
        'nav_word_title': '出勤纪录', 'nav_word_desc': 'HR Word 汇出',
        'lbl_upload_pdf': '更表数据管理', 'btn_select_pdf': '点击上载 PDF 更表', 'pdf_desc': '系统会自动解析员工及更期',
        'lbl_manual_date': '手动设定年份 / 月份', 'btn_apply_manual': '套用手动年月',
        'lbl_manual_year': '年份', 'lbl_manual_month': '月份',
        'btn_clear_manual': '清除手动设定', 'alert_manual_cleared': '已清除手动年月设定，将重新跟随 PDF 日期。',
        'status_details_success': '({year}年{month}月份，共 {count} 位员工)',
        'lbl_backup': '数据备份与还原', 'btn_export': '备份所有数据', 'btn_import': '还原数据', 'backup_hint': '建议定期备份，以免浏览器清理缓存导致数据丢失。',
        'status_waiting': '等待上传...', 'status_parsing': '正在解析 PDF，请稍候...', 'status_success': '解析成功！', 'status_error': '解析失败：',
        'alert_date_saved': '已设定手动年份和月份。', 'alert_date_invalid': '请输入年份和月份',
        'title_vv': '维港湾畔 报更', 'title_tv': '维港双钻 报更', 'title_word': '出勤纪录表生成',
        'label_duty_list': '当值名单设定', 'label_date_staff': '日期与人数设定', 'label_showflat': '示范单位设定', 'label_generated_msg': '生成的文案',
        'hint_sales_team': '销售团队 (逗号分隔)', 'hint_interns': '实习生 (留空则隐藏)', 'ph_intern_empty': '无实习生请留空',
        'hint_weekday_amb': '平日大使:', 'hint_holiday_amb': '假日大使:', 'hint_cleaner': '清洁人数:',
        'chk_manual_holiday': '手动设为假日', 'btn_add_flat': '+ 新增户型', 'btn_delete': '删', 'btn_copy_msg': '复制 (Copy to WhatsApp)',
        'ph_flat_label': '户型', 'ph_flat_value': '单位号码', 'ph_remarks': '备注...', 'alert_copied': '已复制', 'alert_copied_fallback': '已复制 (Fallback)',
        'msg_loading': '请先上传更表或选择日期...', 
        'lbl_logo': '公司 Logo (只需上载一次)', 'lbl_select_emp': '选择员工', 'lbl_position': '职位', 'lbl_emp_id': '员工编号', 'btn_export_word': '汇出 Word 出勤记录表 (.doc)',
        'ph_select_emp': '-- 请选择员工 --', 'ph_upload_pdf_first': '-- 请先在主页上传更表 PDF --', 'alert_no_emp': '请先选择员工！', 'alert_logo_saved': 'Logo 已成功储存！',
        'menu_hr_console': '控制台', 'menu_hr_vv': '维港湾畔 报更', 'menu_hr_tv': '维港双钻 报更', 'menu_hr_word': '出勤纪录'
    },
    'en': { 
        'nav_home': 'Home','nav_hr': 'HR',
        'theme_light': 'Light', 'theme_dark': 'Dark',
        'hr_title': 'HR Control Center', 
        'hr_desc': 'Upload roster, manage backups, and access project reports.',
        'nav_vv_title': 'Victoria Voyage', 'nav_vv_desc': 'VV Report',
        'nav_tv_title': 'Twin Victoria', 'nav_tv_desc': 'TV Report',
        'nav_word_title': 'Attendance', 'nav_word_desc': 'Export Word',
        'lbl_upload_pdf': 'Roster Management', 'btn_select_pdf': 'Click to upload PDF', 'pdf_desc': 'System will auto-parse employees and shifts',
        'lbl_manual_date': 'Manual Year / Month', 'btn_apply_manual': 'Apply Manual Date',
        'lbl_manual_year': 'Year', 'lbl_manual_month': 'Month',
        'btn_clear_manual': 'Clear Manual Date', 'alert_manual_cleared': 'Manual date cleared. Will follow PDF date.',
        'status_details_success': '({year}/{month}, {count} employees)',
        'lbl_backup': 'Backup & Restore', 'btn_export': 'Export Data', 'btn_import': 'Import Data', 'backup_hint': 'Please backup regularly to prevent data loss.',
        'status_waiting': 'Waiting for upload...', 'status_parsing': 'Parsing PDF, please wait...', 'status_success': 'Parse success!', 'status_error': 'Parse failed: ',
        'alert_date_saved': 'Manual year and month saved.', 'alert_date_invalid': 'Please enter year and month',
        'title_vv': 'Victoria Voyage Report', 'title_tv': 'Twin Victoria Report', 'title_word': 'Attendance Export',
        'label_duty_list': 'Duty List Settings', 'label_date_staff': 'Date & Staff Settings', 'label_showflat': 'Showflat Settings', 'label_generated_msg': 'Generated Message',
        'hint_sales_team': 'Sales Team (comma separated)', 'hint_interns': 'Interns (leave blank)', 'ph_intern_empty': 'Leave blank if none',
        'hint_weekday_amb': 'Weekday Amb:', 'hint_holiday_amb': 'Holiday Amb:', 'hint_cleaner': 'Cleaners:',
        'chk_manual_holiday': 'Manual Holiday', 'btn_add_flat': '+ Add Flat', 'btn_delete': 'Del', 'btn_copy_msg': 'Copy (to WhatsApp)',
        'ph_flat_label': 'Flat Type', 'ph_flat_value': 'Flat No.', 'ph_remarks': 'Remarks...', 'alert_copied': 'Copied!', 'alert_copied_fallback': 'Copied (Fallback)',
        'msg_loading': 'Please upload roster or select date...', 
        'lbl_logo': 'Company Logo (Upload once)', 'lbl_select_emp': 'Select Employee', 'lbl_position': 'Position', 'lbl_emp_id': 'Emp ID', 'btn_export_word': 'Export Word (.doc)',
        'ph_select_emp': '-- Select Employee --', 'ph_upload_pdf_first': '-- Please upload roster first --', 'alert_no_emp': 'Please select an employee!', 'alert_logo_saved': 'Logo saved successfully!',
        'menu_hr_console': 'Control Center', 'menu_hr_vv': 'Victoria Voyage Report', 'menu_hr_tv': 'Twin Victoria Report', 'menu_hr_word': 'Attendance Export'
    }
};

window.switchLang = function(lang) {
    localStorage.setItem('cohl_lang', lang);
    document.querySelectorAll('.lang-toggle button').forEach(btn => btn.classList.toggle('active-lang', btn.dataset.lang === lang));
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (globalTranslations[lang] && globalTranslations[lang][key]) el.innerHTML = globalTranslations[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (globalTranslations[lang] && globalTranslations[lang][key]) el.placeholder = globalTranslations[lang][key];
    });
    const titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) {
        const key = titleEl.dataset.i18n;
        if (globalTranslations[lang] && globalTranslations[lang][key]) document.title = globalTranslations[lang][key];
    }
    document.dispatchEvent(new Event('langChanged'));
};

const DB_NAME = "ColiAppDB"; 
const DB_VERSION = 6;

window.openDB = function() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains("RosterStore")) db.createObjectStore("RosterStore", { keyPath: "id" });
            if (!db.objectStoreNames.contains("FlatMixStore")) db.createObjectStore("FlatMixStore", { keyPath: "id" });
        };
        req.onsuccess = (e) => resolve(e.target.result); 
        req.onerror = (e) => reject(e.target.error);
    });
};

window.saveToDB = async function(storeName, dataId, data) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction([storeName], "readwrite");
        tx.objectStore(storeName).put({ id: dataId, data: data });
        tx.oncomplete = () => { db.close(); resolve(); }; 
        tx.onerror = () => { db.close(); reject(tx.error); };
    });
};

window.loadFromDB = async function(storeName, dataId) {
    try {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const req = db.transaction([storeName], "readonly").objectStore(storeName).get(dataId);
            req.onsuccess = () => { db.close(); resolve(req.result ? req.result.data : null); };
            req.onerror = () => { db.close(); reject(req.error); };
        });
    } catch(e) { return null; }
};

window.clearDBStore = async function(storeName, dataId) {
    const db = await openDB();
    return new Promise((resolve) => {
        const tx = db.transaction([storeName], "readwrite");
        tx.objectStore(storeName).delete(dataId);
        tx.oncomplete = () => { db.close(); resolve(); };
    });
};

// ==========================================
// 手機漢堡菜單：自動注入 + 切換
// ==========================================
function initMobileNav() {
    const nav = document.querySelector('.top-nav');
    if (!nav) return;
    const navLinks = nav.querySelector('.nav-links');
    if (!navLinks) return;

    // 已存在就唔重複建
    let hamburger = nav.querySelector('.hamburger');
    if (!hamburger) {
        hamburger = document.createElement('button');
        hamburger.className = 'hamburger';
        hamburger.type = 'button';
        hamburger.setAttribute('aria-label', 'Menu');
        hamburger.innerHTML = '☰';

        // 插入到最右側 group（最後一個 div），避免 space-between 把右側 group 擠到中間
        let rightGroup = nav.lastElementChild;
        if (rightGroup && rightGroup.tagName === 'DIV' && !rightGroup.classList.contains('nav-links')) {
            rightGroup.appendChild(hamburger);
        } else {
            nav.appendChild(hamburger);
        }
    }

    let backdrop = document.querySelector('.nav-backdrop');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.className = 'nav-backdrop';
        document.body.appendChild(backdrop);
    }

    const closeNav = () => {
        navLinks.classList.remove('mobile-open');
        backdrop.classList.remove('active');
    };

    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        navLinks.classList.toggle('mobile-open');
        backdrop.classList.toggle('active');
    });

    backdrop.addEventListener('click', closeNav);

    navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', closeNav);
    });

    // 桌面轉手機 / 手機轉桌面時 reset
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) closeNav();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('cohl_lang') || 'zh-HK';
    window.switchLang(savedLang);

    const toggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    function updateThemeUI(isDark) {
        if(isDark) { html.setAttribute('data-theme', 'dark'); } 
        else { html.setAttribute('data-theme', 'light'); }
    }

    const isDarkMode = localStorage.getItem('cohl-theme') !== 'light';
    updateThemeUI(isDarkMode);

    if (toggle) {
        if (toggle.type === 'checkbox') {
            toggle.checked = isDarkMode;
            toggle.addEventListener('change', function() {
                localStorage.setItem('cohl-theme', this.checked ? 'dark' : 'light');
                updateThemeUI(this.checked);
                document.dispatchEvent(new Event('themeChanged'));
            });
        }
    }

    document.querySelectorAll('.dropdown-toggle').forEach(function(el) {
        el.addEventListener('click', function(e) { 
            e.preventDefault(); 
            e.stopPropagation();
            this.closest('.dropdown').classList.toggle('open'); 
        });
    });

    document.addEventListener('click', function(e) {
        document.querySelectorAll('.dropdown.open').forEach(function(dropdown) {
            if (!dropdown.contains(e.target)) dropdown.classList.remove('open');
        });
    });
    document.querySelectorAll('.dropdown-menu a').forEach(function(link) {
        link.addEventListener('click', function() {
            document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
        });
    });

    // 手機漢堡
    initMobileNav();
});

const UI_PREF_KEYS = ['cohl_lang', 'cohl-theme'];

window.exportAllData = async function() {
    let backupData = { localStorage: {}, indexedDB: {} };
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (UI_PREF_KEYS.includes(key)) continue;
        backupData.localStorage[key] = localStorage.getItem(key);
    }
    try {
        const db = await openDB();
        const stores = ["RosterStore", "FlatMixStore"];
        for (let storeName of stores) {
            if (db.objectStoreNames.contains(storeName)) {
                backupData.indexedDB[storeName] = await new Promise((resolve, reject) => {
                    const tx = db.transaction([storeName], "readonly");
                    const req = tx.objectStore(storeName).getAll();
                    req.onsuccess = () => resolve(req.result);
                    req.onerror = () => reject(req.error);
                });
            }
        }
        db.close();
    } catch (e) { alert("Backup failed"); return; }

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `COHL_Backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
};

window.importAllData = async function(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
        try {
            const backupData = JSON.parse(e.target.result);
            if (!confirm("Warning: Importing data will overwrite current settings. Continue?")) return;
            for (let key in backupData.localStorage) {
                if (UI_PREF_KEYS.includes(key)) continue;
                localStorage.setItem(key, backupData.localStorage[key]);
            }
            const db = await openDB();
            for (let storeName in backupData.indexedDB) {
                if (db.objectStoreNames.contains(storeName)) {
                    const tx = db.transaction([storeName], "readwrite");
                    const store = tx.objectStore(storeName);
                    store.clear();
                    backupData.indexedDB[storeName].forEach(item => store.put(item));
                }
            }
            db.close();
            location.reload();
        } catch (err) { alert("Restore failed: " + err.message); }
    };
    reader.readAsText(file);
};