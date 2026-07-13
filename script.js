/* ========== ZINDAGI_PRO — COMPLETE JAVASCRIPT ========== */

/* ========== CONSTANTS & DEFAULTS ========== */
const DEFAULT_PREFS = {
  language: 'en', autoTheme: true, manualTheme: null,
  notifications: true, taskReminderMins: 5,
  morningSummaryTime: '06:15', brainDumpReminderTime: '22:30',
  nudgeTime: '21:15', grokApiKey: '',
  grokFeatures: { summarize: true, polish: true, caption: true, breakdown: true, focus: true },
  namazTimes: { fajr: '04:00', zuhr: '12:00', asr: '17:30', maghrib: '19:23', isha: '21:00' },
  userName: 'Mateen Haider Minhas',
  mission: 'Building my brand Mateen Haider — AI, Web Dev, Tech. Unstoppable.'
};

const NAMAZ_NAMES = {
  en: { fajr: 'Fajr', zuhr: 'Zuhr', asr: 'Asr', maghrib: 'Maghrib', isha: 'Isha' },
  ur: { fajr: 'فجر', zuhr: 'ظہر', asr: 'عصر', maghrib: 'مغرب', isha: 'عشاء' }
};

const CATEGORY_COLORS = {
  learning: 'var(--cat-learning)', business: 'var(--cat-business)',
  social: 'var(--cat-social)', personal: 'var(--cat-personal)',
  tech: 'var(--cat-tech)', career: 'var(--cat-career)',
  stuck: 'var(--cat-stuck)', someday: 'var(--cat-someday)'
};

const TRANSLATIONS = {
  en: {
    nav_home: 'Home', nav_tasks: 'Tasks', nav_schedule: 'Schedule',
    nav_courses: 'Courses', nav_more: 'More', nav_braindump: 'Brain Dump',
    nav_notes: 'Notes', nav_reports: 'Reports', nav_nudge: 'Nudge Mode',
    nav_settings: 'Settings', voice_listening: 'Listening...',
    save_progress: 'Save Today\'s Progress', save_namaz: 'Save Namaz',
    saved: 'Saved ✅', alhamdulillah: 'Alhamdulillah ✅',
    daily4_title: '🎯 Today\'s Non-Negotiables', namaz_title: '🕌 Namaz Today',
    upcoming_title: '⏰ Coming Up', braindump_placeholder: '💭 Drop a thought here instantly... no rules, no categories',
    grok_placeholder: 'Ask Grok anything about your day...',
    add_task: 'Add Task', edit_task: 'Edit Task', delete_confirm: 'Delete',
    cancel: 'Cancel', save: 'Save Changes', task_added: 'Task added',
    task_updated: 'Task updated', task_deleted: 'Task deleted',
    greeting_predawn: 'Assalamu Alaikum, Mateen 🌙', greeting_morning: 'Good Morning, Mateen ☀️',
    greeting_midday: 'Rest Well, Mateen 😴', greeting_afternoon: 'Welcome Back, Mateen 🌿',
    greeting_evening: 'Evening Focus, Mateen 🌆', greeting_night: 'Wind Down, Mateen 🌙',
    all_daily4: '💪 All Daily 4 Complete! Amazing work today, Mateen!',
    all_namaz: '🕌 Alhamdulillah! All 5 prayers complete',
    pray_btn: 'Prayed ✅', namaz_alert_sub: 'Time for Prayer',
    tasks_tab_all: 'All', tasks_tab_daily: 'Daily', tasks_tab_weekly: 'Weekly',
    tasks_tab_someday: 'Someday', tasks_tab_stuck: 'Stuck', tasks_tab_done: 'Done',
    undo: 'Undo', edit: 'Edit', delete: 'Delete', add: '＋ Add',
    glance_tasks: 'Tasks', glance_streak: 'Streak', glance_score: 'Score',
    no_upcoming: 'No upcoming tasks', settings_title: '⚙️ Settings',
    grok_api_label: 'Grok API Key', save_key: 'Save', test_key: 'Test',
    namaz_times_label: 'Namaz Times', notifications_label: 'Notifications',
    auto_theme_label: 'Auto Theme', language_label: 'Language',
    export_data: 'Export Data', import_data: 'Import Data', reset_data: 'Reset All Data',
    start_now: 'Start Now', shift: 'Shift', mark_missed: 'Mark Missed',
    nudge_title: '💪 Nudge Mode', nudge_desc: 'Pick a stuck task and do just 5 minutes.',
    nudge_start: 'Start 5 Min', nudge_done: 'Done!', reports_title: '📊 Reports'
  },
  ur: {
    nav_home: 'ہوم', nav_tasks: 'ٹاسک', nav_schedule: 'شیڈول',
    nav_courses: 'کورسز', nav_more: 'مزید', nav_braindump: 'برین ڈمپ',
    nav_notes: 'نوٹس', nav_reports: 'رپورٹس', nav_nudge: 'نج موڈ',
    nav_settings: 'سیٹنگز', voice_listening: 'سن رہا ہے...',
    save_progress: 'آج کی پیشرفت محفوظ کریں', save_namaz: 'نماز محفوظ کریں',
    saved: 'محفوظ ✅', alhamdulillah: 'الحمدللہ ✅',
    daily4_title: '🎯 آج کے لازمی کام', namaz_title: '🕌 آج کی نماز',
    upcoming_title: '⏰ آنے والے', braindump_placeholder: '💭 یہاں فوری خیال لکھیں...',
    grok_placeholder: 'Grok سے کچھ بھی پوچھیں...',
    add_task: 'ٹاسک شامل کریں', edit_task: 'ٹاسک ایڈٹ', delete_confirm: 'حذف',
    cancel: 'منسوخ', save: 'تبدیلیاں محفوظ', task_added: 'ٹاسک شامل ہو گیا',
    task_updated: 'ٹاسک اپڈیٹ ہو گیا', task_deleted: 'ٹاسک حذف ہو گیا',
    greeting_predawn: 'السلام علیکم، متین 🌙', greeting_morning: 'صبح بخیر، متین ☀️',
    greeting_midday: 'آرام کریں، متین 😴', greeting_afternoon: 'واپسی مبارک، متین 🌿',
    greeting_evening: 'شام کی توجہ، متین 🌆', greeting_night: 'آرام کا وقت، متین 🌙',
    all_daily4: '💪 سب ڈیلی 4 مکمل! شاندار کام متین!',
    all_namaz: '🕌 الحمدللہ! پانچوں نمازیں مکمل',
    pray_btn: 'نماز پڑھ لی ✅', namaz_alert_sub: 'نماز کا وقت آ گیا',
    tasks_tab_all: 'سب', tasks_tab_daily: 'روزانہ', tasks_tab_weekly: 'ہفتہ وار',
    tasks_tab_someday: 'کبھی', tasks_tab_stuck: 'رکے ہوئے', tasks_tab_done: 'مکمل',
    undo: 'واپس', edit: 'ایڈٹ', delete: 'حذف', add: '＋ شامل',
    glance_tasks: 'ٹاسک', glance_streak: 'سلسلہ', glance_score: 'سکور',
    no_upcoming: 'کوئی آنے والا ٹاسک نہیں', settings_title: '⚙️ سیٹنگز',
    grok_api_label: 'Grok API کلید', save_key: 'محفوظ', test_key: 'ٹیسٹ',
    namaz_times_label: 'نماز اوقات', notifications_label: 'اطلاعات',
    auto_theme_label: 'خودکار تھیم', language_label: 'زبان',
    export_data: 'ڈیٹا ایکسپورٹ', import_data: 'ڈیٹا امپورٹ', reset_data: 'سب ری سیٹ',
    start_now: 'ابھی شروع', shift: 'آگے', mark_missed: 'چھوٹا',
    nudge_title: '💪 نج موڈ', nudge_desc: 'رکے ہوئے ٹاسک سے صرف 5 منٹ کریں',
    nudge_start: '5 منٹ شروع', nudge_done: 'ہو گیا!', reports_title: '📊 رپورٹس'
  }
};

const DAY_NAMES = {
  en: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  ur: ['اتوار','پیر','منگل','بدھ','جمعرات','جمعہ','ہفتہ']
};
const MONTH_NAMES = {
  en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  ur: ['جنوری','فروری','مارچ','اپریل','مئی','جون','جولائی','اگست','ستمبر','اکتوبر','نومبر','دسمبر']
};

const NOTE_TYPES = {
  pinned: { icon: '📌', color: '#f59e0b', label: 'Pinned' },
  code: { icon: '💻', color: '#1e293b', label: 'Code' },
  shortcuts: { icon: '⌨️', color: '#8b5cf6', label: 'Shortcuts' },
  concept: { icon: '💡', color: '#eab308', label: 'Concept' },
  resource: { icon: '🔗', color: '#3b82f6', label: 'Resource' },
  thought: { icon: '💭', color: '#ec4899', label: 'Thought' },
  list: { icon: '📋', color: '#22c55e', label: 'List' }
};

const DEFAULT_COURSES = [
  { id: 'course_faheem', name: 'Tutor Faheem Class', instructor: 'Faheem Faizi — student of Rehan Allah Walla', platform: 'Zoom', status: 'active', dailyGoal: 1, dailyUnit: 'session', currentVideo: 1, totalVideos: null, priority: 1, color: '#7c3aed', icon: '📚', schedule: 'Daily 6:00 PM - 7:00 PM', videos: [], notes: [] },
  { id: 'course_webdev', name: 'Web Dev — Code With Harry', subtitle: 'HTML + CSS + JavaScript', instructor: 'Code With Harry', platform: 'YouTube', status: 'active', dailyGoal: 2, dailyUnit: 'videos', currentVideo: 1, totalVideos: null, priority: 2, color: '#2563eb', icon: '💻', schedule: 'Daily 7:00 AM - 9:00 AM', videos: [], notes: [] },
  { id: 'course_python', name: 'Python Course', platform: 'YouTube', status: 'active', dailyGoal: 2, dailyUnit: 'videos', currentVideo: 1, totalVideos: null, priority: 3, color: '#059669', icon: '🐍', schedule: 'Daily 9:00 AM - 11:00 AM', videos: [], notes: [] },
  { id: 'course_digiskills', name: 'Graphic Designing — DigiSkills', subtitle: 'Adobe Illustrator, Photoshop, Canva, Figma', platform: 'DigiSkills', status: 'starting_soon', startNote: 'Starts 31st of this month', dailyGoal: 1, dailyDuration: 30, currentVideo: 0, priority: 4, color: '#f59e0b', icon: '🎨', schedule: 'Daily 5:00 PM (30 min)', videos: [], notes: [] },
  { id: 'course_videoediting', name: 'Video Editing', subtitle: 'Premiere Pro, CapCut, DaVinci Resolve', status: 'upcoming', priority: 5, color: '#ec4899', icon: '🎬', note: 'Start after getting new mobile Pixel 6a or 7', videos: [], notes: [] },
  { id: 'course_appdev', name: 'App Development', status: 'upcoming', priority: 6, color: '#8b5cf6', icon: '📱', note: 'Start after Web Dev basics complete', videos: [], notes: [] },
  { id: 'course_prompt', name: 'Prompt Engineering', status: 'upcoming', priority: 7, color: '#06b6d4', icon: '🤖', note: 'Already strong — formalize knowledge', videos: [], notes: [] },
  { id: 'course_guestpost', name: 'Guest Posting GBOB', status: 'upcoming', priority: 8, color: '#f97316', icon: '✍️', videos: [], notes: [] },
  { id: 'course_freelancing', name: 'Freelancing', status: 'upcoming', priority: 9, color: '#16a34a', icon: '💰', videos: [], notes: [] },
  { id: 'course_smm', name: 'Social Media Management', status: 'upcoming', priority: 10, color: '#ec4899', icon: '📊', videos: [], notes: [] }
];

/* ========== STATE ========== */
let currentView = 'home';
let openDropdownId = null;
let currentRecognition = null;
let azanOscillators = [];
let nudgeInterval = null;

/* ========== UTILITY FUNCTIONS ========== */
function safeGet(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast('Storage full — export backup');
    return false;
  }
}

function getPrefs() {
  const stored = safeGet('zp_prefs', {});
  return { ...DEFAULT_PREFS, ...stored, namazTimes: { ...DEFAULT_PREFS.namazTimes, ...(stored.namazTimes || {}) }, grokFeatures: { ...DEFAULT_PREFS.grokFeatures, ...(stored.grokFeatures || {}) } };
}

function t(key) {
  const p = getPrefs();
  return (TRANSLATIONS[p.language] || TRANSLATIONS.en)[key] || key;
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function timeToMin(timeStr) {
  if (!timeStr) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

function formatTime12(timeStr) {
  if (!timeStr) return '';
  const [h, m] = timeStr.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hr = h % 12 || 12;
  return `${hr}:${String(m).padStart(2,'0')} ${ampm}`;
}

function getCatColor(cat) {
  return CATEGORY_COLORS[cat] || 'var(--text-muted)';
}

function showToast(msg, duration) {
  duration = duration || 2500;
  const c = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  c.appendChild(el);
  setTimeout(() => { el.classList.add('out'); }, duration - 300);
  setTimeout(() => { el.remove(); }, duration);
}

function generateId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return 'xxxx-xxxx-xxxx'.replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
}

function logActivity(type, text) {
  const activity = safeGet('zp_activity', []);
  activity.unshift({
    id: generateId(),
    type,
    text,
    time: new Date().toISOString()
  });
  // Keep only last 100 activities
  if (activity.length > 100) activity.length = 100;
  safeSet('zp_activity', activity);
}

/* ========== THEME SYSTEM ========== */
function applyTimeTheme() {
  const p = getPrefs();
  if (!p.autoTheme && p.manualTheme) {
    document.documentElement.setAttribute('data-theme', p.manualTheme);
    return;
  }
  const h = new Date().getHours();
  let theme;
  if (h >= 4 && h < 7) theme = 'predawn';
  else if (h >= 7 && h < 12) theme = 'morning';
  else if (h >= 12 && h < 16) theme = 'midday';
  else if (h >= 16 && h < 19) theme = 'afternoon';
  else if (h >= 19 && h < 22) theme = 'evening';
  else theme = 'night';
  document.documentElement.setAttribute('data-theme', theme);
}

/* ========== LANGUAGE SYSTEM ========== */
function applyLanguage() {
  const p = getPrefs();
  const lang = p.language;
  document.documentElement.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
  document.documentElement.setAttribute('lang', lang === 'ur' ? 'ur' : 'en');
  const toggle = document.getElementById('lang-toggle');
  if (toggle) toggle.textContent = lang === 'ur' ? 'EN' : 'اردو';
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });
}

function toggleLanguage() {
  const p = getPrefs();
  p.language = p.language === 'en' ? 'ur' : 'en';
  safeSet('zp_prefs', p);
  applyLanguage();
  renderCurrentView();
}

/* ========== INITIAL SEED DATA ========== */
function seedData() {
  if (localStorage.getItem('zp_initialized')) return;

  const tasks = [
    // DAILY
    { id: generateId(), title: 'Fajr Namaz', time: '04:00', duration: 15, category: 'personal', priority: 'high', icon: '🕌', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Wake Up + Breakfast', time: '06:00', duration: 30, category: 'personal', priority: 'high', icon: '☀️', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Web Dev Code With Harry 2 videos', time: '07:00', duration: 120, category: 'learning', priority: 'high', icon: '💻', type: 'daily', completed: false, completedAt: null, isDailyFour: true, notes: '' },
    { id: generateId(), title: 'Python Course 2 videos', time: '09:00', duration: 90, category: 'learning', priority: 'high', icon: '🐍', type: 'daily', completed: false, completedAt: null, isDailyFour: true, notes: '' },
    { id: generateId(), title: 'Zuhr Namaz', time: '12:00', duration: 15, category: 'personal', priority: 'high', icon: '🕌', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Lunch', time: '12:15', duration: 30, category: 'personal', priority: 'medium', icon: '🍽️', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Afternoon Nap', time: '12:30', duration: 210, category: 'personal', priority: 'medium', icon: '😴', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'DigiSkills Graphic Design 1 video', time: '17:00', duration: 30, category: 'learning', priority: 'high', icon: '🎨', type: 'daily', completed: false, completedAt: null, isDailyFour: true, notes: 'Starts 31st of this month' },
    { id: generateId(), title: 'Asr Namaz', time: '17:30', duration: 15, category: 'personal', priority: 'high', icon: '🕌', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Tutor Faheem Class Zoom', time: '18:00', duration: 60, category: 'learning', priority: 'high', icon: '📚', type: 'daily', completed: false, completedAt: null, isDailyFour: true, notes: '' },
    { id: generateId(), title: 'Football Ground Time', time: '19:00', duration: 60, category: 'personal', priority: 'medium', icon: '⚽', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Maghrib Namaz', time: '19:23', duration: 15, category: 'personal', priority: 'high', icon: '🕌', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Dinner', time: '20:00', duration: 30, category: 'personal', priority: 'medium', icon: '🍽️', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Isha Namaz', time: '21:00', duration: 15, category: 'personal', priority: 'high', icon: '🕌', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Evening Study Block', time: '21:15', duration: 75, category: 'learning', priority: 'high', icon: '📖', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: 'Best second energy window' },
    { id: generateId(), title: 'Brain Dump Wind Down', time: '22:30', duration: 30, category: 'personal', priority: 'medium', icon: '🧠', type: 'daily', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    // WEEKLY MON/WED/FRI
    { id: generateId(), title: 'Client Hunt Google Maps Method', time: '21:15', duration: 45, category: 'social', priority: 'high', icon: '🗺️', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['mon','wed','fri'], notes: '' },
    { id: generateId(), title: 'Facebook Ad Library Research', time: '22:00', duration: 30, category: 'social', priority: 'medium', icon: '📊', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['mon','wed','fri'], notes: '' },
    { id: generateId(), title: 'Sample Website Creation for Clients', time: '22:00', duration: 45, category: 'tech', priority: 'medium', icon: '🌐', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['mon','wed','fri'], notes: '' },
    { id: generateId(), title: 'Hassan Variety Business Tasks', time: '21:15', duration: 30, category: 'business', priority: 'medium', icon: '🏬', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['mon','wed','fri'], notes: '' },
    { id: generateId(), title: 'Portfolio Work and Updates', time: '22:00', duration: 30, category: 'tech', priority: 'medium', icon: '💼', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['mon','wed','fri'], notes: '' },
    // WEEKLY TUE/THU/SAT
    { id: generateId(), title: 'AI Tools Practice', time: '21:15', duration: 30, category: 'learning', priority: 'medium', icon: '🤖', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['tue','thu','sat'], notes: '' },
    // WEEKLY SUNDAY
    { id: generateId(), title: 'Weekly Review and Planning', time: '21:00', duration: 60, category: 'personal', priority: 'high', icon: '📋', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['sun'], notes: '' },
    { id: generateId(), title: 'Catch-up Missed Course Videos', time: '09:00', duration: 120, category: 'learning', priority: 'medium', icon: '🎬', type: 'weekly', completed: false, completedAt: null, isDailyFour: false, recurrenceDays: ['sun'], notes: '' },
    // STUCK
    { id: generateId(), title: 'PC Setup and Data Management', time: '', duration: 0, category: 'tech', priority: 'high', icon: '💻', type: 'stuck', completed: false, completedAt: null, isDailyFour: false, notes: '', currentStep: 1, steps: [
      'Clean Desktop delete junk organize icons 15 min','Create 5 main folder structure on PC 10 min','Organize mobile data folder properly 20 min','Sort Photos into dated event folders 20 min','Sort Videos by project category 20 min','Organize Adobe and design software files 15 min','Organize browser bookmarks 10 min','Create essential software install list 10 min','Install missing software 30 min','Final cleanup and wallpaper setup 10 min'
    ]},
    { id: generateId(), title: 'All Social Media Account Setup', time: '', duration: 0, category: 'social', priority: 'high', icon: '📱', type: 'stuck', completed: false, completedAt: null, isDailyFour: false, notes: '', currentStep: 1, steps: [
      'List ALL accounts and usernames in secure notes','Recover any lost account access','Write one unified bio for all platforms','Update profile picture everywhere','Set up Mateen Haider TikTok properly','Set up Instagram Mateen Haider properly','Create LinkedIn profile not yet made','Create YouTube channel not yet made','Plan first week content calendar','Post first content piece'
    ]},
    { id: generateId(), title: 'Mobile Data Remaining Shift', time: '', duration: 0, category: 'personal', priority: 'medium', icon: '📁', type: 'stuck', completed: false, completedAt: null, isDailyFour: false, notes: '80% done photos and videos already copied', currentStep: 6, steps: [
      'Check what folders still on mobile','Connect mobile to PC','Copy remaining photo folders','Copy remaining video folders','Copy WhatsApp media backup','Copy any documents notes files','Verify all data present on PC','Organize into proper folder system','Delete duplicates','Final check mobile clean'
    ]},
    { id: generateId(), title: 'Password Manager Setup Bitwarden', time: '', duration: 0, category: 'tech', priority: 'high', icon: '🔐', type: 'stuck', completed: false, completedAt: null, isDailyFour: false, notes: 'URGENT losing access to old accounts', currentStep: 1, steps: [
      'Download Bitwarden on PC and mobile','Create master account with strong password','Add all Google accounts','Add all TikTok accounts 3 accounts','Add Instagram accounts 3 accounts','Add Facebook personal and pages','Add course platforms DigiSkills Zoom','Add Hassan Variety business accounts','Add freelance platforms for future','Enable autofill on mobile Chrome'
    ]},
    { id: generateId(), title: 'Hassan Variety WhatsApp Business Setup', time: '', duration: 0, category: 'business', priority: 'medium', icon: '🏬', type: 'stuck', completed: false, completedAt: null, isDailyFour: false, notes: 'Account created needs proper configuration', currentStep: 2, steps: [
      'Open WhatsApp Business settings','Add business description and hours','Add business category and location','Set up auto-reply messages','Create product catalog in WhatsApp','Set HV Logo as profile picture','Create welcome message template','Add quick reply shortcuts','Share WA Business link on Facebook page','Test full customer experience flow'
    ]},
    // SOMEDAY
    { id: generateId(), title: 'Buy Google Pixel 6a or 7', time: '', duration: 0, category: 'personal', priority: 'high', icon: '📱', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: 'Budget 50000 PKR or more' },
    { id: generateId(), title: 'Create YouTube Channel', time: '', duration: 0, category: 'social', priority: 'high', icon: '▶️', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Create LinkedIn Profile', time: '', duration: 0, category: 'social', priority: 'high', icon: '💼', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Set Up Fiverr Profile', time: '', duration: 0, category: 'social', priority: 'high', icon: '💰', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Set Up Upwork Profile', time: '', duration: 0, category: 'social', priority: 'medium', icon: '💰', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Personal Portfolio Website', time: '', duration: 0, category: 'tech', priority: 'high', icon: '🌐', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Katas Raj Trip with Friends', time: '', duration: 0, category: 'personal', priority: 'low', icon: '🏔️', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'School Friends Reunion', time: '', duration: 0, category: 'personal', priority: 'low', icon: '👬', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'College Friends Reunion', time: '', duration: 0, category: 'personal', priority: 'low', icon: '👬', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'MDCAT Information Research', time: '', duration: 0, category: 'career', priority: 'medium', icon: '🏥', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'ECAT Information Research', time: '', duration: 0, category: 'career', priority: 'medium', icon: '⚡', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Air Force Career Research', time: '', duration: 0, category: 'career', priority: 'medium', icon: '✈️', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'University Options Research', time: '', duration: 0, category: 'career', priority: 'medium', icon: '🎓', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Virtual University Account Setup', time: '', duration: 0, category: 'career', priority: 'medium', icon: '🎓', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Game Development Exploration', time: '', duration: 0, category: 'tech', priority: 'low', icon: '🎮', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Digital Khata Web App', time: '', duration: 0, category: 'tech', priority: 'medium', icon: '📊', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Football Club Funds App', time: '', duration: 0, category: 'tech', priority: 'low', icon: '⚽', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Hassan Variety Google Maps Listing', time: '', duration: 0, category: 'business', priority: 'high', icon: '📍', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
    { id: generateId(), title: 'Sell Graphic Design Studio TikTok Account', time: '', duration: 0, category: 'social', priority: 'medium', icon: '💰', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '15K followers 5M plus views value 30k to 80k PKR' },
    { id: generateId(), title: 'Family Tree PDF Creation', time: '', duration: 0, category: 'personal', priority: 'low', icon: '👨‍👩‍👧', type: 'someday', completed: false, completedAt: null, isDailyFour: false, notes: '' },
  ];

  safeSet('zp_tasks', tasks);
  safeSet('zp_prefs', DEFAULT_PREFS);
  safeSet('zp_courses', DEFAULT_COURSES);
  safeSet('zp_braindump', []);
  safeSet('zp_notes', []);
  safeSet('zp_reports', {});
  safeSet('zp_streaks', {});
  safeSet('zp_savedvideos', []);
  safeSet('zp_nudge', {});
  safeSet('zp_activity', []);
  safeSet('zp_daily4', { date: todayStr(), tasks: {}, savedAt: null });
  safeSet('zp_namaz_daily', { date: todayStr(), fajr: { prayed: false, locked: false }, zuhr: { prayed: false, locked: false }, asr: { prayed: false, locked: false }, maghrib: { prayed: false, locked: false }, isha: { prayed: false, locked: false } });
  safeSet('zp_last_reset', todayStr());
  localStorage.setItem('zp_initialized', 'true');
}

/* ========== MIDNIGHT RESET ========== */
function checkMidnightReset() {
  const lastReset = safeGet('zp_last_reset', '');
  const today = todayStr();
  if (lastReset === today) return;

  // Save yesterday's report
  const tasks = safeGet('zp_tasks', []);
  const d4 = safeGet('zp_daily4', {});
  const namaz = safeGet('zp_namaz_daily', {});
  const reports = safeGet('zp_reports', {});
  const streaks = safeGet('zp_streaks', {});

  const completedCount = tasks.filter(tk => tk.completed).length;
  const totalToday = tasks.filter(tk => isTaskForToday(tk)).length;
  const namazCount = ['fajr','zuhr','asr','maghrib','isha'].filter(p => namaz[p] && namaz[p].prayed).length;

  reports[lastReset || today] = {
    tasksCompleted: completedCount,
    tasksTotal: totalToday,
    namazCompleted: namazCount,
    daily4: d4,
    namaz: namaz,
    date: lastReset || today
  };
  safeSet('zp_reports', reports);

  // Update streaks and reset tasks
  tasks.forEach(tk => {
    if (tk.type === 'daily') {
      if (tk.completed) {
        streaks[tk.id] = (streaks[tk.id] || 0) + 1;
      } else {
        streaks[tk.id] = 0;
      }
      tk.completed = false;
      tk.completedAt = null;
    } else if (tk.type === 'weekly') {
      tk.completed = false;
      tk.completedAt = null;
    }
  });

  safeSet('zp_tasks', tasks);
  safeSet('zp_streaks', streaks);
  safeSet('zp_daily4', { date: today, tasks: {}, savedAt: null });
  safeSet('zp_namaz_daily', { date: today, fajr: { prayed: false, locked: false }, zuhr: { prayed: false, locked: false }, asr: { prayed: false, locked: false }, maghrib: { prayed: false, locked: false }, isha: { prayed: false, locked: false } });
  safeSet('zp_last_reset', today);
}

function isTaskForToday(task) {
  if (task.type === 'daily') return true;
  if (task.type === 'weekly' && task.recurrenceDays) {
    const dayMap = ['sun','mon','tue','wed','thu','fri','sat'];
    const today = dayMap[new Date().getDay()];
    return task.recurrenceDays.includes(today);
  }
  if (task.type === 'once' && !task.completed) return true;
  return false;
}

/* ========== SERVICE WORKER ========== */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { scope: './' })
      .then(() => console.log('SW registered'))
      .catch(e => console.log('SW failed:', e));
  }
}

/* ========== NOTIFICATIONS ========== */
function requestNotifications() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

function sendNotification(title, body) {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body, icon: 'https://i.ibb.co/Hpdcr3Xy/image.jpg' });
  }
}

function checkScheduledNotifications() {
  const p = getPrefs();
  if (!p.notifications) return;
  const now = new Date();
  const hm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

  // Morning summary
  if (hm === p.morningSummaryTime) {
    const tasks = safeGet('zp_tasks', []);
    const todayTasks = tasks.filter(tk => isTaskForToday(tk));
    sendNotification('🌅 Good Morning Mateen!', `Today: ${todayTasks.length} tasks. Daily 4 ready ⚡`);
  }

  // Brain dump reminder
  if (hm === p.brainDumpReminderTime) {
    const dumps = safeGet('zp_braindump', []);
    sendNotification('🧠 Brain Dump Reminder', `You have ${dumps.length} thoughts waiting`);
  }

  // Nudge reminder
  if (hm === p.nudgeTime) {
    const tasks = safeGet('zp_tasks', []);
    const stuck = tasks.find(tk => tk.type === 'stuck' && !tk.completed);
    if (stuck) {
      sendNotification('💪 Stuck Task Check-in', `Can you do 5 mins of ${stuck.title} today?`);
    }
  }

  // Task reminders
  const tasks = safeGet('zp_tasks', []);
  tasks.forEach(tk => {
    if (!tk.time || tk.completed || !isTaskForToday(tk)) return;
    const taskMin = timeToMin(tk.time);
    const nowMin = now.getHours() * 60 + now.getMinutes();
    if (taskMin - nowMin === p.taskReminderMins) {
      sendNotification('⏰ Starting Soon', `${tk.icon} ${tk.title} in ${p.taskReminderMins} min`);
    }
  });

  // Streak milestones
  const streaks = safeGet('zp_streaks', {});
  Object.entries(streaks).forEach(([id, count]) => {
    if ([7, 14, 30].includes(count)) {
      const task = tasks.find(tk => tk.id === id);
      if (task) sendNotification('🔥 Streak Milestone!', `${count} day streak on ${task.title}! Keep going!`);
    }
  });
}

/* ========== NAMAZ SYSTEM ========== */
function checkNamazTimes() {
  const p = getPrefs();
  const now = new Date();
  const hm = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  const namazState = safeGet('zp_namaz_daily', {});
  if (namazState.date !== todayStr()) return;

  const namazOrder = ['fajr','zuhr','asr','maghrib','isha'];
  namazOrder.forEach(prayer => {
    if (p.namazTimes[prayer] === hm && namazState[prayer] && !namazState[prayer].prayed) {
      showNamazAlert(prayer);
    }
  });
}

function showNamazAlert(prayerId) {
  const p = getPrefs();
  const lang = p.language;
  const name = NAMAZ_NAMES[lang][prayerId];
  const time = formatTime12(p.namazTimes[prayerId]);
  const overlay = document.getElementById('namaz-overlay');
  const content = document.getElementById('namaz-content');

  content.innerHTML = `
    <div class="namaz-icon">☪️</div>
    <div class="namaz-name">${name}</div>
    <div class="namaz-time">${time}</div>
    <div class="namaz-arabic">حَیَّ عَلَی الصَّلاة</div>
    <div class="namaz-subtitle">${lang === 'ur' ? 'نماز کا وقت آ گیا' : 'Time for Prayer'}</div>
    <button class="namaz-dismiss-btn" id="namaz-dismiss">${lang === 'ur' ? 'نماز پڑھ لی ✅' : 'Prayed ✅'}</button>
  `;

  overlay.classList.add('open');
  playAzanSound();

  document.getElementById('namaz-dismiss').addEventListener('click', () => {
    overlay.classList.remove('open');
    stopAzanSound();
    markNamazPrayed(prayerId);
    showToast('🕌 Alhamdulillah!');
  });
}

function playAzanSound() {
  stopAzanSound();
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const freqs = [400, 500, 600, 500, 400];
  let time = ctx.currentTime;

  for (let rep = 0; rep < 3; rep++) {
    freqs.forEach(freq => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(0.3, time + 0.1);
      gain.gain.linearRampToValueAtTime(0, time + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(time);
      osc.stop(time + 0.5);
      azanOscillators.push({ osc, ctx });
      time += 0.5;
    });
    time += 1;
  }
}

function stopAzanSound() {
  azanOscillators.forEach(o => { try { o.osc.stop(); o.ctx.close(); } catch {} });
  azanOscillators = [];
}

function markNamazPrayed(prayerId) {
  const state = safeGet('zp_namaz_daily', { date: todayStr() });
  if (!state[prayerId]) state[prayerId] = { prayed: false, locked: false };
  state[prayerId].prayed = true;
  safeSet('zp_namaz_daily', state);
  if (currentView === 'home') renderHome();
}

/* ========== CONFETTI ========== */
function fireConfetti() {
  if (typeof confetti !== 'function') return;
  const colors = [getComputedStyle(document.documentElement).getPropertyValue('--primary').trim(), getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()];
  confetti({ particleCount: 100, origin: { x: 0.1, y: 0.6 }, colors });
  setTimeout(() => confetti({ particleCount: 100, origin: { x: 0.9, y: 0.6 }, colors }), 300);
  setTimeout(() => confetti({ particleCount: 200, origin: { x: 0.5, y: 0.4 }, colors, shapes: ['star', 'circle'] }), 600);
}

/* ========== VIEW SWITCHING ========== */
function switchView(viewName) {
  if (viewName === 'more') {
    toggleMoreMenu();
    return;
  }
  closeMoreMenu();
  closeAllDropdowns();

  const currentEl = document.querySelector('.view.active');
  if (currentEl) {
    currentEl.style.animation = 'viewExit 200ms ease forwards';
    setTimeout(() => {
      currentEl.classList.remove('active');
      currentEl.style.animation = '';
      activateView(viewName);
    }, 200);
  } else {
    activateView(viewName);
  }
}

function activateView(viewName) {
  currentView = viewName;
  const el = document.getElementById('view-' + viewName);
  if (el) {
    el.classList.add('active');
    el.style.animation = 'viewEnter 250ms ease forwards';
  }

  // Update nav
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
  });

  renderCurrentView();
}

function renderCurrentView() {
  switch (currentView) {
    case 'home': renderHome(); break;
    case 'tasks': renderTasks(); break;
    case 'schedule': renderSchedule(); break;
    case 'courses': renderCourses(); break;
    case 'braindump': renderBrainDump(); break;
    case 'notes': renderNotes(); break;
    case 'reports': renderReports(); break;
    case 'nudge': renderNudge(); break;
    case 'settings': renderSettings(); break;
  }
}

function toggleMoreMenu() {
  const menu = document.getElementById('more-menu');
  menu.classList.toggle('open');
}

function closeMoreMenu() {
  document.getElementById('more-menu').classList.remove('open');
}

function closeAllDropdowns() {
  document.querySelectorAll('.d4-dropdown, .task-dropdown').forEach(d => d.remove());
  openDropdownId = null;
}

/* ========== HOME RENDERING ========== */
function renderHome() {
  const view = document.getElementById('view-home');
  const p = getPrefs();
  const lang = p.language;

  view.innerHTML = '';

  // 1. Greeting
  view.innerHTML += renderGreeting(lang);

  // 2. Clock
  view.innerHTML += '<div id="clock-section" class="clock-section"></div>';

  // 3. Grok Bar
  view.innerHTML += renderGrokBar(lang);

  // 4. Daily 4
  view.innerHTML += renderDaily4(lang);

  // 5. Namaz Tracker
  view.innerHTML += renderNamazTracker(lang);

  // 6. Glance
  view.innerHTML += renderGlance(lang);

  // 7. Upcoming
  view.innerHTML += renderUpcoming(lang);

  // 8. Quick Brain Dump
  view.innerHTML += renderQuickDump(lang);

  // Start clock
  updateClock();
  if (window.clockInterval) clearInterval(window.clockInterval);
  window.clockInterval = setInterval(updateClock, 1000);

  // Bind home events
  bindHomeEvents();
}

function renderGreeting(lang) {
  const h = new Date().getHours();
  let key;
  if (h >= 4 && h < 7) key = 'greeting_predawn';
  else if (h >= 7 && h < 12) key = 'greeting_morning';
  else if (h >= 12 && h < 16) key = 'greeting_midday';
  else if (h >= 16 && h < 19) key = 'greeting_afternoon';
  else if (h >= 19 && h < 22) key = 'greeting_evening';
  else key = 'greeting_night';

  const greeting = t(key);
  const now = new Date();
  const dayName = DAY_NAMES[lang][now.getDay()];
  const monthName = MONTH_NAMES[lang][now.getMonth()];
  const dateStr = `${dayName}, ${now.getDate()} ${monthName} ${now.getFullYear()}`;

  return `<div class="greeting-section stagger-item" style="animation-delay:0ms">
    <img src="https://i.ibb.co/Hpdcr3Xy/image.jpg" alt="Mateen" class="greeting-avatar">
    <div class="greeting-text">
      <h1>${greeting}</h1>
      <p>${dateStr}</p>
    </div>
  </div>`;
}

function updateClock() {
  const el = document.getElementById('clock-section');
  if (!el) return;
  const now = new Date();
  const lang = getPrefs().language;
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;

  const dayName = DAY_NAMES[lang][now.getDay()];
  const monthName = MONTH_NAMES[lang][now.getMonth()];
  const dateStr = `${dayName}, ${now.getDate()} ${monthName} ${now.getFullYear()}`;

  el.innerHTML = `<div class="clock-time">${h}<span class="clock-colon">:</span>${m}<span class="clock-seconds"><span class="clock-colon">:</span>${s}</span><span class="clock-ampm">${ampm}</span></div>
  <div class="clock-date">${dateStr}</div>`;
}

function renderGrokBar(lang) {
  return `<div class="grok-section stagger-item" style="animation-delay:100ms">
    <div class="grok-input-wrap">
      <input type="text" id="grok-input" placeholder="${t('grok_placeholder')}">
      <button class="grok-send-btn" id="grok-send"><i class="fas fa-paper-plane"></i></button>
    </div>
    <div class="grok-chips">
      <button class="grok-chip" data-prompt="Summarize my day so far">📋 Summarize Day</button>
      <button class="grok-chip" data-prompt="What should I focus on right now?">🎯 What to focus now?</button>
      <button class="grok-chip" data-prompt="Polish this note for me">✍️ Polish note</button>
      <button class="grok-chip" data-prompt="Write a social media caption">📱 Write caption</button>
      <button class="grok-chip" data-prompt="Break this task into steps">🔨 Break task into steps</button>
    </div>
    <div id="grok-response-area"></div>
  </div>`;
}

function renderDaily4(lang) {
  const tasks = safeGet('zp_tasks', []);
  const d4State = safeGet('zp_daily4', { date: todayStr(), tasks: {}, savedAt: null });
  if (d4State.date !== todayStr()) {
    d4State.date = todayStr();
    d4State.tasks = {};
    d4State.savedAt = null;
    safeSet('zp_daily4', d4State);
  }

  const d4Tasks = tasks.filter(tk => tk.isDailyFour);
  const doneCount = d4Tasks.filter(tk => {
    const st = d4State.tasks[tk.id];
    return st && st.checked;
  }).length;

  let html = `<div class="stagger-item" style="animation-delay:200ms">
    <div class="section-header">
      <h2>${t('daily4_title')} <span class="count-badge">${doneCount}/${d4Tasks.length}</span></h2>
      <button class="add-btn" id="add-daily4-btn">${t('add')}</button>
    </div>
    <div class="daily4-list">`;

  d4Tasks.forEach((tk, i) => {
    const st = d4State.tasks[tk.id] || { checked: false, locked: false };
    const checkedClass = st.checked ? 'checked' : '';
    const lockedClass = st.locked ? 'locked' : '';
    const completedClass = st.checked ? 'completed' : '';
    const catColor = getCatColor(tk.category);

    html += `<div class="d4-card ${completedClass}" data-id="${tk.id}">
      <div class="d4-card-strip" style="background:linear-gradient(90deg, ${catColor}, color-mix(in srgb, ${catColor} 60%, var(--accent)))"></div>
      <button class="d4-menu-btn" data-d4menu="${tk.id}">⋮</button>
      <div class="d4-card-body">
        <span class="d4-emoji">${tk.icon}</span>
        <div class="d4-info">
          <h4>${tk.title}</h4>
          <p>${tk.time ? formatTime12(tk.time) : ''} ${tk.notes ? '• ' + tk.notes : ''}</p>
        </div>
        <button class="d4-check ${checkedClass} ${lockedClass}" data-d4check="${tk.id}">
          ${st.locked ? '<i class="fas fa-lock"></i>' : '<i class="fas fa-check"></i>'}
        </button>
      </div>
    </div>`;
  });

  html += `</div>
    <button class="save-progress-btn" id="save-daily4" ${doneCount === 0 ? 'disabled' : ''}>${t('save_progress')}</button>`;

  if (doneCount === d4Tasks.length && d4Tasks.length > 0 && d4State.savedAt) {
    html += `<div class="daily4-banner">${t('all_daily4')}</div>`;
  }

  html += '</div>';
  return html;
}

function renderNamazTracker(lang) {
  const p = getPrefs();
  const state = safeGet('zp_namaz_daily', { date: todayStr() });
  if (state.date !== todayStr()) {
    const newState = { date: todayStr(), fajr: { prayed: false, locked: false }, zuhr: { prayed: false, locked: false }, asr: { prayed: false, locked: false }, maghrib: { prayed: false, locked: false }, isha: { prayed: false, locked: false } };
    safeSet('zp_namaz_daily', newState);
    Object.assign(state, newState);
  }

  const prayers = ['fajr','zuhr','asr','maghrib','isha'];
  const prayedCount = prayers.filter(pr => state[pr] && state[pr].prayed).length;

  let html = `<div class="namaz-section stagger-item" style="animation-delay:300ms">
    <div class="section-header">
      <h2>${t('namaz_title')} <span class="count-badge">${prayedCount}/5</span></h2>
    </div>
    <div class="namaz-dots">`;

  prayers.forEach(pr => {
    const s = state[pr] || { prayed: false, locked: false };
    const prayedClass = s.prayed ? 'prayed' : '';
    const lockedClass = s.locked ? 'locked' : '';
    html += `<div class="namaz-dot-item">
      <button class="namaz-dot ${prayedClass} ${lockedClass}" data-namaz="${pr}">
        ${s.locked ? '<i class="fas fa-lock"></i>' : '<i class="fas fa-check"></i>'}
      </button>
      <span class="namaz-dot-name">${NAMAZ_NAMES[lang][pr]}</span>
      <span class="namaz-dot-time">${formatTime12(p.namazTimes[pr])}</span>
    </div>`;
  });

  html += `</div>
    <button class="save-namaz-btn" id="save-namaz" ${prayedCount === 0 ? 'disabled' : ''}>${t('save_namaz')}</button>`;

  if (prayedCount === 5 && state.fajr.locked) {
    html += `<div class="daily4-banner" style="background:linear-gradient(135deg, var(--namaz-gold), #f97316)">${t('all_namaz')}</div>`;
  }

  html += '</div>';
  return html;
}

function renderGlance(lang) {
  const tasks = safeGet('zp_tasks', []);
  const todayTasks = tasks.filter(tk => isTaskForToday(tk));
  const completedTasks = todayTasks.filter(tk => tk.completed);
  const streaks = safeGet('zp_streaks', {});
  const maxStreak = Math.max(0, ...Object.values(streaks));

  const d4State = safeGet('zp_daily4', { date: todayStr(), tasks: {} });
  const namazState = safeGet('zp_namaz_daily', { date: todayStr() });
  const d4Done = Object.values(d4State.tasks || {}).filter(s => s.checked).length;
  const namazDone = ['fajr','zuhr','asr','maghrib','isha'].filter(p => namazState[p] && namazState[p].prayed).length;
  const totalPoints = todayTasks.length + 4 + 5;
  const earnedPoints = completedTasks.length + d4Done + namazDone;
  const score = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;

  return `<div class="glance-section stagger-item" style="animation-delay:400ms">
    <div class="glance-cards">
      <div class="glance-card" data-goto="tasks">
        <div class="glance-value">${completedTasks.length}/${todayTasks.length}</div>
        <div class="glance-label">${t('glance_tasks')}</div>
      </div>
      <div class="glance-card" data-goto="reports">
        <div class="glance-value">🔥 ${maxStreak}</div>
        <div class="glance-label">${t('glance_streak')}</div>
      </div>
      <div class="glance-card" data-goto="reports">
        <div class="glance-value">${score}%</div>
        <div class="glance-label">${t('glance_score')}</div>
      </div>
    </div>
  </div>`;
}

function renderUpcoming(lang) {
  const tasks = safeGet('zp_tasks', []);
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const upcoming = tasks
    .filter(tk => isTaskForToday(tk) && !tk.completed && tk.time && timeToMin(tk.time) > nowMin)
    .sort((a, b) => timeToMin(a.time) - timeToMin(b.time))
    .slice(0, 3);

  let html = `<div class="upcoming-section stagger-item" style="animation-delay:500ms">
    <div class="section-header"><h2>${t('upcoming_title')}</h2></div>`;

  if (upcoming.length === 0) {
    html += `<div class="empty-state"><p>${t('no_upcoming')}</p></div>`;
  } else {
    upcoming.forEach(tk => {
      const diff = timeToMin(tk.time) - nowMin;
      html += `<div class="upcoming-item">
        <span class="upcoming-in">In ${diff} min</span>
        <span>${tk.icon} ${tk.title} (${formatTime12(tk.time)})</span>
      </div>`;
    });
  }

  html += '</div>';
  return html;
}

function renderQuickDump(lang) {
  return `<div class="quick-dump-section stagger-item" style="animation-delay:600ms">
    <div class="section-header"><h2>💭 Quick Brain Dump</h2></div>
    <div class="quick-dump-wrap">
      <textarea id="quick-dump-text" placeholder="${t('braindump_placeholder')}" rows="2"></textarea>
      <div class="quick-dump-btns">
        <button class="dump-mic-btn" id="dump-mic"><i class="fas fa-microphone"></i></button>
        <button class="dump-save-btn" id="dump-save"><i class="fas fa-paper-plane"></i></button>
      </div>
    </div>
  </div>`;
}

/* ========== HOME EVENTS ========== */
function bindHomeEvents() {
  // Daily 4 checks
  document.querySelectorAll('.d4-check').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-d4check');
      const d4State = safeGet('zp_daily4', { date: todayStr(), tasks: {} });
      const st = d4State.tasks[id] || { checked: false, locked: false };
      if (st.locked) return;
      st.checked = !st.checked;
      d4State.tasks[id] = st;
      safeSet('zp_daily4', d4State);
      renderHome();
    });
  });

  // D4 menu buttons
  document.querySelectorAll('.d4-menu-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-d4menu');
      toggleD4Dropdown(id, btn);
    });
  });

  // Save Daily 4
  const saveD4 = document.getElementById('save-daily4');
  if (saveD4) {
    saveD4.addEventListener('click', () => {
      const d4State = safeGet('zp_daily4', { date: todayStr(), tasks: {} });
      Object.keys(d4State.tasks).forEach(id => {
        if (d4State.tasks[id].checked) {
          d4State.tasks[id].locked = true;
        }
      });
      d4State.savedAt = new Date().toISOString();
      safeSet('zp_daily4', d4State);

      const tasks = safeGet('zp_tasks', []);
      const d4Tasks = tasks.filter(tk => tk.isDailyFour);
      const allDone = d4Tasks.every(tk => {
        const st = d4State.tasks[tk.id];
        return st && st.checked && st.locked;
      });

      showToast(t('saved'));
      if (allDone && d4Tasks.length > 0) {
        setTimeout(fireConfetti, 300);
      }
      renderHome();
    });
  }

  // Add Daily 4 button
  const addD4 = document.getElementById('add-daily4-btn');
  if (addD4) {
    addD4.addEventListener('click', () => openTaskModal(null, true));
  }

  // Namaz dots
  document.querySelectorAll('.namaz-dot').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const prayer = btn.getAttribute('data-namaz');
      const state = safeGet('zp_namaz_daily', { date: todayStr() });
      const s = state[prayer] || { prayed: false, locked: false };
      if (s.locked) return;
      s.prayed = !s.prayed;
      state[prayer] = s;
      safeSet('zp_namaz_daily', state);

      // Ripple animation
      if (s.prayed) {
        const ripple = document.createElement('span');
        ripple.className = 'namaz-ripple';
        btn.appendChild(ripple);
        const floatText = document.createElement('span');
        floatText.className = 'namaz-float-text';
        floatText.textContent = 'Alhamdulillah ✨';
        btn.appendChild(floatText);
        setTimeout(() => { ripple.remove(); floatText.remove(); }, 800);
      }

      renderHome();
    });
  });

  // Save Namaz
  const saveNamaz = document.getElementById('save-namaz');
  if (saveNamaz) {
    saveNamaz.addEventListener('click', () => {
      const state = safeGet('zp_namaz_daily', { date: todayStr() });
      ['fajr','zuhr','asr','maghrib','isha'].forEach(p => {
        if (state[p] && state[p].prayed) {
          state[p].locked = true;
        }
      });
      safeSet('zp_namaz_daily', state);
      showToast(t('alhamdulillah'));
      renderHome();
    });
  }

  // Grok
  const grokSend = document.getElementById('grok-send');
  const grokInput = document.getElementById('grok-input');
  if (grokSend) {
    grokSend.addEventListener('click', () => sendGrok());
  }
  if (grokInput) {
    grokInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendGrok();
    });
  }
  document.querySelectorAll('.grok-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt');
      if (grokInput) grokInput.value = prompt;
      sendGrok();
    });
  });

  // Quick dump save
  const dumpSave = document.getElementById('dump-save');
  if (dumpSave) {
    dumpSave.addEventListener('click', () => {
      const text = document.getElementById('quick-dump-text').value.trim();
      if (!text) return;
      const dumps = safeGet('zp_braindump', []);
      dumps.unshift({ id: generateId(), text, createdAt: new Date().toISOString() });
      safeSet('zp_braindump', dumps);
      document.getElementById('quick-dump-text').value = '';
      showToast('💭 Thought saved!');
    });
  }

  // Dump mic
  const dumpMic = document.getElementById('dump-mic');
  if (dumpMic) {
    dumpMic.addEventListener('click', () => {
      startVoice('quick-dump-text');
    });
  }

  // Glance card navigation
  document.querySelectorAll('.glance-card').forEach(card => {
    card.addEventListener('click', () => {
      const goto = card.getAttribute('data-goto');
      if (goto) switchView(goto);
    });
  });
}

function toggleD4Dropdown(id, btn) {
  closeAllDropdowns();
  if (openDropdownId === id) { openDropdownId = null; return; }
  openDropdownId = id;

  const card = btn.closest('.d4-card');
  const dropdown = document.createElement('div');
  dropdown.className = 'd4-dropdown';
  dropdown.innerHTML = `
    <button data-action="edit"><i class="fas fa-pen"></i> ${t('edit')}</button>
    <button data-action="delete" class="delete-opt"><i class="fas fa-trash"></i> ${t('delete')}</button>
  `;
  card.appendChild(dropdown);

  dropdown.querySelector('[data-action="edit"]').addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllDropdowns();
    const task = safeGet('zp_tasks', []).find(tk => tk.id === id);
    if (task) openTaskModal(task);
  });

  dropdown.querySelector('[data-action="delete"]').addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllDropdowns();
    showDeleteConfirm(id);
  });
}

/* ========== GROQ AI ========== */
function getGroqConfig() {
  return {
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'mixtral-8x7b-32768']
  };
}

async function callGroqAPI(apiKey, messages, maxTokens) {
  const config = getGroqConfig();
  maxTokens = maxTokens || 500;

  for (const model of config.models) {
    try {
      console.log('Trying Groq model:', model);
      const res = await fetch(config.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + apiKey
        },
        body: JSON.stringify({
          model: model,
          messages: messages,
          max_tokens: maxTokens,
          temperature: 0.7
        })
      });

      console.log('Groq status:', res.status, 'model:', model);

      if (res.ok) {
        const data = await res.json();
        const reply = data.choices?.[0]?.message?.content || '';
        return { success: true, reply: reply, model: model };
      }

      // Read error
      let errMsg = 'Error ' + res.status;
      try {
        const errData = await res.json();
        errMsg = errData.error?.message || errMsg;
        console.error('Groq error:', errData);
      } catch(e) {}

      if (res.status === 401) return { success: false, error: '🔑 Invalid API key — get a new key from console.groq.com/keys' };
      if (res.status === 429) return { success: false, error: '⏳ Rate limited — wait a moment and try again' };
      if (res.status === 403) return { success: false, error: '🚫 Access forbidden — check your API key permissions' };

      // If model not found, try next model
      if (res.status === 404 || errMsg.includes('model') || errMsg.includes('decommissioned')) continue;

      return { success: false, error: errMsg };
    } catch (err) {
      console.error('Groq fetch error:', err);
      return { success: false, error: '🌐 Network error — check your internet' };
    }
  }

  return { success: false, error: '❌ No working model found' };
}

async function sendGrok() {
  const input = document.getElementById('grok-input');
  const area = document.getElementById('grok-response-area');
  if (!input || !area) return;
  const msg = input.value.trim();
  if (!msg) return;

  const p = getPrefs();
  const apiKey = p.grokApiKey ? p.grokApiKey.trim() : '';

  if (!apiKey) {
    area.innerHTML = `<div class="grok-response"><button class="grok-close" id="grok-close-btn">&times;</button><p>⚠️ No API key set. Go to Settings → AI → Enter your key from <a href="https://console.groq.com/keys" target="_blank" style="color:var(--primary)">console.groq.com/keys</a></p></div>`;
    bindGrokClose();
    return;
  }

  area.innerHTML = `<div class="grok-response grok-loading"><p>🤖 Thinking<span class="dots"></span></p></div>`;
  input.value = '';

  const tasks = safeGet('zp_tasks', []);
  const todayTasks = tasks.filter(tk => isTaskForToday(tk));
  const completedCount = todayTasks.filter(tk => tk.completed).length;

  const messages = [
    {
      role: 'system',
      content: `You are an AI assistant for Mateen Haider Minhas — Pakistani student learning AI, Web Dev, Python, Graphic Design. He prays 5 times daily. Tutor Faheem class 6PM. Football 7PM. Peak focus 7-9AM and 9-10PM. Building brand Mateen Haider focused on AI & tech. Current date: ${new Date().toLocaleDateString()}. Time: ${new Date().toLocaleTimeString()}. Tasks done today: ${completedCount}/${todayTasks.length}. Respond in ${p.language === 'ur' ? 'Urdu' : 'English'}. Be brief, actionable, motivating.`
    },
    { role: 'user', content: msg }
  ];

  const result = await callGroqAPI(apiKey, messages, 500);

  if (result.success) {
    area.innerHTML = `<div class="grok-response"><button class="grok-close" id="grok-close-btn">&times;</button><p>${result.reply.replace(/\n/g, '<br>')}</p></div>`;
  } else {
    area.innerHTML = `<div class="grok-response"><button class="grok-close" id="grok-close-btn">&times;</button><p>${result.error}</p></div>`;
  }
  bindGrokClose();
}

function bindGrokClose() {
  const btn = document.getElementById('grok-close-btn');
  if (btn) btn.addEventListener('click', () => {
    document.getElementById('grok-response-area').innerHTML = '';
  });
}

/* ========== TASKS VIEW ========== */
let activeTaskTab = 'all';

function renderTasks() {
  const view = document.getElementById('view-tasks');
  const lang = getPrefs().language;
  const tasks = safeGet('zp_tasks', []);

  let html = `<div class="tasks-tabs">
    <button class="task-tab ${activeTaskTab==='all'?'active':''}" data-tab="all">${t('tasks_tab_all')}</button>
    <button class="task-tab ${activeTaskTab==='daily'?'active':''}" data-tab="daily">${t('tasks_tab_daily')}</button>
    <button class="task-tab ${activeTaskTab==='weekly'?'active':''}" data-tab="weekly">${t('tasks_tab_weekly')}</button>
    <button class="task-tab ${activeTaskTab==='someday'?'active':''}" data-tab="someday">${t('tasks_tab_someday')}</button>
    <button class="task-tab ${activeTaskTab==='stuck'?'active':''}" data-tab="stuck">${t('tasks_tab_stuck')}</button>
    <button class="task-tab ${activeTaskTab==='done'?'active':''}" data-tab="done">${t('tasks_tab_done')}</button>
  </div>
  <div class="tasks-list">`;

  let filtered = [];
  if (activeTaskTab === 'all') {
    filtered = tasks.filter(tk => isTaskForToday(tk) || tk.type === 'someday' || tk.type === 'stuck' || tk.type === 'once');
  } else if (activeTaskTab === 'done') {
    filtered = tasks.filter(tk => tk.completed);
  } else {
    filtered = tasks.filter(tk => tk.type === activeTaskTab);
  }

  if (activeTaskTab !== 'done') {
    filtered = filtered.filter(tk => !tk.completed).concat(filtered.filter(tk => tk.completed));
  }

  const streaks = safeGet('zp_streaks', {});

  filtered.forEach((tk, i) => {
    html += renderTaskCard(tk, streaks[tk.id] || 0, i, activeTaskTab === 'done');
  });

  if (filtered.length === 0) {
    html += `<div class="empty-state"><i class="fas fa-check-circle"></i><p>No tasks here</p></div>`;
  }

  html += `</div>
    <button class="task-fab" id="task-fab-btn"><i class="fas fa-plus"></i></button>`;

  view.innerHTML = html;
  bindTaskEvents();
}

function renderTaskCard(task, streak, index, showUndo) {
  const catColor = getCatColor(task.category);
  const priorityColor = task.priority === 'high' ? 'var(--priority-high)' : task.priority === 'medium' ? 'var(--priority-medium)' : 'var(--priority-low)';
  const isCompleted = task.completed;
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const taskMin = task.time ? timeToMin(task.time) : 0;
  const isMissed = task.time && !isCompleted && isTaskForToday(task) && nowMin > taskMin + 15;

  let html = `<div class="task-card ${isCompleted ? 'completed-card' : ''} ${isMissed ? 'missed' : ''} stagger-item" style="animation-delay:${index * 50}ms" data-taskid="${task.id}">
    <div class="task-card-strip" style="background:linear-gradient(90deg, ${catColor}, color-mix(in srgb, ${catColor} 60%, var(--accent)))"></div>
    <button class="task-menu-btn" data-taskmenu="${task.id}">⋮</button>
    <div class="task-card-body">
      <div class="task-priority-dot" style="background:${priorityColor}"></div>
      <div class="task-info">
        <div class="task-title">${task.icon} ${task.title}</div>
        <div class="task-meta">
          <span class="task-cat-pill" style="background:color-mix(in srgb, ${catColor} 15%, transparent);color:${catColor}">${task.category}</span>
          ${task.time ? `<span class="task-time">${formatTime12(task.time)}</span>` : ''}
          ${streak > 0 ? `<span class="task-streak">🔥 ${streak}</span>` : ''}
          ${task.type === 'weekly' && task.recurrenceDays ? `<span class="task-time">${task.recurrenceDays.map(d=>d.toUpperCase()).join(' ')}</span>` : ''}
        </div>
      </div>
      ${showUndo ? `<button class="task-undo-btn" data-undo="${task.id}">${t('undo')}</button>` :
        `<button class="task-check ${isCompleted ? 'checked' : ''}" data-taskcheck="${task.id}"><i class="fas fa-check"></i></button>`}
    </div>`;

  if (isMissed) {
    const minsAgo = nowMin - taskMin;
    html += `<div class="missed-banner">This task was due ${minsAgo} min ago</div>
      <div class="missed-actions">
        <button data-missed-action="start" data-missedid="${task.id}">${t('start_now')}</button>
        <button data-missed-action="shift" data-missedid="${task.id}">${t('shift')}</button>
        <button data-missed-action="miss" data-missedid="${task.id}">${t('mark_missed')}</button>
      </div>`;
  }

  // Stuck task steps
  if (task.type === 'stuck' && task.steps) {
    const currentStep = task.currentStep || 1;
    const progress = ((currentStep - 1) / task.steps.length) * 100;
    html += `<div class="stuck-progress">
      <div class="stuck-progress-bar"><div class="stuck-progress-fill" style="width:${progress}%"></div></div>
    </div>
    <div class="stuck-steps">`;
    task.steps.forEach((step, si) => {
      const isDone = si < currentStep - 1;
      const isCurrent = si === currentStep - 1;
      html += `<div class="stuck-step">
        <span class="stuck-step-num ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}">${si + 1}</span>
        <span class="stuck-step-text ${isDone ? 'done-text' : ''}">${step}</span>
      </div>`;
    });
    html += `</div>`;
  }

  html += `</div>`;
  return html;
}

function bindTaskEvents() {
  // Tabs
  document.querySelectorAll('.task-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      activeTaskTab = tab.getAttribute('data-tab');
      renderTasks();
    });
  });

  // Check buttons
  document.querySelectorAll('.task-check').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-taskcheck');
      toggleTaskComplete(id);
    });
  });

  // Menu buttons
  document.querySelectorAll('.task-menu-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-taskmenu');
      toggleTaskDropdown(id, btn);
    });
  });

  // Undo buttons
  document.querySelectorAll('.task-undo-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-undo');
      const tasks = safeGet('zp_tasks', []);
      const task = tasks.find(tk => tk.id === id);
      if (task) {
        // Check if locked in daily4
        const d4State = safeGet('zp_daily4', { date: todayStr(), tasks: {} });
        if (d4State.tasks[id] && d4State.tasks[id].locked) {
          showToast('Locked task cannot be undone');
          return;
        }
        task.completed = false;
        task.completedAt = null;
        safeSet('zp_tasks', tasks);
        showToast(t('undo') + ' — Task unchecked and restored');
        renderTasks();
      }
    });
  });

  // Missed actions
  document.querySelectorAll('[data-missed-action]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const action = btn.getAttribute('data-missed-action');
      const id = btn.getAttribute('data-missedid');
      handleMissedAction(action, id);
    });
  });

  // FAB
  const fab = document.getElementById('task-fab-btn');
  if (fab) {
    fab.addEventListener('click', () => openTaskModal(null, false));
  }
}

function toggleTaskComplete(id) {
  const tasks = safeGet('zp_tasks', []);
  const task = tasks.find(tk => tk.id === id);
  if (!task) return;

  task.completed = !task.completed;
  task.completedAt = task.completed ? new Date().toISOString() : null;
  safeSet('zp_tasks', tasks);

  if (currentView === 'tasks') renderTasks();
  else if (currentView === 'home') renderHome();
}

function toggleTaskDropdown(id, btn) {
  closeAllDropdowns();
  if (openDropdownId === id) { openDropdownId = null; return; }
  openDropdownId = id;

  const card = btn.closest('.task-card');
  const dropdown = document.createElement('div');
  dropdown.className = 'task-dropdown';
  dropdown.innerHTML = `
    <button data-action="edit"><i class="fas fa-pen"></i> ${t('edit')}</button>
    <button data-action="delete" class="delete-opt"><i class="fas fa-trash"></i> ${t('delete')}</button>
  `;
  card.appendChild(dropdown);

  dropdown.querySelector('[data-action="edit"]').addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllDropdowns();
    const task = safeGet('zp_tasks', []).find(tk => tk.id === id);
    if (task) openTaskModal(task);
  });

  dropdown.querySelector('[data-action="delete"]').addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllDropdowns();
    showDeleteConfirm(id);
  });
}

function handleMissedAction(action, id) {
  const tasks = safeGet('zp_tasks', []);
  const task = tasks.find(tk => tk.id === id);
  if (!task) return;

  if (action === 'start') {
    // Just remove missed state visually
    showToast('Focus on: ' + task.title);
  } else if (action === 'shift') {
    // Create catch-up task
    tasks.push({
      id: generateId(), title: '📌 Catch-up: ' + task.title,
      time: task.time, duration: (task.duration || 30) * 2,
      category: task.category, priority: task.priority,
      icon: task.icon, type: 'once', completed: false,
      completedAt: null, isDailyFour: false, notes: 'Shifted from yesterday'
    });
    task.completed = true;
    task.completedAt = new Date().toISOString();
    safeSet('zp_tasks', tasks);
    showToast('Task shifted to catch-up');
  } else if (action === 'miss') {
    task.completed = true;
    task.completedAt = new Date().toISOString();
    safeSet('zp_tasks', tasks);
    showToast('Marked as missed');
  }

  if (currentView === 'tasks') renderTasks();
  else renderHome();
}

/* ========== TASK MODAL ========== */
function openTaskModal(task, isDailyFour, presetType) {
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  const isEdit = !!task && task.id;
  const lang = getPrefs().language;

  const categories = ['learning','business','social','personal','tech','career','stuck','someday'];
  const types = ['daily','weekly','someday','stuck','once'];
  const priorities = ['high','medium','low'];
  const days = ['mon','tue','wed','thu','fri','sat','sun'];

  // Determine initial type
  let initialType = 'daily';
  if (presetType) initialType = presetType;
  else if (isEdit && task.type) initialType = task.type;
  else if (isDailyFour) initialType = 'daily';

  // Get existing steps for stuck tasks
  const existingSteps = (isEdit && task.steps) ? task.steps : [];
  const currentStepVal = (isEdit && task.currentStep) ? task.currentStep : 1;

  let html = `<h3>${isEdit ? t('edit_task') : t('add_task')}</h3>
    <div class="modal-field">
      <label>Title *</label>
      <input type="text" id="modal-title" value="${isEdit ? task.title : ''}" placeholder="Task name...">
    </div>
    <div class="modal-field">
      <label>Type</label>
      <div class="modal-pills" id="modal-type">
        ${types.map(tp => `<button class="modal-pill ${initialType === tp ? 'active' : ''}" data-type="${tp}">${tp}</button>`).join('')}
      </div>
    </div>
    <div class="modal-field">
      <label>Category</label>
      <div class="modal-pills" id="modal-category">
        ${categories.map(c => `<button class="modal-pill ${(isEdit ? task.category : 'personal') === c ? 'active' : ''}" data-cat="${c}" style="border-color:${getCatColor(c)}">${c}</button>`).join('')}
      </div>
    </div>
    <div class="modal-field">
      <label>Priority</label>
      <div class="modal-pills" id="modal-priority">
        ${priorities.map(p => `<button class="modal-pill ${(isEdit ? task.priority : 'medium') === p ? 'active' : ''}" data-pri="${p}">${p}</button>`).join('')}
      </div>
    </div>
    <div class="modal-field" id="modal-time-field" style="display:${initialType === 'stuck' || initialType === 'someday' ? 'none' : 'block'}">
      <label>Time</label>
      <input type="time" id="modal-time" value="${isEdit && task.time ? task.time : ''}">
    </div>
    <div class="modal-field" id="modal-duration-field" style="display:${initialType === 'stuck' || initialType === 'someday' ? 'none' : 'block'}">
      <label>Duration (minutes)</label>
      <input type="number" id="modal-duration" value="${isEdit ? (task.duration || 30) : 30}" min="1">
    </div>
    <div class="modal-field" id="modal-days-field" style="display:${initialType === 'weekly' ? 'block' : 'none'}">
      <label>Days</label>
      <div class="day-selector" id="modal-days">
        ${days.map(d => `<button class="day-btn ${isEdit && task.recurrenceDays && task.recurrenceDays.includes(d) ? 'active' : ''}" data-day="${d}">${d.toUpperCase()}</button>`).join('')}
      </div>
    </div>
    
    <!-- STEPS SECTION FOR STUCK TASKS -->
    <div class="modal-field" id="modal-steps-field" style="display:${initialType === 'stuck' ? 'block' : 'none'}">
      <label>Steps (for stuck tasks) - Add your sub-tasks/points</label>
      <div class="steps-editor" id="steps-editor">
        ${existingSteps.length > 0 ? existingSteps.map((step, i) => `
          <div class="step-item" data-stepindex="${i}">
            <span class="step-number ${i < currentStepVal - 1 ? 'done' : i === currentStepVal - 1 ? 'current' : ''}">${i + 1}</span>
            <input type="text" class="step-input" value="${step.replace(/"/g, '&quot;')}" placeholder="Step ${i + 1} description...">
            <button type="button" class="step-delete-btn" data-deletestep="${i}" title="Delete step"><i class="fas fa-times"></i></button>
          </div>
        `).join('') : `
          <div class="step-item" data-stepindex="0">
            <span class="step-number current">1</span>
            <input type="text" class="step-input" value="" placeholder="Step 1 description (e.g., Clean desktop 15 min)">
            <button type="button" class="step-delete-btn" data-deletestep="0" title="Delete step"><i class="fas fa-times"></i></button>
          </div>
        `}
      </div>
      <button type="button" class="add-step-btn" id="add-step-btn"><i class="fas fa-plus"></i> Add Step</button>
      ${isEdit && task.type === 'stuck' ? `
        <div class="current-step-selector" style="margin-top:12px">
          <label style="font-size:0.8rem;color:var(--text-secondary)">Current Progress Step: </label>
          <select id="current-step-select" style="padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--surface2)">
            ${existingSteps.map((_, i) => `<option value="${i + 1}" ${currentStepVal === i + 1 ? 'selected' : ''}>Step ${i + 1}</option>`).join('')}
          </select>
        </div>
      ` : ''}
    </div>
    
    <div class="modal-field">
      <label>Emoji/Icon</label>
      <input type="text" id="modal-icon" value="${isEdit ? (task.icon || '') : ''}" placeholder="📝">
    </div>
    <div class="modal-field">
      <label>Notes</label>
      <textarea id="modal-notes" placeholder="Optional notes...">${isEdit ? (task.notes || '') : ''}</textarea>
    </div>
    <div class="modal-field" id="modal-daily4-field" style="display:${initialType === 'daily' ? 'block' : 'none'}">
      <label><input type="checkbox" id="modal-isdaily4" ${(isEdit && task.isDailyFour) || isDailyFour ? 'checked' : ''}> Add to Daily 4</label>
    </div>
    <div class="modal-actions">
      <button class="modal-cancel" id="modal-cancel-btn">${t('cancel')}</button>
      <button class="modal-confirm" id="modal-save-btn">${isEdit ? t('save') : t('add_task')}</button>
    </div>`;

  box.innerHTML = html;
  overlay.classList.add('open');

  // Function to update steps field visibility and UI
  function updateFieldsForType(tp) {
    const daysField = document.getElementById('modal-days-field');
    const stepsField = document.getElementById('modal-steps-field');
    const timeField = document.getElementById('modal-time-field');
    const durationField = document.getElementById('modal-duration-field');
    const daily4Field = document.getElementById('modal-daily4-field');
    
    if (daysField) daysField.style.display = tp === 'weekly' ? 'block' : 'none';
    if (stepsField) stepsField.style.display = tp === 'stuck' ? 'block' : 'none';
    if (timeField) timeField.style.display = (tp === 'stuck' || tp === 'someday') ? 'none' : 'block';
    if (durationField) durationField.style.display = (tp === 'stuck' || tp === 'someday') ? 'none' : 'block';
    if (daily4Field) daily4Field.style.display = tp === 'daily' ? 'block' : 'none';
  }

  // Type pills
  box.querySelectorAll('#modal-type .modal-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      box.querySelectorAll('#modal-type .modal-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const tp = pill.getAttribute('data-type');
      updateFieldsForType(tp);
    });
  });

  // Category pills
  box.querySelectorAll('#modal-category .modal-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      box.querySelectorAll('#modal-category .modal-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // Priority pills
  box.querySelectorAll('#modal-priority .modal-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      box.querySelectorAll('#modal-priority .modal-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // Day buttons
  box.querySelectorAll('#modal-days .day-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.classList.toggle('active');
    });
  });

  // Function to update step numbers after changes
  function updateStepNumbers() {
    const editor = document.getElementById('steps-editor');
    if (!editor) return;
    editor.querySelectorAll('.step-item').forEach((item, index) => {
      item.setAttribute('data-stepindex', index);
      const numEl = item.querySelector('.step-number');
      if (numEl) numEl.textContent = index + 1;
      const input = item.querySelector('.step-input');
      if (input) input.placeholder = `Step ${index + 1} description...`;
      const delBtn = item.querySelector('.step-delete-btn');
      if (delBtn) delBtn.setAttribute('data-deletestep', index);
    });
  }

  // Function to update current step selector
  function updateCurrentStepSelector() {
    const selector = document.getElementById('current-step-select');
    if (!selector) return;
    const editor = document.getElementById('steps-editor');
    if (!editor) return;
    const stepCount = editor.querySelectorAll('.step-item').length;
    const currentVal = parseInt(selector.value) || 1;
    selector.innerHTML = '';
    for (let i = 1; i <= stepCount; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = `Step ${i}`;
      if (i === Math.min(currentVal, stepCount)) {
        opt.selected = true;
      }
      selector.appendChild(opt);
    }
  }

  // Function to bind delete buttons
  function bindStepDeleteButtons() {
    document.querySelectorAll('.step-delete-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const stepItem = btn.closest('.step-item');
        const editor = document.getElementById('steps-editor');
        if (editor && editor.querySelectorAll('.step-item').length > 1) {
          stepItem.remove();
          updateStepNumbers();
          updateCurrentStepSelector();
        } else {
          showToast('At least one step is required');
        }
      };
    });
  }

  // Add Step button
  document.getElementById('add-step-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    const editor = document.getElementById('steps-editor');
    if (!editor) return;
    const stepCount = editor.querySelectorAll('.step-item').length;
    const newStep = document.createElement('div');
    newStep.className = 'step-item';
    newStep.setAttribute('data-stepindex', stepCount);
    newStep.innerHTML = `
      <span class="step-number">${stepCount + 1}</span>
      <input type="text" class="step-input" value="" placeholder="Step ${stepCount + 1} description...">
      <button type="button" class="step-delete-btn" data-deletestep="${stepCount}" title="Delete step"><i class="fas fa-times"></i></button>
    `;
    editor.appendChild(newStep);
    bindStepDeleteButtons();
    updateCurrentStepSelector();
    // Focus the new input
    newStep.querySelector('.step-input')?.focus();
  });

  // Initial bind for delete buttons
  bindStepDeleteButtons();

  // Cancel
  document.getElementById('modal-cancel-btn').addEventListener('click', closeModal);

  // Save
  document.getElementById('modal-save-btn').addEventListener('click', () => {
    const title = document.getElementById('modal-title').value.trim();
    if (!title) { showToast('Title is required'); return; }

    const type = box.querySelector('#modal-type .modal-pill.active')?.getAttribute('data-type') || 'daily';
    const category = box.querySelector('#modal-category .modal-pill.active')?.getAttribute('data-cat') || 'personal';
    const priority = box.querySelector('#modal-priority .modal-pill.active')?.getAttribute('data-pri') || 'medium';
    const time = document.getElementById('modal-time')?.value || '';
    const duration = parseInt(document.getElementById('modal-duration')?.value) || 30;
    const icon = document.getElementById('modal-icon').value || '📝';
    const notes = document.getElementById('modal-notes').value || '';
    const isDFCheckbox = document.getElementById('modal-isdaily4');
    const isDF = isDFCheckbox ? isDFCheckbox.checked : false;
    const recDays = [];
    box.querySelectorAll('#modal-days .day-btn.active').forEach(b => recDays.push(b.getAttribute('data-day')));

    // Collect steps for stuck tasks
    let steps = undefined;
    let newCurrentStep = 1;
    if (type === 'stuck') {
      steps = [];
      document.querySelectorAll('#steps-editor .step-input').forEach(input => {
        const val = input.value.trim();
        if (val) steps.push(val);
      });
      if (steps.length === 0) {
        steps = ['Step 1'];
      }
      // Get current step from selector if editing
      const currentStepSelect = document.getElementById('current-step-select');
      if (currentStepSelect) {
        newCurrentStep = parseInt(currentStepSelect.value) || 1;
        newCurrentStep = Math.min(newCurrentStep, steps.length);
      } else if (isEdit && task.currentStep) {
        newCurrentStep = Math.min(task.currentStep, steps.length);
      }
    }

    const tasks = safeGet('zp_tasks', []);

    if (isEdit) {
      const idx = tasks.findIndex(tk => tk.id === task.id);
      if (idx >= 0) {
        tasks[idx] = { 
          ...tasks[idx], 
          title, 
          type, 
          category, 
          priority, 
          time: (type === 'stuck' || type === 'someday') ? '' : time, 
          duration: (type === 'stuck' || type === 'someday') ? 0 : duration, 
          icon, 
          notes, 
          isDailyFour: type === 'daily' ? isDF : false, 
          recurrenceDays: type === 'weekly' ? recDays : undefined,
          steps: type === 'stuck' ? steps : undefined,
          currentStep: type === 'stuck' ? newCurrentStep : undefined
        };
        safeSet('zp_tasks', tasks);
        logActivity('task_updated', `Updated: ${title}`);
        showToast(t('task_updated'));
      }
    } else {
      const newTask = {
        id: generateId(), 
        title, 
        type, 
        category, 
        priority, 
        time: (type === 'stuck' || type === 'someday') ? '' : time, 
        duration: (type === 'stuck' || type === 'someday') ? 0 : duration, 
        icon, 
        notes,
        completed: false, 
        completedAt: null, 
        isDailyFour: type === 'daily' ? isDF : false,
        recurrenceDays: type === 'weekly' ? recDays : undefined,
        steps: type === 'stuck' ? steps : undefined,
        currentStep: type === 'stuck' ? 1 : undefined
      };
      tasks.push(newTask);
      safeSet('zp_tasks', tasks);
      logActivity('task_added', `Added: ${title}`);
      showToast(t('task_added'));
    }

    closeModal();
    renderCurrentView();
  });
}

function showDeleteConfirm(taskId) {
  const tasks = safeGet('zp_tasks', []);
  const task = tasks.find(tk => tk.id === taskId);
  if (!task) return;

  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');

  box.innerHTML = `<div class="confirm-dialog">
    <h3>Delete Task</h3>
    <p>Delete "${task.title}"? This cannot be undone.</p>
    <div class="modal-actions">
      <button class="modal-cancel" id="confirm-cancel">${t('cancel')}</button>
      <button class="modal-delete" id="confirm-delete">${t('delete')}</button>
    </div>
  </div>`;

  overlay.classList.add('open');

  document.getElementById('confirm-cancel').addEventListener('click', closeModal);
  document.getElementById('confirm-delete').addEventListener('click', () => {
    const tasks = safeGet('zp_tasks', []);
    const filtered = tasks.filter(tk => tk.id !== taskId);
    safeSet('zp_tasks', filtered);
    showToast(t('task_deleted'));
    closeModal();
    renderCurrentView();
  });
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

/* ========== SCHEDULE VIEW ========== */
function renderSchedule() {
  const view = document.getElementById('view-schedule');
  const tasks = safeGet('zp_tasks', []);

  let html = `<div class="schedule-notice">
    <i class="fas fa-info-circle"></i>
    <span>📋 This is your visual life plan. Complete tasks from the Tasks section.</span>
  </div>`;

  // DAILY ROUTINE SECTION
  html += renderDailySchedule(tasks);

  // WEEKLY TASKS SECTION
  html += renderWeeklySchedule(tasks);

  // SOMEDAY SECTION
  html += renderSomedaySchedule(tasks);

  view.innerHTML = html;
  bindScheduleEvents();
}

function renderDailySchedule(tasks) {
  const dailyTasks = tasks.filter(tk => tk.type === 'daily').sort((a, b) => timeToMin(a.time) - timeToMin(b.time));
  const completedCount = dailyTasks.filter(tk => tk.completed).length;

  let html = `<div class="schedule-section">
    <div class="schedule-section-header">
      <div class="section-title">
        <h3>☀️ Daily Routine</h3>
        <p>Things you do every single day</p>
      </div>
      <button class="add-btn" data-addschedule="daily">${t('add')}</button>
    </div>`;

  dailyTasks.forEach((tk, i) => {
    html += renderScheduleCard(tk, i);
  });

  html += `<div class="schedule-progress">
    <div class="schedule-progress-bar">
      <div class="schedule-progress-fill" style="width:${dailyTasks.length ? (completedCount / dailyTasks.length) * 100 : 0}%"></div>
    </div>
    <span class="schedule-progress-text">${completedCount} of ${dailyTasks.length} done today</span>
  </div></div>`;

  return html;
}

function renderWeeklySchedule(tasks) {
  const weeklyTasks = tasks.filter(tk => tk.type === 'weekly' && tk.recurrenceDays);
  const dayMap = ['sun','mon','tue','wed','thu','fri','sat'];
  const todayDay = dayMap[new Date().getDay()];

  // Group by recurrence pattern
  const groups = {};
  weeklyTasks.forEach(tk => {
    const key = tk.recurrenceDays.sort().join('-');
    if (!groups[key]) groups[key] = { days: tk.recurrenceDays, tasks: [] };
    groups[key].tasks.push(tk);
  });

  let html = `<div class="schedule-section">
    <div class="schedule-section-header">
      <div class="section-title">
        <h3>📆 Weekly Tasks</h3>
        <p>Specific days of the week</p>
      </div>
      <button class="add-btn" data-addschedule="weekly">${t('add')}</button>
    </div>`;

  Object.values(groups).forEach(group => {
    const isToday = group.days.includes(todayDay);
    const dayLabels = group.days.map(d => d.toUpperCase()).join(' ');
    html += `<div class="schedule-day-group ${isToday ? 'today' : ''}">
      <div class="schedule-day-label">${dayLabels}</div>`;
    group.tasks.forEach((tk, i) => {
      html += renderScheduleCard(tk, i);
    });
    html += `</div>`;
  });

  if (weeklyTasks.length === 0) {
    html += `<div class="empty-state"><p>No weekly tasks yet</p></div>`;
  }

  html += `</div>`;
  return html;
}

function renderSomedaySchedule(tasks) {
  const somedayTasks = tasks.filter(tk => tk.type === 'someday');

  let html = `<div class="schedule-section">
    <div class="schedule-section-header">
      <div class="section-title">
        <h3>🗓️ Someday</h3>
        <p>Plans and future goals — no rush</p>
      </div>
      <button class="add-btn" data-addschedule="someday">${t('add')}</button>
    </div>`;

  somedayTasks.forEach((tk, i) => {
    html += `<div class="schedule-card schedule-someday-card stagger-item" style="animation-delay:${i * 50}ms" data-taskid="${tk.id}">
      <div class="schedule-card-strip" style="background:linear-gradient(90deg, ${getCatColor(tk.category)}, color-mix(in srgb, ${getCatColor(tk.category)} 60%, var(--accent)))"></div>
      <button class="schedule-menu-btn" data-schedulemenu="${tk.id}">⋮</button>
      <div class="schedule-card-body">
        <div class="schedule-card-icon" style="background:color-mix(in srgb, ${getCatColor(tk.category)} 15%, transparent)">${tk.icon}</div>
        <div class="schedule-card-info">
          <h4>${tk.title}</h4>
          <div class="schedule-card-meta">
            ${tk.notes ? `<span>${tk.notes.substring(0, 40)}${tk.notes.length > 40 ? '...' : ''}</span>` : ''}
            <span class="task-cat-pill" style="background:color-mix(in srgb, ${getCatColor(tk.category)} 15%, transparent);color:${getCatColor(tk.category)}">${tk.category}</span>
          </div>
        </div>
      </div>
    </div>`;
  });

  if (somedayTasks.length === 0) {
    html += `<div class="empty-state"><p>No someday tasks yet</p></div>`;
  }

  html += `</div>`;
  return html;
}

function renderScheduleCard(tk, index) {
  return `<div class="schedule-card stagger-item" style="animation-delay:${index * 50}ms" data-taskid="${tk.id}">
    <div class="schedule-card-strip" style="background:linear-gradient(90deg, ${getCatColor(tk.category)}, color-mix(in srgb, ${getCatColor(tk.category)} 60%, var(--accent)))"></div>
    <button class="schedule-menu-btn" data-schedulemenu="${tk.id}">⋮</button>
    <div class="schedule-card-body">
      <div class="schedule-card-icon" style="background:color-mix(in srgb, ${getCatColor(tk.category)} 15%, transparent)">${tk.icon}</div>
      <div class="schedule-card-info">
        <h4>${tk.title}</h4>
        <div class="schedule-card-meta">
          ${tk.time ? `<span>${formatTime12(tk.time)}</span>` : ''}
          ${tk.duration ? `<span>${tk.duration} min</span>` : ''}
          ${tk.notes ? `<span>${tk.notes.substring(0, 30)}...</span>` : ''}
          <span class="task-cat-pill" style="background:color-mix(in srgb, ${getCatColor(tk.category)} 15%, transparent);color:${getCatColor(tk.category)}">${tk.category}</span>
        </div>
      </div>
    </div>
  </div>`;
}

function bindScheduleEvents() {
  // Add buttons
  document.querySelectorAll('[data-addschedule]').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-addschedule');
      openTaskModal(null, false, type);
    });
  });

  // Menu buttons
  document.querySelectorAll('.schedule-menu-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-schedulemenu');
      toggleScheduleDropdown(id, btn);
    });
  });
}

function toggleScheduleDropdown(id, btn) {
  closeAllDropdowns();
  if (openDropdownId === id) { openDropdownId = null; return; }
  openDropdownId = id;

  const card = btn.closest('.schedule-card');
  const dropdown = document.createElement('div');
  dropdown.className = 'task-dropdown';
  dropdown.innerHTML = `
    <button data-action="edit"><i class="fas fa-pen"></i> ${t('edit')}</button>
    <button data-action="delete" class="delete-opt"><i class="fas fa-trash"></i> ${t('delete')}</button>
  `;
  card.appendChild(dropdown);

  dropdown.querySelector('[data-action="edit"]').addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllDropdowns();
    const task = safeGet('zp_tasks', []).find(tk => tk.id === id);
    if (task) openTaskModal(task);
  });

  dropdown.querySelector('[data-action="delete"]').addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllDropdowns();
    showDeleteConfirm(id);
  });
}

/* ========== COURSES VIEW ========== */
function renderCourses() {
  const view = document.getElementById('view-courses');
  const courses = safeGet('zp_courses', DEFAULT_COURSES);
  const streaks = safeGet('zp_streaks', {});

  const active = courses.filter(c => c.status === 'active');
  const startingSoon = courses.filter(c => c.status === 'starting_soon');
  const upcoming = courses.filter(c => c.status === 'upcoming');

  let html = `<div class="section-header"><h2>📚 My Courses</h2></div>`;

  // Active courses
  if (active.length > 0) {
    html += `<div class="courses-section">
      <h3><span class="status-dot" style="background:#16a34a"></span> Active</h3>`;
    active.forEach((c, i) => html += renderCourseCard(c, i, streaks));
    html += `</div>`;
  }

  // Starting soon
  if (startingSoon.length > 0) {
    html += `<div class="courses-section">
      <h3><span class="status-dot" style="background:#d97706"></span> Starting Soon</h3>`;
    startingSoon.forEach((c, i) => html += renderCourseCard(c, i, streaks));
    html += `</div>`;
  }

  // Upcoming
  if (upcoming.length > 0) {
    html += `<div class="courses-section">
      <h3><span class="status-dot" style="background:var(--text-muted)"></span> Upcoming</h3>`;
    upcoming.forEach((c, i) => html += renderCourseCard(c, i, streaks));
    html += `</div>`;
  }

  // Global saved videos
  const globalVideos = safeGet('zp_savedvideos', []);
  if (globalVideos.length > 0) {
    html += `<div class="courses-section">
      <h3>📌 Global Saved Videos</h3>`;
    globalVideos.forEach(v => {
      html += renderSavedLinkCard(v, null);
    });
    html += `</div>`;
  }

  view.innerHTML = html;
  bindCourseEvents();
}

function renderCourseCard(course, index, streaks) {
  const streak = streaks[course.id] || 0;
  const progress = course.totalVideos ? Math.round((course.currentVideo / course.totalVideos) * 100) : 0;

  return `<div class="course-card-enhanced stagger-item" style="animation-delay:${index * 50}ms;--course-color:${course.color}" data-courseid="${course.id}">
    <style>.course-card-enhanced[data-courseid="${course.id}"]::before { background: ${course.color}; }</style>
    <div class="course-card-header" data-coursetoggle="${course.id}">
      <div class="course-card-icon" style="background:color-mix(in srgb, ${course.color} 15%, transparent)">${course.icon}</div>
      <div class="course-card-info">
        <h4>${course.name}</h4>
        ${course.subtitle ? `<div class="course-subtitle">${course.subtitle}</div>` : ''}
        <div class="course-meta">
          ${course.platform ? `<span>${course.platform}</span>` : ''}
          ${streak > 0 ? `<span>🔥 ${streak}</span>` : ''}
          <span class="course-status-badge ${course.status}">${course.status === 'active' ? 'Active' : course.status === 'starting_soon' ? 'Starting Soon' : 'Upcoming'}</span>
        </div>
      </div>
      <i class="fas fa-chevron-down course-card-chevron"></i>
    </div>
    <div class="course-detail" id="course-detail-${course.id}">
      <div class="course-detail-header">
        ${course.instructor ? `<p>Instructor: ${course.instructor}</p>` : ''}
        ${course.schedule ? `<p>Schedule: ${course.schedule}</p>` : ''}
        ${course.dailyGoal ? `<p>Daily Goal: ${course.dailyGoal} ${course.dailyUnit || 'items'}</p>` : ''}
        ${progress > 0 ? `<div class="course-progress-text">Video ${course.currentVideo} / ${course.totalVideos || '?'} — ${progress}%</div>` : ''}
        ${course.startNote ? `<p style="color:var(--accent)">${course.startNote}</p>` : ''}
        ${course.note ? `<p style="color:var(--text-muted)">${course.note}</p>` : ''}
      </div>
      ${course.status === 'active' ? `<button class="course-log-btn" data-logcourse="${course.id}">Log Today's Videos</button>` : ''}
      ${renderCourseVideoLog(course)}
      ${renderCourseNotes(course)}
      ${renderCourseSavedLinks(course)}
    </div>
  </div>`;
}

function renderCourseVideoLog(course) {
  if (!course.videos || course.videos.length === 0) return '';
  let html = `<div class="course-video-log"><h5>Video Log</h5>`;
  course.videos.slice(-5).forEach(v => {
    html += `<div class="video-log-entry">
      <span class="video-num">${v.number}</span>
      <div class="video-info">
        <div>${v.title || 'Video ' + v.number}</div>
        <div class="video-date">${new Date(v.date).toLocaleDateString()}</div>
      </div>
    </div>`;
  });
  html += `</div>`;
  return html;
}

function renderCourseNotes(course) {
  if (!course.notes || course.notes.length === 0) return '';
  let html = `<div class="course-notes-section"><h5>Notes</h5>`;
  course.notes.slice(-3).forEach(n => {
    const typeInfo = { code: '💻', shortcuts: '⌨️', concept: '💡', resource: '🔗' };
    html += `<div class="video-log-entry">
      <span>${typeInfo[n.type] || '📝'}</span>
      <div class="video-info">${n.content.substring(0, 50)}...</div>
    </div>`;
  });
  html += `</div>`;
  return html;
}

function renderCourseSavedLinks(course) {
  let html = `<div class="course-saved-links"><h5>Save a Video Link</h5>
    <div class="save-link-input">
      <input type="text" placeholder="Paste URL..." id="link-input-${course.id}">
      <button data-savelink="${course.id}">Save</button>
    </div>`;
  if (course.savedLinks && course.savedLinks.length > 0) {
    course.savedLinks.forEach(link => {
      html += renderSavedLinkCard(link, course.id);
    });
  }
  html += `</div>`;
  return html;
}

function renderSavedLinkCard(link, courseId) {
  const isYouTube = link.url && link.url.includes('youtube');
  const thumbUrl = isYouTube && link.videoId ? `https://img.youtube.com/vi/${link.videoId}/mqdefault.jpg` : null;
  const platformIcon = getPlatformIcon(link.url);

  return `<div class="saved-link-card" data-linkid="${link.id}">
    <div class="saved-link-thumb">
      ${thumbUrl ? `<img src="${thumbUrl}" alt="">` : `<span class="platform-icon">${platformIcon}</span>`}
    </div>
    <div class="saved-link-info">
      <input type="text" value="${link.title || 'Untitled'}" data-linktitle="${link.id}">
      <div class="link-meta">${link.platform || 'Link'} • ${new Date(link.savedAt).toLocaleDateString()}</div>
    </div>
    <div class="saved-link-actions">
      <button onclick="window.open('${link.url}', '_blank')"><i class="fas fa-external-link"></i></button>
      <button data-deletelink="${link.id}" data-courseid="${courseId || ''}"><i class="fas fa-trash"></i></button>
    </div>
  </div>`;
}

function getPlatformIcon(url) {
  if (!url) return '🔗';
  if (url.includes('youtube')) return '▶️';
  if (url.includes('instagram')) return '📸';
  if (url.includes('tiktok')) return '🎵';
  if (url.includes('twitter') || url.includes('x.com')) return '🐦';
  return '🔗';
}

function extractYouTubeId(url) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/);
  return match ? match[1] : null;
}

function bindCourseEvents() {
  // Toggle course detail
  document.querySelectorAll('[data-coursetoggle]').forEach(el => {
    el.addEventListener('click', () => {
      const card = el.closest('.course-card-enhanced');
      card.classList.toggle('expanded');
    });
  });

  // Log videos button
  document.querySelectorAll('[data-logcourse]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const courseId = btn.getAttribute('data-logcourse');
      openLogVideosModal(courseId);
    });
  });

  // Save link buttons
  document.querySelectorAll('[data-savelink]').forEach(btn => {
    btn.addEventListener('click', () => {
      const courseId = btn.getAttribute('data-savelink');
      const input = document.getElementById('link-input-' + courseId);
      if (input && input.value.trim()) {
        saveVideoLink(courseId, input.value.trim());
        input.value = '';
      }
    });
  });

  // Delete link buttons
  document.querySelectorAll('[data-deletelink]').forEach(btn => {
    btn.addEventListener('click', () => {
      const linkId = btn.getAttribute('data-deletelink');
      const courseId = btn.getAttribute('data-courseid');
      deleteSavedLink(linkId, courseId);
    });
  });
}

function openLogVideosModal(courseId) {
  const courses = safeGet('zp_courses', []);
  const course = courses.find(c => c.id === courseId);
  if (!course) return;

  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');

  box.innerHTML = `<h3>Log Videos — ${course.name}</h3>
    <div class="modal-field">
      <label>How many videos did you watch today?</label>
      <input type="number" id="log-video-count" value="1" min="1" max="20">
    </div>
    <div class="modal-actions">
      <button class="modal-cancel" id="log-cancel">${t('cancel')}</button>
      <button class="modal-confirm" id="log-save">Log Videos</button>
    </div>`;

  overlay.classList.add('open');

  document.getElementById('log-cancel').addEventListener('click', closeModal);
  document.getElementById('log-save').addEventListener('click', () => {
    const count = parseInt(document.getElementById('log-video-count').value) || 1;
    logCourseVideos(courseId, count);
    closeModal();
  });
}

function logCourseVideos(courseId, count) {
  const courses = safeGet('zp_courses', []);
  const idx = courses.findIndex(c => c.id === courseId);
  if (idx < 0) return;

  const course = courses[idx];
  if (!course.videos) course.videos = [];

  for (let i = 0; i < count; i++) {
    const videoNum = (course.currentVideo || 0) + 1 + i;
    course.videos.push({
      id: generateId(),
      number: videoNum,
      date: new Date().toISOString(),
      title: ''
    });
  }
  course.currentVideo = (course.currentVideo || 0) + count;
  courses[idx] = course;
  safeSet('zp_courses', courses);

  // Update streak
  const streaks = safeGet('zp_streaks', {});
  streaks[courseId] = (streaks[courseId] || 0) + 1;
  safeSet('zp_streaks', streaks);

  logActivity('course_logged', `Logged ${count} videos for ${course.name}`);
  showToast(`✅ Logged ${count} video${count > 1 ? 's' : ''}!`);
  renderCourses();
}

async function saveVideoLink(courseId, url) {
  const videoId = extractYouTubeId(url);
  let title = '';
  let platform = 'Link';

  if (url.includes('youtube')) platform = 'YouTube';
  else if (url.includes('instagram')) platform = 'Instagram';
  else if (url.includes('tiktok')) platform = 'TikTok';
  else if (url.includes('twitter') || url.includes('x.com')) platform = 'Twitter';

  // Try to get YouTube title
  if (videoId) {
    try {
      const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`);
      if (res.ok) {
        const data = await res.json();
        title = data.title || '';
      }
    } catch {}
  }

  const link = {
    id: generateId(),
    url,
    title,
    platform,
    videoId,
    savedAt: new Date().toISOString()
  };

  if (courseId) {
    const courses = safeGet('zp_courses', []);
    const idx = courses.findIndex(c => c.id === courseId);
    if (idx >= 0) {
      if (!courses[idx].savedLinks) courses[idx].savedLinks = [];
      courses[idx].savedLinks.push(link);
      safeSet('zp_courses', courses);
    }
  } else {
    const global = safeGet('zp_savedvideos', []);
    global.push(link);
    safeSet('zp_savedvideos', global);
  }

  showToast('🔗 Link saved!');
  renderCourses();
}

function deleteSavedLink(linkId, courseId) {
  if (courseId) {
    const courses = safeGet('zp_courses', []);
    const idx = courses.findIndex(c => c.id === courseId);
    if (idx >= 0 && courses[idx].savedLinks) {
      courses[idx].savedLinks = courses[idx].savedLinks.filter(l => l.id !== linkId);
      safeSet('zp_courses', courses);
    }
  } else {
    let global = safeGet('zp_savedvideos', []);
    global = global.filter(l => l.id !== linkId);
    safeSet('zp_savedvideos', global);
  }
  renderCourses();
}

/* ========== BRAIN DUMP VIEW ========== */
function renderBrainDump() {
  const view = document.getElementById('view-braindump');
  const dumps = safeGet('zp_braindump', []);

  // Check for unorganized dumps older than 24h
  const rawDumps = dumps.filter(d => d.status === 'raw' || !d.status);
  const oldRawCount = rawDumps.filter(d => {
    const age = Date.now() - new Date(d.createdAt).getTime();
    return age > 24 * 60 * 60 * 1000;
  }).length;

  let html = `<div class="section-header"><h2>🧠 Brain Dump</h2></div>`;

  // Reminder banner
  if (oldRawCount > 0) {
    html += `<div class="braindump-reminder">
      <i class="fas fa-exclamation-triangle"></i>
      You have ${oldRawCount} unorganized thought${oldRawCount > 1 ? 's' : ''} waiting 🧠 — take 5 minutes to organize them.
    </div>`;
  }

  // Capture area
  html += `<div class="braindump-capture">
    <textarea id="bd-text" placeholder="💭 Drop anything here — no rules, no categories, no judgment..." rows="3"></textarea>
    <div class="braindump-capture-actions">
      <button class="braindump-mic" id="bd-mic"><i class="fas fa-microphone"></i></button>
      <button class="braindump-save" id="bd-save"><i class="fas fa-paper-plane"></i></button>
    </div>
  </div>`;

  // Feed
  dumps.forEach((d, i) => {
    const date = new Date(d.createdAt);
    const status = d.status || 'raw';
    const statusLabels = { raw: 'Raw', organized: 'Organized', task: 'Added to Tasks', note: 'Added to Notes' };

    html += `<div class="dump-card stagger-item" style="animation-delay:${i * 50}ms" data-dumpid="${d.id}">
      <div class="dump-card-header">
        <span class="dump-status-badge ${status}">${statusLabels[status]}</span>
      </div>
      <div class="dump-card-content">${d.text.length > 150 ? d.text.substring(0, 150) + '...' : d.text}</div>
      <div class="dump-card-time">${date.toLocaleString()}</div>
      <div class="dump-card-actions">
        <button data-dump-action="task" data-dumpid="${d.id}"><i class="fas fa-check"></i> As Task</button>
        <button data-dump-action="note" data-dumpid="${d.id}"><i class="fas fa-note-sticky"></i> To Notes</button>
        <button data-dump-action="schedule" data-dumpid="${d.id}"><i class="fas fa-calendar"></i> Schedule</button>
        <button data-dump-action="grok" data-dumpid="${d.id}"><i class="fas fa-robot"></i> Ask Grok</button>
        <button data-dump-action="delete" data-dumpid="${d.id}" class="dump-delete"><i class="fas fa-trash"></i></button>
      </div>
      <div id="grok-response-${d.id}"></div>
    </div>`;
  });

  if (dumps.length === 0) {
    html += `<div class="empty-state"><i class="fas fa-brain"></i><p>No thoughts yet. Drop one above!</p></div>`;
  }

  view.innerHTML = html;
  bindBrainDumpEvents();
}

function bindBrainDumpEvents() {
  // Save button
  document.getElementById('bd-save')?.addEventListener('click', () => {
    const text = document.getElementById('bd-text').value.trim();
    if (!text) return;
    const dumps = safeGet('zp_braindump', []);
    dumps.unshift({ id: generateId(), text, status: 'raw', createdAt: new Date().toISOString() });
    safeSet('zp_braindump', dumps);
    logActivity('braindump_saved', 'New thought captured');
    showToast('💭 Thought saved!');
    renderBrainDump();
  });

  // Mic button
  document.getElementById('bd-mic')?.addEventListener('click', () => startVoice('bd-text'));

  // Action buttons
  document.querySelectorAll('[data-dump-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-dump-action');
      const id = btn.getAttribute('data-dumpid');
      handleDumpAction(action, id);
    });
  });
}

async function handleDumpAction(action, dumpId) {
  const dumps = safeGet('zp_braindump', []);
  const dump = dumps.find(d => d.id === dumpId);
  if (!dump) return;

  if (action === 'task') {
    // Open task modal with title pre-filled
    const fakeTask = { title: dump.text.substring(0, 100), type: 'once', category: 'personal', priority: 'medium' };
    openTaskModal(fakeTask, false);
    // Mark as processed
    dump.status = 'task';
    safeSet('zp_braindump', dumps);
  } else if (action === 'note') {
    // Open note modal pre-filled
    openNoteModal({ title: '', content: dump.text, type: 'thought' });
    dump.status = 'note';
    safeSet('zp_braindump', dumps);
  } else if (action === 'schedule') {
    openTaskModal(null, false, 'once');
    dump.status = 'organized';
    safeSet('zp_braindump', dumps);
  } else if (action === 'grok') {
    await organizeDumpWithGrok(dump);
  } else if (action === 'delete') {
    const filtered = dumps.filter(d => d.id !== dumpId);
    safeSet('zp_braindump', filtered);
    showToast('Thought deleted');
    renderBrainDump();
  }
}

async function organizeDumpWithGrok(dump) {
  const responseArea = document.getElementById('grok-response-' + dump.id);
  if (!responseArea) return;

  responseArea.innerHTML = `<div class="dump-grok-response"><div class="grok-label">🤖 Grok</div><p>Thinking...</p></div>`;

  const p = getPrefs();
  const apiKey = p.grokApiKey;
  if (!apiKey) {
    responseArea.innerHTML = `<div class="dump-grok-response"><div class="grok-label">🤖 Grok</div><p>No API key set. Go to Settings.</p></div>`;
    return;
  }

  const prompt = `Analyze this thought from my brain dump and help me organize it:
"${dump.text}"

Tell me:
1. Is this a task, note, idea, or something else?
2. Suggested category (learning, personal, tech, business, social, career)
3. Priority if it's a task (high, medium, low)
4. A cleaned-up, actionable version

Be brief and helpful.`;

  try {
    const result = await callGroqAPI(apiKey.trim(), [{ role: 'user', content: prompt }], 300);
    if (!result.success) throw new Error(result.error);
    const reply = result.reply;

    responseArea.innerHTML = `<div class="dump-grok-response">
      <div class="grok-label">🤖 AI Suggestion</div>
      <p>${reply.replace(/\n/g, '<br>')}</p>
      <div class="dump-grok-actions">
        <button class="modal-confirm" data-accept-task="${dump.id}">Accept as Task</button>
        <button class="modal-cancel" data-accept-note="${dump.id}">Accept as Note</button>
        <button class="modal-cancel" data-dismiss-grok="${dump.id}">Dismiss</button>
      </div>
    </div>`;

    // Bind accept buttons
    responseArea.querySelector('[data-accept-task]')?.addEventListener('click', () => {
      handleDumpAction('task', dump.id);
    });
    responseArea.querySelector('[data-accept-note]')?.addEventListener('click', () => {
      handleDumpAction('note', dump.id);
    });
    responseArea.querySelector('[data-dismiss-grok]')?.addEventListener('click', () => {
      responseArea.innerHTML = '';
    });
  } catch {
    responseArea.innerHTML = `<div class="dump-grok-response"><div class="grok-label">🤖 Grok</div><p>Error getting suggestion. Try again.</p></div>`;
  }
}

/* ========== NOTES VIEW ========== */
let notesFilter = 'all';
let notesSearch = '';

function renderNotes() {
  const view = document.getElementById('view-notes');
  let notes = safeGet('zp_notes', []);

  // Apply filters
  if (notesFilter !== 'all') {
    notes = notes.filter(n => n.type === notesFilter);
  }
  if (notesSearch) {
    const search = notesSearch.toLowerCase();
    notes = notes.filter(n => (n.title || '').toLowerCase().includes(search) || (n.content || '').toLowerCase().includes(search));
  }

  // Sort pinned first
  notes.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

  let html = `<div class="notes-header">
    <div class="search-bar">
      <input type="text" id="notes-search" placeholder="Search notes..." value="${notesSearch}">
    </div>
    <div class="notes-filter-chips">
      <button class="note-filter-chip ${notesFilter === 'all' ? 'active' : ''}" data-notefilter="all">All</button>
      ${Object.entries(NOTE_TYPES).map(([key, val]) => 
        `<button class="note-filter-chip ${notesFilter === key ? 'active' : ''}" data-notefilter="${key}">${val.icon} ${val.label}</button>`
      ).join('')}
    </div>
  </div>`;

  html += `<div class="notes-grid">`;
  notes.forEach((n, i) => {
    const date = new Date(n.createdAt || n.updatedAt);
    const noteType = NOTE_TYPES[n.type] || NOTE_TYPES.thought;
    html += `<div class="note-card-enhanced ${n.pinned ? 'pinned' : ''} ${n.type === 'code' ? 'note-type-code' : ''} stagger-item" style="animation-delay:${i * 50}ms" data-noteid="${n.id}">
      <div class="note-card-strip" style="background:${noteType.color}"></div>
      <div class="note-card-body">
        <div class="note-card-type">${noteType.icon} ${noteType.label}</div>
        ${n.title ? `<div class="note-card-title">${n.title}</div>` : ''}
        <div class="note-card-preview">${(n.content || '').substring(0, 100)}</div>
        <div class="note-card-footer">
          <span class="note-card-date">${date.toLocaleDateString()}</span>
          <div class="note-card-actions">
            <button data-notepin="${n.id}"><i class="fas fa-thumbtack"></i></button>
            <button data-notedelete="${n.id}"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>`;
  });
  html += `</div>`;

  if (notes.length === 0) {
    html += `<div class="empty-state"><i class="fas fa-note-sticky"></i><p>No notes yet</p></div>`;
  }

  html += `<button class="task-fab" id="add-note-fab"><i class="fas fa-plus"></i></button>`;

  view.innerHTML = html;
  bindNotesEvents();
}

function bindNotesEvents() {
  // Search
  document.getElementById('notes-search')?.addEventListener('input', (e) => {
    notesSearch = e.target.value;
    renderNotes();
  });

  // Filter chips
  document.querySelectorAll('[data-notefilter]').forEach(chip => {
    chip.addEventListener('click', () => {
      notesFilter = chip.getAttribute('data-notefilter');
      renderNotes();
    });
  });

  // FAB
  document.getElementById('add-note-fab')?.addEventListener('click', () => openNoteModal());

  // Note cards
  document.querySelectorAll('.note-card-enhanced').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const id = card.getAttribute('data-noteid');
      const notes = safeGet('zp_notes', []);
      const note = notes.find(n => n.id === id);
      if (note) openNoteModal(note);
    });
  });

  // Pin buttons
  document.querySelectorAll('[data-notepin]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-notepin');
      const notes = safeGet('zp_notes', []);
      const idx = notes.findIndex(n => n.id === id);
      if (idx >= 0) {
        notes[idx].pinned = !notes[idx].pinned;
        safeSet('zp_notes', notes);
        renderNotes();
      }
    });
  });

  // Delete buttons
  document.querySelectorAll('[data-notedelete]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-notedelete');
      let notes = safeGet('zp_notes', []);
      notes = notes.filter(n => n.id !== id);
      safeSet('zp_notes', notes);
      showToast('Note deleted');
      renderNotes();
    });
  });
}

function openNoteModal(note) {
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  const isEdit = !!note && note.id;

  const noteTypes = Object.entries(NOTE_TYPES).map(([key, val]) => 
    `<button class="modal-pill ${(isEdit && note.type === key) || (!isEdit && key === 'thought') ? 'active' : ''}" data-notetype="${key}">${val.icon} ${val.label}</button>`
  ).join('');

  box.innerHTML = `<h3>${isEdit ? 'Edit Note' : 'New Note'}</h3>
    <div class="modal-field">
      <label>Type</label>
      <div class="modal-pills" id="note-type-pills">${noteTypes}</div>
    </div>
    <div class="modal-field">
      <label>Title (optional)</label>
      <input type="text" id="note-title" value="${isEdit ? (note.title || '') : ''}" placeholder="Note title...">
    </div>
    <div class="modal-field">
      <label>Content</label>
      <div class="note-modal-toolbar">
        <button data-format="bold" title="Bold"><i class="fas fa-bold"></i></button>
        <button data-format="italic" title="Italic"><i class="fas fa-italic"></i></button>
        <button data-format="list" title="Bullet List"><i class="fas fa-list"></i></button>
        <button id="note-voice-btn" title="Voice Input"><i class="fas fa-microphone"></i></button>
        <button id="note-polish-btn" title="Polish with Grok"><i class="fas fa-magic"></i></button>
      </div>
      <textarea id="note-content" rows="6" placeholder="Write your note...">${isEdit ? (note.content || '') : ''}</textarea>
    </div>
    <div id="note-polish-area"></div>
    <div class="modal-actions">
      <button class="modal-cancel" id="note-cancel">${t('cancel')}</button>
      ${isEdit ? `<button class="modal-delete" id="note-delete">${t('delete')}</button>` : ''}
      <button class="modal-confirm" id="note-save">${isEdit ? t('save') : 'Save Note'}</button>
    </div>`;

  overlay.classList.add('open');

  // Type pills
  box.querySelectorAll('[data-notetype]').forEach(pill => {
    pill.addEventListener('click', () => {
      box.querySelectorAll('[data-notetype]').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  // Voice button
  document.getElementById('note-voice-btn')?.addEventListener('click', () => startVoice('note-content'));

  // Polish button
  document.getElementById('note-polish-btn')?.addEventListener('click', () => polishNoteWithGrok());

  document.getElementById('note-cancel').addEventListener('click', closeModal);

  if (isEdit) {
    document.getElementById('note-delete')?.addEventListener('click', () => {
      let notes = safeGet('zp_notes', []);
      notes = notes.filter(n => n.id !== note.id);
      safeSet('zp_notes', notes);
      closeModal();
      showToast('Note deleted');
      renderNotes();
    });
  }

  document.getElementById('note-save').addEventListener('click', () => {
    const title = document.getElementById('note-title').value.trim();
    const content = document.getElementById('note-content').value.trim();
    const type = box.querySelector('[data-notetype].active')?.getAttribute('data-notetype') || 'thought';
    
    if (!content && !title) { showToast('Add some content'); return; }

    const notes = safeGet('zp_notes', []);
    if (isEdit) {
      const idx = notes.findIndex(n => n.id === note.id);
      if (idx >= 0) {
        notes[idx] = { ...notes[idx], title, content, type, updatedAt: new Date().toISOString() };
      }
    } else {
      notes.unshift({ id: generateId(), title, content, type, pinned: false, createdAt: new Date().toISOString() });
    }
    safeSet('zp_notes', notes);
    logActivity('note_saved', `Note: ${title || 'Untitled'}`);
    closeModal();
    showToast(isEdit ? 'Note updated' : 'Note saved');
    renderNotes();
  });
}

async function polishNoteWithGrok() {
  const content = document.getElementById('note-content').value.trim();
  if (!content) { showToast('Write something first'); return; }

  const area = document.getElementById('note-polish-area');
  area.innerHTML = `<div class="dump-grok-response"><p>Polishing...</p></div>`;

  const p = getPrefs();
  if (!p.grokApiKey) {
    area.innerHTML = `<div class="dump-grok-response"><p>No API key. Set in Settings.</p></div>`;
    return;
  }

  try {
    const result = await callGroqAPI(p.grokApiKey.trim(), [{ role: 'user', content: `Polish and format this note nicely. Fix grammar, improve clarity, but keep the meaning:\n\n"${content}"` }], 400);
    if (!result.success) throw new Error(result.error);
    const polished = result.reply || content;

    area.innerHTML = `<div class="note-polish-compare">
      <div><div class="polish-label">Before</div>${content}</div>
      <div><div class="polish-label">After</div>${polished}</div>
    </div>
    <div class="dump-grok-actions" style="margin-top:var(--space-3)">
      <button class="modal-confirm" id="accept-polish">Accept</button>
      <button class="modal-cancel" id="dismiss-polish">Keep Original</button>
    </div>`;

    document.getElementById('accept-polish')?.addEventListener('click', () => {
      document.getElementById('note-content').value = polished;
      area.innerHTML = '';
    });
    document.getElementById('dismiss-polish')?.addEventListener('click', () => {
      area.innerHTML = '';
    });
  } catch {
    area.innerHTML = `<div class="dump-grok-response"><p>Error polishing. Try again.</p></div>`;
  }
}

/* ========== REPORTS VIEW ========== */
let reportsTab = 'daily';
let reportDate = todayStr();

function renderReports() {
  const view = document.getElementById('view-reports');

  let html = `<div class="section-header"><h2>${t('reports_title')}</h2></div>
    <div class="reports-tabs">
      <button class="report-tab ${reportsTab === 'daily' ? 'active' : ''}" data-reporttab="daily">Daily</button>
      <button class="report-tab ${reportsTab === 'weekly' ? 'active' : ''}" data-reporttab="weekly">Weekly</button>
      <button class="report-tab ${reportsTab === 'monthly' ? 'active' : ''}" data-reporttab="monthly">Monthly</button>
    </div>`;

  if (reportsTab === 'daily') {
    html += renderDailyReport();
  } else if (reportsTab === 'weekly') {
    html += renderWeeklyReport();
  } else {
    html += renderMonthlyReport();
  }

  view.innerHTML = html;
  bindReportEvents();
}

function renderDailyReport() {
  const reports = safeGet('zp_reports', {});
  const report = reports[reportDate] || calculateTodayReport();
  const score = calculateDayScore(report);
  const scoreColor = score >= 80 ? 'var(--priority-low)' : score >= 50 ? 'var(--priority-medium)' : 'var(--priority-high)';

  const d4State = reportDate === todayStr() ? safeGet('zp_daily4', {}) : (report.daily4 || {});
  const namazState = reportDate === todayStr() ? safeGet('zp_namaz_daily', {}) : (report.namaz || {});

  let html = `<div class="report-date-nav">
    <button id="report-prev"><i class="fas fa-chevron-left"></i></button>
    <span>${reportDate}</span>
    <button id="report-next"><i class="fas fa-chevron-right"></i></button>
  </div>`;

  // Score card
  html += `<div class="report-score-card">
    <div class="report-score-circle" style="--score-color:${scoreColor}">
      <span class="report-score-value">${score}%</span>
    </div>
    <div class="report-score-label">Day Score</div>
  </div>`;

  // Daily 4 status
  html += `<div class="report-section">
    <h4>🎯 Daily 4</h4>
    <div class="report-checklist">`;
  const d4Tasks = d4State.tasks || {};
  Object.entries(d4Tasks).forEach(([id, state]) => {
    html += `<div class="report-check-item ${state.checked ? 'done' : ''}"><i class="fas fa-check"></i></div>`;
  });
  if (Object.keys(d4Tasks).length === 0) {
    html += '<p style="font-size:0.8rem;color:var(--text-muted)">No Daily 4 data</p>';
  }
  html += `</div></div>`;

  // Namaz status
  html += `<div class="report-section">
    <h4>🕌 Namaz</h4>
    <div class="report-checklist">`;
  ['fajr','zuhr','asr','maghrib','isha'].forEach(p => {
    const prayed = namazState[p] && namazState[p].prayed;
    html += `<div class="report-check-item ${prayed ? 'namaz-done' : ''}"><i class="fas fa-check"></i></div>`;
  });
  html += `</div></div>`;

  // Stats
  html += `<div class="report-section">
    <h4>📊 Stats</h4>
    <div class="report-stats-grid">
      <div class="report-stat-item">
        <div class="stat-value">${report.tasksCompleted || 0}/${report.tasksTotal || 0}</div>
        <div class="stat-label">Tasks</div>
      </div>
      <div class="report-stat-item">
        <div class="stat-value">${report.namazCompleted || 0}/5</div>
        <div class="stat-label">Prayers</div>
      </div>
    </div>
  </div>`;

  return html;
}

function renderWeeklyReport() {
  const reports = safeGet('zp_reports', {});
  const streaks = safeGet('zp_streaks', {});
  const tasks = safeGet('zp_tasks', []);

  // Get last 7 days
  const days = [];
  const dayLabels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    const report = reports[dateStr] || { tasksCompleted: 0, tasksTotal: 1, namazCompleted: 0 };
    const score = calculateDayScore(report);
    days.push({ date: dateStr, score, day: dayLabels[d.getDay()] });
  }

  const maxScore = Math.max(...days.map(d => d.score));
  const bestDay = days.find(d => d.score === maxScore);

  let html = `<div class="weekly-chart">`;
  days.forEach(d => {
    const height = Math.max(10, (d.score / 100) * 100);
    const barClass = d.score >= 80 ? 'high' : d.score >= 50 ? 'medium' : 'low';
    const isBest = d.date === bestDay?.date && d.score > 0;
    html += `<div class="weekly-chart-bar">
      <div class="bar ${barClass} ${isBest ? 'best' : ''}" style="height:${height}px" title="${d.score}%"></div>
      <span class="day-label">${d.day}</span>
    </div>`;
  });
  html += `</div>`;

  // Weekly stats
  const totalCompleted = days.reduce((sum, d) => sum + (reports[d.date]?.tasksCompleted || 0), 0);
  html += `<div class="report-section">
    <h4>📊 This Week</h4>
    <div class="report-stats-grid">
      <div class="report-stat-item">
        <div class="stat-value">${totalCompleted}</div>
        <div class="stat-label">Tasks Done</div>
      </div>
      <div class="report-stat-item">
        <div class="stat-value">${bestDay?.day || '-'}</div>
        <div class="stat-label">Best Day</div>
      </div>
    </div>
  </div>`;

  // Streak tracker
  html += `<div class="streak-tracker">
    <h4>🔥 Streaks</h4>`;
  const streakEntries = Object.entries(streaks).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 10);
  if (streakEntries.length > 0) {
    streakEntries.forEach(([id, count]) => {
      const task = tasks.find(tk => tk.id === id);
      const fires = count >= 30 ? '🔥🔥🔥' : count >= 14 ? '🔥🔥' : count >= 7 ? '🔥' : '';
      html += `<div class="streak-item">
        <span class="streak-icon">${task?.icon || '📌'}</span>
        <div class="streak-info">
          <div class="streak-name">${task?.title || 'Unknown'}</div>
          <div class="streak-best">Best: ${count} days</div>
        </div>
        <span class="streak-count ${count >= 7 ? 'fire-glow' : ''}">${fires} ${count}</span>
      </div>`;
    });
  } else {
    html += `<p style="font-size:0.8rem;color:var(--text-muted)">No streaks yet. Keep at it!</p>`;
  }
  html += `</div>`;

  return html;
}

function renderMonthlyReport() {
  const reports = safeGet('zp_reports', {});
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = now.getDate();

  const dayLabels = ['S','M','T','W','T','F','S'];

  let html = `<div class="monthly-heatmap">
    <div class="heatmap-header">
      <h4>${MONTH_NAMES.en[month]} ${year}</h4>
    </div>
    <div class="heatmap-grid">`;

  // Day labels
  dayLabels.forEach(d => {
    html += `<div class="heatmap-day-label">${d}</div>`;
  });

  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    html += `<div class="heatmap-cell empty"></div>`;
  }

  // Days
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const report = reports[dateStr];
    const isFuture = day > today;
    const isToday = day === today;

    let cellClass = 'future';
    if (!isFuture && report) {
      const score = calculateDayScore(report);
      cellClass = score >= 80 ? 'high' : score >= 50 ? 'medium' : 'low';
    } else if (!isFuture) {
      cellClass = 'low';
    }

    html += `<div class="heatmap-cell ${cellClass} ${isToday ? 'today' : ''}" data-heatmapdate="${dateStr}">${day}</div>`;
  }

  html += `</div></div>`;

  // Monthly stats
  const monthDates = Object.keys(reports).filter(d => d.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`));
  const totalTasks = monthDates.reduce((sum, d) => sum + (reports[d]?.tasksCompleted || 0), 0);
  const totalPrayers = monthDates.reduce((sum, d) => sum + (reports[d]?.namazCompleted || 0), 0);
  const avgScore = monthDates.length ? Math.round(monthDates.reduce((sum, d) => sum + calculateDayScore(reports[d]), 0) / monthDates.length) : 0;

  html += `<div class="report-section">
    <h4>📊 Month Summary</h4>
    <div class="report-stats-grid">
      <div class="report-stat-item">
        <div class="stat-value">${totalTasks}</div>
        <div class="stat-label">Tasks Done</div>
      </div>
      <div class="report-stat-item">
        <div class="stat-value">${totalPrayers}</div>
        <div class="stat-label">Prayers</div>
      </div>
      <div class="report-stat-item">
        <div class="stat-value">${avgScore}%</div>
        <div class="stat-label">Avg Score</div>
      </div>
      <div class="report-stat-item">
        <div class="stat-value">${monthDates.length}</div>
        <div class="stat-label">Days Tracked</div>
      </div>
    </div>
  </div>`;

  return html;
}

function calculateTodayReport() {
  const tasks = safeGet('zp_tasks', []);
  const todayTasks = tasks.filter(tk => isTaskForToday(tk));
  const d4 = safeGet('zp_daily4', {});
  const namaz = safeGet('zp_namaz_daily', {});

  return {
    tasksCompleted: todayTasks.filter(tk => tk.completed).length,
    tasksTotal: todayTasks.length,
    namazCompleted: ['fajr','zuhr','asr','maghrib','isha'].filter(p => namaz[p]?.prayed).length,
    daily4: d4,
    namaz: namaz
  };
}

function calculateDayScore(report) {
  if (!report) return 0;
  const taskScore = report.tasksTotal ? (report.tasksCompleted / report.tasksTotal) * 100 : 0;
  const namazScore = (report.namazCompleted || 0) / 5 * 100;
  
  // Check Daily 4
  let d4Score = 0;
  if (report.daily4 && report.daily4.tasks) {
    const d4Tasks = Object.values(report.daily4.tasks);
    const d4Done = d4Tasks.filter(t => t.checked).length;
    d4Score = d4Tasks.length ? (d4Done / d4Tasks.length) * 100 : 0;
  }

  // Weighted: Daily 4 = 40%, Namaz = 30%, Tasks = 30%
  return Math.round(d4Score * 0.4 + namazScore * 0.3 + taskScore * 0.3);
}

function bindReportEvents() {
  // Tab buttons
  document.querySelectorAll('[data-reporttab]').forEach(btn => {
    btn.addEventListener('click', () => {
      reportsTab = btn.getAttribute('data-reporttab');
      renderReports();
    });
  });

  // Date navigation
  document.getElementById('report-prev')?.addEventListener('click', () => {
    const d = new Date(reportDate);
    d.setDate(d.getDate() - 1);
    reportDate = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    renderReports();
  });

  document.getElementById('report-next')?.addEventListener('click', () => {
    const d = new Date(reportDate);
    d.setDate(d.getDate() + 1);
    const newDate = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    if (newDate <= todayStr()) {
      reportDate = newDate;
      renderReports();
    }
  });

  // Heatmap cells
  document.querySelectorAll('[data-heatmapdate]').forEach(cell => {
    cell.addEventListener('click', () => {
      const date = cell.getAttribute('data-heatmapdate');
      if (date <= todayStr()) {
        reportDate = date;
        reportsTab = 'daily';
        renderReports();
      }
    });
  });
}

/* ========== NUDGE MODE ========== */
function renderNudge() {
  const view = document.getElementById('view-nudge');
  const tasks = safeGet('zp_tasks', []);
  const stuckTasks = tasks.filter(tk => tk.type === 'stuck' && !tk.completed);
  const nudgeProgress = safeGet('zp_nudge', {});

  // Calculate overall progress
  let totalSteps = 0, completedSteps = 0;
  stuckTasks.forEach(tk => {
    if (tk.steps) {
      totalSteps += tk.steps.length;
      completedSteps += (tk.currentStep || 1) - 1;
    }
  });
  const overallProgress = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  let html = `<div class="nudge-header">
    <h2>💪 Nudge Mode — Unstick Your Life</h2>
    <p>Small steps every day beat big plans never started.</p>
  </div>`;

  // Overall progress
  html += `<div class="nudge-overall">
    <div class="overall-label">Total Stuck Task Progress</div>
    <div class="overall-value">${overallProgress}%</div>
  </div>`;

  if (stuckTasks.length === 0) {
    html += `<div class="empty-state"><i class="fas fa-trophy"></i><p>🏆 No stuck tasks! You've conquered them all!</p></div>`;
  } else {
    stuckTasks.forEach((task, idx) => {
      const currentStep = task.currentStep || 1;
      const totalStepsTask = task.steps ? task.steps.length : 1;
      const progress = ((currentStep - 1) / totalStepsTask) * 100;
      const stepText = task.steps ? task.steps[currentStep - 1] : 'Complete this task';

      html += `<div class="nudge-task-card ${idx === 0 ? 'expanded' : ''}" data-nudgetask="${task.id}">
        <div class="nudge-task-header" data-nudgetoggle="${task.id}">
          <span class="nudge-task-icon">${task.icon}</span>
          <div class="nudge-task-info">
            <h4>${task.title}</h4>
            <div class="nudge-progress-text">Step ${currentStep} of ${totalStepsTask}</div>
            <div class="nudge-progress-bar">
              <div class="nudge-progress-fill" style="width:${progress}%"></div>
            </div>
          </div>
          <i class="fas fa-chevron-down nudge-task-chevron"></i>
        </div>
        <div class="nudge-task-detail">
          <div class="nudge-current-step">
            <div class="nudge-step-label">Today's Step ${currentStep}</div>
            <div class="nudge-step-text">${stepText}</div>
            <div class="nudge-question">Can you do just 5 minutes of this today? 💪</div>
          </div>
          <div class="nudge-actions">
            <button class="nudge-action-btn yes" data-nudgeyes="${task.id}">✅ Yes, I'm doing it!</button>
            <button class="nudge-action-btn skip" data-nudgeskip="${task.id}">⏰ Not today — remind tomorrow</button>
            <button class="nudge-action-btn grok" data-nudgegrok="${task.id}">🤖 Ask Grok for help</button>
          </div>
          <div id="nudge-grok-${task.id}"></div>
          <div id="nudge-timer-${task.id}" class="nudge-timer" style="display:none">5:00</div>
        </div>
      </div>`;
    });
  }

  view.innerHTML = html;
  bindNudgeEvents();
}

function bindNudgeEvents() {
  // Toggle cards
  document.querySelectorAll('[data-nudgetoggle]').forEach(el => {
    el.addEventListener('click', () => {
      const card = el.closest('.nudge-task-card');
      card.classList.toggle('expanded');
    });
  });

  // Yes buttons
  document.querySelectorAll('[data-nudgeyes]').forEach(btn => {
    btn.addEventListener('click', () => {
      const taskId = btn.getAttribute('data-nudgeyes');
      startNudgeTimer(taskId);
    });
  });

  // Skip buttons
  document.querySelectorAll('[data-nudgeskip]').forEach(btn => {
    btn.addEventListener('click', () => {
      const taskId = btn.getAttribute('data-nudgeskip');
      const nudge = safeGet('zp_nudge', {});
      if (!nudge[taskId]) nudge[taskId] = { skippedDays: [] };
      nudge[taskId].skippedDays.push(todayStr());
      nudge[taskId].lastAttempted = todayStr();
      safeSet('zp_nudge', nudge);
      showToast("No worries — it'll be here tomorrow 💙");
    });
  });

  // Grok help buttons
  document.querySelectorAll('[data-nudgegrok]').forEach(btn => {
    btn.addEventListener('click', () => {
      const taskId = btn.getAttribute('data-nudgegrok');
      askNudgeGrokHelp(taskId);
    });
  });
}

function startNudgeTimer(taskId) {
  const timerEl = document.getElementById('nudge-timer-' + taskId);
  if (!timerEl) return;

  timerEl.style.display = 'block';
  let seconds = 300;

  if (nudgeInterval) clearInterval(nudgeInterval);
  nudgeInterval = setInterval(() => {
    seconds--;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    timerEl.textContent = `${m}:${String(s).padStart(2, '0')}`;

    if (seconds <= 0) {
      clearInterval(nudgeInterval);
      completeNudgeStep(taskId);
    }
  }, 1000);

  // Add early complete button
  timerEl.innerHTML += `<button class="nudge-action-btn yes" style="margin-top:var(--space-3)" onclick="completeNudgeStep('${taskId}')">Done Early!</button>`;
}

function completeNudgeStep(taskId) {
  if (nudgeInterval) clearInterval(nudgeInterval);

  const tasks = safeGet('zp_tasks', []);
  const task = tasks.find(tk => tk.id === taskId);
  if (!task) return;

  const wasLastStep = task.steps && task.currentStep >= task.steps.length;

  if (task.steps && task.currentStep < task.steps.length) {
    task.currentStep++;
  } else if (task.steps) {
    task.completed = true;
    task.completedAt = new Date().toISOString();
  }

  safeSet('zp_tasks', tasks);

  // Update nudge progress
  const nudge = safeGet('zp_nudge', {});
  if (!nudge[taskId]) nudge[taskId] = { completedSteps: [] };
  nudge[taskId].completedSteps.push({ step: task.currentStep - 1, date: todayStr() });
  nudge[taskId].lastAttempted = todayStr();
  safeSet('zp_nudge', nudge);

  logActivity('nudge_completed', `Completed step for ${task.title}`);

  if (wasLastStep) {
    showToast('🏆 Task Fully Complete! Amazing!');
    fireConfetti();
    setTimeout(fireConfetti, 500);
    setTimeout(fireConfetti, 1000);
  } else {
    showToast(`🎉 Step ${task.currentStep - 1} complete! Keep going!`);
    fireConfetti();
  }

  renderNudge();
}

async function askNudgeGrokHelp(taskId) {
  const tasks = safeGet('zp_tasks', []);
  const task = tasks.find(tk => tk.id === taskId);
  if (!task) return;

  const area = document.getElementById('nudge-grok-' + taskId);
  if (!area) return;

  const currentStep = task.currentStep || 1;
  const stepText = task.steps ? task.steps[currentStep - 1] : 'Complete task';

  area.innerHTML = `<div class="dump-grok-response"><p>Thinking...</p></div>`;

  const p = getPrefs();
  if (!p.grokApiKey) {
    area.innerHTML = `<div class="dump-grok-response"><p>No API key. Set in Settings.</p></div>`;
    return;
  }

  const prompt = `I'm stuck on this task: "${task.title}"
Current step: "${stepText}"
${task.notes ? `Context: ${task.notes}` : ''}

Give me 3 practical tips to get started on this step right now. Be brief, actionable, and encouraging.`;

  try {
    const result = await callGroqAPI(p.grokApiKey.trim(), [{ role: 'user', content: prompt }], 300);
    if (!result.success) throw new Error(result.error);

    area.innerHTML = `<div class="dump-grok-response">
      <div class="grok-label">🤖 AI Tips</div>
      <p>${result.reply.replace(/\n/g, '<br>')}</p>
    </div>`;
  } catch (err) {
    area.innerHTML = `<div class="dump-grok-response"><p>Error: ${err.message || 'Try again.'}</p></div>`;
  }
}

/* ========== SETTINGS VIEW ========== */
function renderSettings() {
  const view = document.getElementById('view-settings');
  const p = getPrefs();
  const activity = safeGet('zp_activity', []).slice(0, 50);

  let html = `
    <!-- Profile Card -->
    <div class="settings-profile">
      <img src="https://i.ibb.co/Hpdcr3Xy/image.jpg" alt="Mateen" class="settings-profile-avatar">
      <div class="settings-profile-info">
        <h3 id="profile-name">${p.userName}</h3>
        <p>Zindagi_Pro</p>
      </div>
      <button class="settings-profile-edit" id="edit-name-btn"><i class="fas fa-pen"></i></button>
    </div>

    <!-- Mission Statement -->
    <div class="settings-mission">
      <label>🎯 Mission Statement</label>
      <textarea id="settings-mission" rows="2">${p.mission}</textarea>
      <button id="save-mission">Save Mission</button>
    </div>

    <!-- Groq AI Group -->
    <div class="settings-group-enhanced">
      <div class="settings-group-header">
        <div class="settings-group-icon" style="background:#2563eb"><i class="fas fa-robot"></i></div>
        <span class="settings-group-title">Groq AI</span>
      </div>
      <div class="settings-item">
        <span class="settings-item-label">API Key</span>
        <div class="settings-item-control" style="flex-direction:column;align-items:flex-end;gap:4px">
          <div style="display:flex;gap:4px">
            <input type="password" id="settings-grok-key" value="${p.grokApiKey}" placeholder="gsk_..." style="width:150px;padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--surface2);font-size:0.8rem">
            <button id="toggle-key-visibility" style="padding:6px 10px;border-radius:6px;background:var(--surface2)"><i class="fas fa-eye"></i></button>
          </div>
        </div>
      </div>
      <div class="settings-item">
        <span class="settings-item-label">Actions</span>
        <div class="settings-item-control">
          <button id="save-grok-key" style="padding:6px 12px;border-radius:6px;background:var(--primary);color:#fff;font-size:0.8rem">${t('save_key')}</button>
          <button id="test-grok-key" style="padding:6px 12px;border-radius:6px;background:var(--surface2);font-size:0.8rem">${t('test_key')}</button>
        </div>
      </div>
      <div class="settings-item" style="flex-direction:column;align-items:flex-start;gap:4px">
        <a href="https://console.groq.com/keys" target="_blank" style="font-size:0.75rem;color:var(--primary)">🔑 Get your API key at console.groq.com/keys</a>
        <div class="grok-status" id="grok-status" style="font-size:0.8rem"></div>
      </div>
    </div>

    <!-- Appearance Group -->
    <div class="settings-group-enhanced">
      <div class="settings-group-header">
        <div class="settings-group-icon" style="background:#8b5cf6"><i class="fas fa-palette"></i></div>
        <span class="settings-group-title">Appearance</span>
      </div>
      <div class="settings-item">
        <span class="settings-item-label">Auto Theme by Time</span>
        <label class="toggle-switch">
          <input type="checkbox" id="setting-autotheme" ${p.autoTheme ? 'checked' : ''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-item">
        <span class="settings-item-label">${t('language_label')}</span>
        <div class="settings-lang-selector">
          <button class="settings-lang-btn ${p.language === 'en' ? 'active' : ''}" data-setlang="en">English</button>
          <button class="settings-lang-btn ${p.language === 'ur' ? 'active' : ''}" data-setlang="ur">اردو</button>
        </div>
      </div>
      ${!p.autoTheme ? `<div class="settings-theme-swatches">
        <div class="theme-swatch ${p.manualTheme === 'predawn' ? 'active' : ''}" data-settheme="predawn" style="background:#7c3aed"></div>
        <div class="theme-swatch ${p.manualTheme === 'morning' ? 'active' : ''}" data-settheme="morning" style="background:#2563eb"></div>
        <div class="theme-swatch ${p.manualTheme === 'midday' ? 'active' : ''}" data-settheme="midday" style="background:#d97706"></div>
        <div class="theme-swatch ${p.manualTheme === 'afternoon' ? 'active' : ''}" data-settheme="afternoon" style="background:#059669"></div>
        <div class="theme-swatch ${p.manualTheme === 'evening' ? 'active' : ''}" data-settheme="evening" style="background:#4f46e5"></div>
        <div class="theme-swatch ${p.manualTheme === 'night' ? 'active' : ''}" data-settheme="night" style="background:#475569"></div>
      </div>` : ''}
    </div>

    <!-- Namaz Times Group -->
    <div class="settings-group-enhanced">
      <div class="settings-group-header">
        <div class="settings-group-icon" style="background:#f59e0b"><i class="fas fa-mosque"></i></div>
        <span class="settings-group-title">${t('namaz_times_label')}</span>
      </div>
      ${['fajr','zuhr','asr','maghrib','isha'].map(pr => `
        <div class="settings-item">
          <span class="settings-item-label">${NAMAZ_NAMES[p.language][pr]}</span>
          <input type="time" id="namaz-time-${pr}" value="${p.namazTimes[pr]}" style="padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--surface2)">
        </div>
      `).join('')}
      <div style="padding:12px 16px">
        <button class="save-progress-btn" id="save-namaz-times" style="width:100%">Save Namaz Times</button>
      </div>
    </div>

    <!-- Notifications Group -->
    <div class="settings-group-enhanced">
      <div class="settings-group-header">
        <div class="settings-group-icon" style="background:#ef4444"><i class="fas fa-bell"></i></div>
        <span class="settings-group-title">${t('notifications_label')}</span>
      </div>
      <div class="settings-item">
        <span class="settings-item-label">Enable Notifications</span>
        <label class="toggle-switch">
          <input type="checkbox" id="setting-notifications" ${p.notifications ? 'checked' : ''}>
          <span class="toggle-slider"></span>
        </label>
      </div>
      <div class="settings-item">
        <span class="settings-item-label">Task Reminder (min)</span>
        <select id="setting-reminder-mins" style="padding:6px;border-radius:6px;border:1px solid var(--border);background:var(--surface2)">
          <option value="5" ${p.taskReminderMins === 5 ? 'selected' : ''}>5</option>
          <option value="10" ${p.taskReminderMins === 10 ? 'selected' : ''}>10</option>
          <option value="15" ${p.taskReminderMins === 15 ? 'selected' : ''}>15</option>
          <option value="30" ${p.taskReminderMins === 30 ? 'selected' : ''}>30</option>
        </select>
      </div>
    </div>

    <!-- Data Group -->
    <div class="settings-group-enhanced">
      <div class="settings-group-header">
        <div class="settings-group-icon" style="background:#64748b"><i class="fas fa-database"></i></div>
        <span class="settings-group-title">Data</span>
      </div>
      <div class="settings-data-buttons">
        <button class="settings-data-btn export" id="export-data-btn"><i class="fas fa-download"></i> ${t('export_data')}</button>
        <button class="settings-data-btn import" id="import-data-btn"><i class="fas fa-upload"></i> ${t('import_data')}</button>
        <button class="settings-data-btn clear" id="reset-data-btn"><i class="fas fa-trash"></i> ${t('reset_data')}</button>
      </div>
      <input type="file" id="import-file-input" accept=".json" style="display:none">
    </div>

    <!-- Activity Log -->
    <div class="settings-group-enhanced">
      <div class="settings-group-header">
        <div class="settings-group-icon" style="background:#06b6d4"><i class="fas fa-list"></i></div>
        <span class="settings-group-title">Activity Log</span>
      </div>
      <div class="activity-log">
        ${activity.length ? activity.map(a => {
          const icons = { task_added: '✅', task_completed: '☑️', note_saved: '📝', braindump_saved: '💭', course_logged: '📚', nudge_completed: '💪', daily4_saved: '🎯', namaz_saved: '🕌' };
          return `<div class="activity-log-item">
            <span class="activity-icon">${icons[a.type] || '📌'}</span>
            <span class="activity-text">${a.text}</span>
            <span class="activity-time">${new Date(a.time).toLocaleTimeString()}</span>
          </div>`;
        }).join('') : '<p style="padding:16px;color:var(--text-muted);font-size:0.8rem">No activity yet</p>'}
      </div>
      ${activity.length ? `<div style="padding:12px 16px"><button id="clear-activity" style="width:100%;padding:8px;border-radius:8px;background:var(--surface2);font-size:0.8rem">Clear Activity Log</button></div>` : ''}
    </div>

    <!-- App Info -->
    <div class="settings-app-info">
      <h3>Zindagi_Pro</h3>
      <p>v2.0</p>
      <p>"Your Life. Organized. Unstoppable."</p>
      <p style="margin-top:8px;font-size:0.7rem">Built for Mateen Haider Minhas</p>
    </div>`;

  view.innerHTML = html;
  bindSettingsEvents();
}

function bindSettingsEvents() {
  // Toggle API key visibility
  document.getElementById('toggle-key-visibility')?.addEventListener('click', () => {
    const input = document.getElementById('settings-grok-key');
    const btn = document.getElementById('toggle-key-visibility');
    if (input.type === 'password') {
      input.type = 'text';
      btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
      input.type = 'password';
      btn.innerHTML = '<i class="fas fa-eye"></i>';
    }
  });

  // Save Grok Key
  document.getElementById('save-grok-key')?.addEventListener('click', () => {
    const input = document.getElementById('settings-grok-key');
    const key = input.value.trim();
    const statusEl = document.getElementById('grok-status');
    
    if (!key) { 
      showToast('Enter an API key'); 
      statusEl.textContent = 'Please enter a key';
      statusEl.className = 'grok-status error';
      return; 
    }
    
    // Validate key format (should start with gsk_)
    if (!key.startsWith('gsk_')) {
      showToast('Key should start with gsk_');
      statusEl.textContent = 'Invalid key format — get key from console.groq.com/keys';
      statusEl.className = 'grok-status error';
      return;
    }
    
    const p = getPrefs();
    p.grokApiKey = key;
    const saved = safeSet('zp_prefs', p);
    
    if (saved) {
      // Double-check it was saved
      const verify = getPrefs();
      if (verify.grokApiKey === key) {
        showToast('API key saved ✅');
        statusEl.textContent = '✅ Key saved successfully';
        statusEl.className = 'grok-status success';
        console.log('Grok API key saved, length:', key.length);
      } else {
        showToast('Failed to verify saved key');
        statusEl.textContent = 'Verification failed';
        statusEl.className = 'grok-status error';
      }
    } else {
      showToast('Failed to save key');
      statusEl.textContent = 'Storage error';
      statusEl.className = 'grok-status error';
    }
  });

  // Test Groq Key
  document.getElementById('test-grok-key')?.addEventListener('click', async () => {
    const statusEl = document.getElementById('grok-status');
    statusEl.innerHTML = '🔄 Testing connection to Groq...';
    statusEl.className = 'grok-status';
    
    const p = getPrefs();
    const apiKey = p.grokApiKey ? p.grokApiKey.trim() : '';
    
    if (!apiKey) { 
      statusEl.textContent = '❌ No API key set - save a key first'; 
      statusEl.className = 'grok-status error'; 
      return; 
    }

    const result = await callGroqAPI(apiKey, [{ role: 'user', content: 'Say hi in one word' }], 5);
    
    if (result.success) {
      statusEl.innerHTML = `✅ Connected! Using model: ${result.model}`;
      statusEl.className = 'grok-status success';
    } else {
      statusEl.innerHTML = `${result.error}`;
      statusEl.className = 'grok-status error';
    }
  });

  // Save namaz times
  document.getElementById('save-namaz-times')?.addEventListener('click', () => {
    const p = getPrefs();
    ['fajr','zuhr','asr','maghrib','isha'].forEach(pr => {
      const val = document.getElementById('namaz-time-' + pr)?.value;
      if (val) p.namazTimes[pr] = val;
    });
    safeSet('zp_prefs', p);
    showToast('Namaz times saved ✅');
  });

  // Auto theme toggle
  document.getElementById('setting-autotheme')?.addEventListener('change', (e) => {
    const p = getPrefs();
    p.autoTheme = e.target.checked;
    safeSet('zp_prefs', p);
    applyTimeTheme();
  });

  // Notifications toggle
  document.getElementById('setting-notifications')?.addEventListener('change', (e) => {
    const p = getPrefs();
    p.notifications = e.target.checked;
    safeSet('zp_prefs', p);
    if (p.notifications) requestNotifications();
  });

  // Reminder mins
  document.getElementById('setting-reminder-mins')?.addEventListener('change', (e) => {
    const p = getPrefs();
    p.taskReminderMins = parseInt(e.target.value) || 5;
    safeSet('zp_prefs', p);
  });

  // Export
  document.getElementById('export-data-btn')?.addEventListener('click', () => {
    const data = {};
    ['zp_tasks','zp_courses','zp_braindump','zp_notes','zp_reports','zp_streaks','zp_namaz_daily','zp_daily4','zp_savedvideos','zp_prefs','zp_nudge'].forEach(key => {
      data[key] = safeGet(key, null);
    });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zindagi_pro_backup_' + todayStr() + '.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data exported ✅');
  });

  // Import
  document.getElementById('import-data-btn')?.addEventListener('click', () => {
    document.getElementById('import-file-input')?.click();
  });

  document.getElementById('import-file-input')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        Object.keys(data).forEach(key => {
          if (data[key] !== null) safeSet(key, data[key]);
        });
        showToast('Data imported ✅');
        renderCurrentView();
      } catch {
        showToast('Invalid backup file');
      }
    };
    reader.readAsText(file);
  });

  // Reset
  document.getElementById('reset-data-btn')?.addEventListener('click', () => {
    const overlay = document.getElementById('modal-overlay');
    const box = document.getElementById('modal-box');
    box.innerHTML = `<div class="confirm-dialog">
      <h3>⚠️ Reset All Data</h3>
      <p>This will permanently delete ALL your data. Are you sure?</p>
      <div class="modal-actions">
        <button class="modal-cancel" id="reset-cancel">${t('cancel')}</button>
        <button class="modal-delete" id="reset-confirm">Reset Everything</button>
      </div>
    </div>`;
    overlay.classList.add('open');

    document.getElementById('reset-cancel').addEventListener('click', closeModal);
    document.getElementById('reset-confirm').addEventListener('click', () => {
      localStorage.clear();
      closeModal();
      showToast('All data reset');
      location.reload();
    });
  });
}

/* ========== VOICE SYSTEM ========== */
function startVoice(targetId) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast('Voice not supported in this browser');
    return;
  }

  const panel = document.getElementById('voice-panel');
  const transcript = document.getElementById('voice-transcript');
  const hint = document.getElementById('voice-hint');

  panel.classList.add('open');
  transcript.textContent = '';
  hint.textContent = targetId ? 'Speak your text...' : 'Say something...';

  // Create new instance every time
  const recognition = new SpeechRecognition();
  currentRecognition = recognition;

  const p = getPrefs();
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 3;
  recognition.lang = p.language === 'ur' ? 'ur-PK' : 'en-US';

  recognition.onresult = (event) => {
    let finalText = '';
    let interimText = '';
    for (let i = 0; i < event.results.length; i++) {
      if (event.results[i].isFinal) {
        finalText += event.results[i][0].transcript;
      } else {
        interimText += event.results[i][0].transcript;
      }
    }
    transcript.textContent = finalText || interimText;
  };

  recognition.onend = () => {
    const text = transcript.textContent.trim();
    panel.classList.remove('open');

    if (text && targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.value = (el.value ? el.value + ' ' : '') + text;
        el.dispatchEvent(new Event('input'));
      }
    } else if (text) {
      // Smart parsing for task
      const lower = text.toLowerCase();
      if (lower.startsWith('add ')) {
        const parts = lower.replace('add ', '');
        const grokInput = document.getElementById('grok-input');
        if (grokInput) grokInput.value = text;
      } else {
        // Fill focused element or grok
        const focused = document.activeElement;
        if (focused && (focused.tagName === 'INPUT' || focused.tagName === 'TEXTAREA')) {
          focused.value = (focused.value ? focused.value + ' ' : '') + text;
        } else {
          const grokInput = document.getElementById('grok-input');
          if (grokInput) grokInput.value = text;
        }
      }
    }
    currentRecognition = null;
  };

  recognition.onerror = (event) => {
    panel.classList.remove('open');
    currentRecognition = null;
    if (event.error === 'aborted') return;
    const errors = {
      'no-speech': 'No speech detected. Speak clearly and try again.',
      'not-allowed': 'Microphone blocked. Allow in browser settings.',
      'audio-capture': 'Microphone not found. Check your device.',
      'network': 'Voice needs internet on first use.'
    };
    showToast(errors[event.error] || 'Voice error: ' + event.error);
  };

  // Critical: 300ms delay for mobile Chrome
  setTimeout(() => {
    try { recognition.start(); } catch { panel.classList.remove('open'); }
  }, 300);

  // Stop button
  document.getElementById('voice-stop')?.addEventListener('click', () => {
    if (currentRecognition) {
      try { currentRecognition.stop(); } catch {}
    }
    panel.classList.remove('open');
  }, { once: true });
}

/* ========== MISSED TASK CHECKER ========== */
function checkMissedTasks() {
  // This runs every 5 minutes
  // The UI already handles missed state rendering per task card
}

/* ========== BIND ALL EVENTS ========== */
function bindAllEventListeners() {
  // Bottom nav
  document.querySelectorAll('.bottom-nav .nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      switchView(view);
    });
  });

  // More menu items
  document.querySelectorAll('.more-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      closeMoreMenu();
      switchView(view);
    });
  });

  // Language toggle
  document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);

  // Mic button
  document.getElementById('mic-btn')?.addEventListener('click', () => {
    // Context detection
    const focused = document.activeElement;
    if (focused && focused.id && (focused.tagName === 'INPUT' || focused.tagName === 'TEXTAREA')) {
      startVoice(focused.id);
    } else {
      startVoice(null);
    }
  });

  // Modal overlay click to close
  document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-overlay')) {
      closeModal();
    }
  });

  // More menu overlay close
  document.getElementById('more-menu')?.addEventListener('click', (e) => {
    if (e.target === document.getElementById('more-menu')) {
      closeMoreMenu();
    }
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMoreMenu();
      closeAllDropdowns();
      document.getElementById('voice-panel')?.classList.remove('open');
    }
  });

  // Close dropdowns on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.d4-dropdown') && !e.target.closest('.d4-menu-btn') &&
        !e.target.closest('.task-dropdown') && !e.target.closest('.task-menu-btn')) {
      closeAllDropdowns();
    }
  });
}

/* ========== INITIALIZATION ========== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Apply theme
  applyTimeTheme();

  // 2. Load prefs and language
  applyLanguage();

  // 3. Midnight reset check
  checkMidnightReset();

  // 4. Seed data if first load
  seedData();

  // 5. Register service worker
  registerServiceWorker();

  // 6. Render home (default)
  renderCurrentView();

  // 7. Bind events
  bindAllEventListeners();

  // 8. Request notifications
  requestNotifications();

  // 9. Start intervals
  // Theme check every 60 seconds
  setInterval(applyTimeTheme, 60000);

  // Namaz check every 60 seconds
  setInterval(checkNamazTimes, 60000);

  // Midnight reset check every 60 seconds
  setInterval(checkMidnightReset, 60000);

  // Notification scheduler every 60 seconds
  setInterval(checkScheduledNotifications, 60000);

  // Missed task checker every 5 minutes
  setInterval(checkMissedTasks, 300000);
});