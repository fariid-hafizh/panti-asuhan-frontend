/* ===== UTILS MODULE ===== */
const utils = {
  formatRupiah: n => 'Rp ' + Number(n||0).toLocaleString('id-ID'),
  formatNum:    n => Number(n||0).toLocaleString('id-ID'),
  formatDate:   d => d ? new Date(d).toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'}) : '-',

  badge(val) {
    if (!val) return '<span class="badge badge-gray">-</span>';
    const map = {
      // status stok
      normal:'green', aman:'green', menipis:'orange', kritis:'red', kelebihan:'purple', kekurangan:'red',
      // transaksi
      approved:'green', rejected:'red', pending:'orange',
      // prioritas
      tinggi:'red', sedang:'orange', rendah:'green',
      // kadaluarsa
      expired:'red', hampir_expired:'orange',
      // jenis
      barang:'blue', uang:'green', pembelian:'blue', donasi:'purple', bantuan:'teal',
      operasional:'gray', lainnya:'gray',
      // roles
      admin:'admin', ketua:'ketua', sekretaris:'sekretaris', pengurus:'pengurus', member:'member',
    };
    const cls = map[val] ? `badge-${map[val]}` : 'badge-gray';
    return `<span class="badge ${cls}">${val.replace(/_/g,' ')}</span>`;
  },

  showSuccess(msg) {
    Swal.fire({ icon:'success', title:'Berhasil!', text:msg, timer:2200, showConfirmButton:false, toast:true, position:'top-end' });
  },
  showError(msg) {
    Swal.fire({ icon:'error', title:'Gagal!', text:msg });
  },
  showConfirm(msg, confirmText='Ya, Lanjutkan') {
    return Swal.fire({ icon:'warning', title:'Konfirmasi', text:msg, showCancelButton:true, confirmButtonColor:'#ef4444', confirmButtonText:confirmText, cancelButtonText:'Batal' });
  },

  loading(show=true) {
    const el = document.getElementById('g-load');
    if (el) el.style.display = show ? 'flex' : 'none';
  },

  emptyRow(cols=9, msg='Tidak ada data.') {
    return `<tr><td colspan="${cols}" class="text-center"><div class="empty-state"><div class="empty-icon">📭</div><p>${msg}</p></div></td></tr>`;
  },
};
