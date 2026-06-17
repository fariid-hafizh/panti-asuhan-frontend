import glob, re, os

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
    '⬇️': '<i class="fa-solid fa-arrow-down"></i>',
    '⬆️': '<i class="fa-solid fa-arrow-up"></i>',
    '📋': '<i class="fa-solid fa-clipboard-list"></i>',
    '📄': '<i class="fa-solid fa-file-lines"></i>',
    '➕': '<i class="fa-solid fa-plus"></i>',
    '✏️': '<i class="fa-solid fa-pen"></i>',
    '❌': '<i class="fa-solid fa-xmark"></i>',
    '🔍': '<i class="fa-solid fa-magnifying-glass"></i>',
    '💾': '<i class="fa-solid fa-floppy-disk"></i>',
    '🖨️': '<i class="fa-solid fa-print"></i>',
    '📥': '<i class="fa-solid fa-inbox"></i>',
    '📤': '<i class="fa-solid fa-arrow-up-from-bracket"></i>',
    '⚙️': '<i class="fa-solid fa-gear"></i>',
    '👋': '<i class="fa-solid fa-hand-wave"></i>',
    '🚪': '<i class="fa-solid fa-right-from-bracket"></i>',
    '☀️': '<i class="fa-solid fa-sun"></i>',
    '🌙': '<i class="fa-solid fa-moon"></i>',
    '☰': '<i class="fa-solid fa-bars"></i>',
    '🧕': '<i class="fa-solid fa-user"></i>',
    '🏫': '<i class="fa-solid fa-building"></i>',
    '📁': '<i class="fa-solid fa-folder"></i>',
    '🔑': '<i class="fa-solid fa-key"></i>',
    '📧': '<i class="fa-solid fa-envelope"></i>',
    '🔒': '<i class="fa-solid fa-lock"></i>',
    '👤': '<i class="fa-solid fa-user"></i>',
    '🔙': '<i class="fa-solid fa-arrow-left"></i>',
    '🏠': '<i class="fa-solid fa-house"></i>'
}

files = glob.glob('d:/Sistem Pengadaan dan Pendataan Barang Panti Asuhan/panti-asuhan/pages/**/*.html', recursive=True)
count = 0
for filepath in files:
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if there are any emojis
    if re.search(r'[\U00010000-\U0010ffff]', content) or '🏠' in content or '⚙️' in content:
        for old, new in replacements.items():
            content = content.replace(old, new)
            
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        count += 1
        print(f"Updated {filepath}")
print(f"Done. Updated {count} files.")
