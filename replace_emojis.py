import re

html_path = 'd:/Sistem Pengadaan dan Pendataan Barang Panti Asuhan/panti-asuhan/pages/dashboard.html'
with open(html_path, 'r', encoding='utf-8') as f:
    content = f.read()

replacements = {
    '📦': '<i class="fa-solid fa-box"></i>',
    '📊': '<i class="fa-solid fa-chart-column"></i>',
    '⚠️': '<i class="fa-solid fa-triangle-exclamation"></i>',
    '⏰': '<i class="fa-solid fa-clock"></i>',
    '🤝': '<i class="fa-solid fa-handshake"></i>',
    '💸': '<i class="fa-solid fa-money-bill-wave"></i>',
    '💰': '<i class="fa-solid fa-sack-dollar"></i>',
    '🔔': '<i class="fa-solid fa-bell"></i>',
    '⚡': '<i class="fa-solid fa-bolt"></i>',
    '📈': '<i class="fa-solid fa-chart-line"></i>',
    '🔮': '<i class="fa-solid fa-wand-magic-sparkles"></i>',
    'ℹ️': '<i class="fa-solid fa-circle-info"></i>',
    '👥': '<i class="fa-solid fa-users"></i>',
    '🛡️': '<i class="fa-solid fa-shield-halved"></i>',
    '🗄️': '<i class="fa-solid fa-server"></i>',
    '🗑️': '<i class="fa-solid fa-trash"></i>',
    '✅': '<i class="fa-solid fa-check"></i>',
    "icon:'⬇️'": "icon:'<i class=\"fa-solid fa-arrow-down\"></i>'",
    "icon:'⬆️'": "icon:'<i class=\"fa-solid fa-arrow-up\"></i>'",
    "icon:'📋'": "icon:'<i class=\"fa-solid fa-clipboard-list\"></i>'",
    "icon:'🤝'": "icon:'<i class=\"fa-solid fa-handshake\"></i>'",
    "icon:'💰'": "icon:'<i class=\"fa-solid fa-sack-dollar\"></i>'",
    "icon:'📄'": "icon:'<i class=\"fa-solid fa-file-lines\"></i>'",
    "icon:'✅'": "icon:'<i class=\"fa-solid fa-circle-check\"></i>'"
}

for old, new in replacements.items():
    content = content.replace(old, new)

with open(html_path, 'w', encoding='utf-8') as f:
    f.write(content)

css_path = 'd:/Sistem Pengadaan dan Pendataan Barang Panti Asuhan/panti-asuhan/assets/css/style.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

css = css.replace("content: '🔍'", "content: '\\f002'").replace(".search-input::before {", ".search-input::before { font-family: 'Font Awesome 6 Free'; font-weight: 900;")

with open(css_path, 'w', encoding='utf-8') as f:
    f.write(css)

print('Replaced emojis in dashboard.html and style.css')
