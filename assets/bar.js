(function () {
    var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    var curPage = (location.pathname.split('/').pop() || '').toLowerCase();
    var skipPages = ['', 'id.html', 'id', 'login.html', 'login', 'index.html', 'index'];
    if (isStandalone && skipPages.indexOf(curPage) === -1) {
        if (!sessionStorage.getItem('mobywatel_logged_in')) {
            location.replace('id.html' + window.location.search);
        }
    }
})();

var params = new URLSearchParams(window.location.search);
var ROUTES = {
    home: 'home.html',
    services: 'services.html',
    search: 'search.html',
    qr: 'qr.html',
    more: 'more.html',
    moreid: 'moreid.html',
    id: 'id.html',
    shortcuts: 'shortcuts.html',
    pesel: 'pesel.html',
    scanqr: 'scanqr.html',
    showqr: 'showqr.html',
    gen: 'gen.html',
    card: 'card.html',
    selectdocs: 'selectdocs.html',
    lockdoc: 'lockdoc.html',
    safenet: 'safenet.html',
    checkid: 'checkid.html',
    checkpesel: 'checkpesel.html',
    defensetraining: 'defensetraining.html',
    safetyguide: 'safetyguide.html',
    prescriptions: 'prescriptions.html',
    regdata: 'regdata.html',
    passportdata: 'passportdata.html',
    biometrics: 'biometrics.html',
    appearance: 'appearance.html',
    notifications: 'notifications.html',
    language: 'language.html',
    certificates: 'certificates.html',
    history: 'history.html',
    about: 'about.html',
    support: 'support.html',
    rateapp: 'rateapp.html',
    assistant: 'assistant.html',
    voteidea: 'voteidea.html'
};

function applyTheme() {
    var saved = localStorage.getItem('mobywatel_theme') || 'system';
    var isDark = true;
    if (saved === 'light') {
        isDark = false;
    } else if (saved === 'dark') {
        isDark = true;
    } else {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
            isDark = false;
        } else {
            isDark = true;
        }
    }

    if (isDark) {
        document.documentElement.classList.remove('theme-light');
        document.documentElement.classList.add('theme-dark');
        document.documentElement.setAttribute('data-theme', 'dark');
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', '#101419');
    } else {
        document.documentElement.classList.remove('theme-dark');
        document.documentElement.classList.add('theme-light');
        document.documentElement.setAttribute('data-theme', 'light');
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', '#f3f4f6');
    }
}
applyTheme();

if (window.matchMedia) {
    try {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
            if ((localStorage.getItem('mobywatel_theme') || 'system') === 'system') {
                applyTheme();
            }
        });
    } catch(e) {}
}

function sendTo(key) {
    if (!key || key === 'null' || key === 'undefined') return;
    var qs = params.toString();
    var file = ROUTES[String(key)] || (String(key).endsWith('.html') ? String(key) : String(key) + '.html');
    var href = file + (qs ? `?${qs}` : '');
    location.href = href;
}

function renderStandardBottomBar() {
    var nav = document.querySelector('nav.bottom_bar');
    if (!nav) return;

    var cur = location.pathname.split('/').pop() || 'home.html';
    var mapping = {
        'home.html': 'home',
        'card.html': 'home',
        'selectdocs.html': 'home',
        'moreid.html': 'home',
        'shortcuts.html': 'home',
        'services.html': 'services',
        'lockdoc.html': 'services',
        'safenet.html': 'services',
        'checkid.html': 'services',
        'pesel.html': 'services',
        'checkpesel.html': 'services',
        'defensetraining.html': 'services',
        'safetyguide.html': 'services',
        'prescriptions.html': 'services',
        'qr.html': 'qr',
        'showqr.html': 'qr',
        'scanqr.html': 'qr',
        'search.html': 'search',
        'more.html': 'more',
        'regdata.html': 'more',
        'passportdata.html': 'more',
        'biometrics.html': 'more',
        'appearance.html': 'more',
        'notifications.html': 'more',
        'language.html': 'more',
        'certificates.html': 'more',
        'history.html': 'more',
        'about.html': 'more',
        'support.html': 'more',
        'rateapp.html': 'more',
        'assistant.html': 'more',
        'voteidea.html': 'more'
    };
    var activeKey = mapping[cur] || 'home';

    var tabs = [
        {
            key: 'home',
            label: 'Dokumenty',
            activeSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M6.5 4h11A1.5 1.5 0 0 1 19 5.5V6H5v-.5A1.5 1.5 0 0 1 6.5 4z" opacity="0.72"/><rect x="2.5" y="7" width="19" height="12.5" rx="2.6"/></svg>',
            inactiveSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 7V5.5A1.5 1.5 0 0 1 7 4h10a1.5 1.5 0 0 1 1.5 1.5V7"/><rect x="2.5" y="7" width="19" height="12.5" rx="2.6"/></svg>'
        },
        {
            key: 'services',
            label: 'Usługi',
            activeSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M3 7a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.5.7L12 7h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>',
            inactiveSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.5.7L12 7h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>'
        },
        {
            key: 'qr',
            label: 'Kod QR',
            activeSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5V6a2 2 0 0 1 2-2h2.5"/><path d="M15.5 4H18a2 2 0 0 1 2 2v2.5"/><path d="M4 15.5V18a2 2 0 0 0 2 2h2.5"/><path d="M15.5 20H18a2 2 0 0 0 2-2v-2.5"/><rect x="9" y="9" width="6" height="6" rx="1.1" transform="rotate(45 12 12)" fill="currentColor"/></svg>',
            inactiveSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5V6a2 2 0 0 1 2-2h2.5"/><path d="M15.5 4H18a2 2 0 0 1 2 2v2.5"/><path d="M4 15.5V18a2 2 0 0 0 2 2h2.5"/><path d="M15.5 20H18a2 2 0 0 0 2-2v-2.5"/><rect x="9" y="9" width="6" height="6" rx="1.1" transform="rotate(45 12 12)"/></svg>'
        },
        {
            key: 'more',
            label: 'Więcej',
            activeSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="4" y="4" width="6.5" height="6.5" rx="2.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2.4"/></svg>',
            inactiveSvg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="6.5" height="6.5" rx="2.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2.4"/></svg>'
        }
    ];

    var html = '<div class="bottom_bar_grid">';
    tabs.forEach(function(tab) {
        var isActive = (tab.key === activeKey);
        var svgIcon = isActive ? (tab.activeSvg || tab.inactiveSvg) : tab.inactiveSvg;
        html += '<div class="bottom_element_grid' + (isActive ? ' active' : '') + '" onclick="sendTo(\'' + tab.key + '\')">' +
            '<div class="bottom_icon_pill">' + svgIcon + '</div>' +
            '<p class="bottom_element_text' + (isActive ? ' open' : '') + '">' + tab.label + '</p>' +
        '</div>';
    });
    html += '</div>';

    nav.innerHTML = html;
}

window.addEventListener('DOMContentLoaded', function() {
    applyTheme();
    renderStandardBottomBar();
});

