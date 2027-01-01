/* ═══════════════════════════════════════════════════════════
   i18n.js — Bilingual ES / EN localization for Astro_Chess
   ═══════════════════════════════════════════════════════════ */
const I18n = (() => {
    const STORAGE_KEY = 'astro_chess_lang';

    const DICT = {
        es: {
            // Lobby & Navigation
            'nav.vs_cpu':        'vs. CPU',
            'nav.local_match':   'Partida Local',
            'nav.online':        'En Línea',
            'nav.history':       'Historial',
            'nav.achievements':  'Logros',
            'nav.back':          'Volver',
            'nav.close':         'Cerrar',
            // Controls
            'ctrl.time':         'Tiempo',
            'ctrl.skin':         'Piezas',
            'ctrl.board':        'Tablero',
            // Game
            'game.white_turn':   'Turno de Blancas',
            'game.black_turn':   'Turno de Negras',
            'game.menu':         'Menú',
            'game.flip':         'Voltear',
            'game.pause':        'Pausa',
            'game.skin':         'Piezas',
            'game.board':        'Tablero',
            'game.resign':       'Rendirse',
            'game.reset':        'Reiniciar',
            'game.paused':       'Partida en Pausa',
            'game.resume':       'Reanudar',
            // Game Over
            'over.play_again':   'Jugar de Nuevo',
            'over.view_history': 'Ver Historial',
            'over.main_menu':    'Menú Principal',
            // Settings
            'set.language':      'Idioma',
        },
        en: {
            // Lobby & Navigation
            'nav.vs_cpu':        'vs. CPU',
            'nav.local_match':   'Local Match',
            'nav.online':        'Online',
            'nav.history':       'History',
            'nav.achievements':  'Achievements',
            'nav.back':          'Back',
            'nav.close':         'Close',
            // Controls
            'ctrl.time':         'Time',
            'ctrl.skin':         'Skin',
            'ctrl.board':        'Board',
            // Game
            'game.white_turn':   "White's Turn",
            'game.black_turn':   "Black's Turn",
            'game.menu':         'Menu',
            'game.flip':         'Flip',
            'game.pause':        'Pause',
            'game.skin':         'Skin',
            'game.board':        'Board',
            'game.resign':       'Resign',
            'game.reset':        'Reset',
            'game.paused':       'Game Paused',
            'game.resume':       'Resume',
            // Game Over
            'over.play_again':   'Play Again',
            'over.view_history': 'View History',
            'over.main_menu':    'Main Menu',
            // Settings
            'set.language':      'Language',
        }
    };

    let _lang = 'es';
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'en' || saved === 'es') _lang = saved;
    } catch { /* ignore */ }

    function t(key) {
        return (DICT[_lang] && DICT[_lang][key]) || DICT.en[key] || key;
    }

    function getLang() { return _lang; }

    function applyTranslations() {
        document.documentElement.lang = _lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });
        document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
            const active = btn.dataset.lang === _lang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
    }

    function setLang(lang) {
        if (lang !== 'es' && lang !== 'en') return;
        _lang = lang;
        try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* ignore */ }
        applyTranslations();
    }

    function init() {
        applyTranslations();
        document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => setLang(btn.dataset.lang));
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    return { t, getLang, setLang, applyTranslations };
})();
