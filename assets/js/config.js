/* ===== GLOBAL CONFIG ===== */
const API_BASE = 'http://127.0.0.1:8000/api';

/*
 * MENU STRUCTURE — dropdown groups
 * roles: member < pengurus < sekretaris < ketua < admin
 * minRole: minimum role required to see the menu
 */
const ROLE_LEVELS = { member:1, pengurus:2, sekretaris:3, ketua:4, admin:5 };

function roleLevel(role) { return ROLE_LEVELS[role] || 0; }
function canSee(minRole, maxRole = null) {
  const u = auth?.getUser?.();
  if (!u) return false;
  const level = roleLevel(u.role);
  if (minRole && level < roleLevel(minRole)) return false;
  if (maxRole && level > roleLevel(maxRole)) return false;
  return true;
}

const MENU_CONFIG = [
  {
    section: 'DATA UTAMA',
    items: [
      { type: 'flat', label: 'Dashboard', icon: '<i class="fa-solid fa-house"></i>', href: '/pages/dashboard.html', minRole: 'member' },
      {
        type: 'group', label: 'Data Barang', icon: '<i class="fa-solid fa-box"></i>', minRole: 'member',
        children: [
          { label: 'Stok Barang',    href: '/pages/items/index.html' },
          { label: 'Kategori Barang',href: '/pages/categories/index.html', minRole: 'admin' },
          { label: 'Barang Masuk',   href: '/pages/inventory/in.html' },
          { label: 'Barang Keluar',  href: '/pages/inventory/out.html' },
          { label: 'Cek Kadaluarsa', href: '/pages/expiry/index.html' },
        ]
      },
      {
        type: 'group', label: 'Data Donasi', icon: '<i class="fa-solid fa-handshake"></i>', minRole: 'member',
        children: [
          { label: 'Daftar Donasi',  href: '/pages/donations/index.html' },
        ]
      },
      {
        type: 'group', label: 'Dana Panti', icon: '<i class="fa-solid fa-money-bill-wave"></i>', minRole: 'member',
        children: [
          { label: 'Pemasukan Dana', href: '/pages/incomes/index.html' },
          { label: 'Pengeluaran Dana', href: '/pages/expenses/index.html' },
        ]
      },
      {
        type: 'group', label: 'Data Kebutuhan', icon: '<i class="fa-solid fa-clipboard-list"></i>', minRole: 'member',
        children: [
          { label: 'Prediksi Kebutuhan', href: '/pages/predictions/index.html' },
          { label: 'Request Kebutuhan',  href: '/pages/requests/index.html', minRole: 'pengurus', maxRole: 'sekretaris' },
        ]
      },
      { type: 'flat', label: 'Approval', icon: '<i class="fa-solid fa-circle-check"></i>', href: '/pages/approvals/index.html', minRole: 'ketua' },
    ]
  },
  {
    section: 'LAPORAN',
    minRole: 'ketua',
    items: [
      { type: 'flat', label: 'Buat Laporan',   icon: '<i class="fa-solid fa-file-lines"></i>', href: '/pages/reports/index.html', minRole: 'ketua' },
    ]
  },
  {
    section: 'PENGATURAN',
    minRole: 'sekretaris',
    items: [
      { type: 'flat', label: 'Settings', icon: '<i class="fa-solid fa-gear"></i>', href: '/pages/settings/index.html', minRole: 'sekretaris' },
    ]
  },
];
