/* ===== API WRAPPER ===== */
const api = {
  _getHeaders(extra = {}) {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...extra,
    };
  },

  async request(method, path, body = null) {
    const opts = { method, headers: this._getHeaders() };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(API_BASE + path, opts);
    if (res.status === 401 && !path.includes('/auth/login')) { auth.logout(); return; }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw { status: res.status, message: json.message || 'Terjadi kesalahan.', errors: json.errors };
    return json;
  },

  get:    (path)        => api.request('GET',    path),
  post:   (path, body)  => api.request('POST',   path, body),
  put:    (path, body)  => api.request('PUT',    path, body),
  patch:  (path, body)  => api.request('PATCH',  path, body),
  delete: (path)        => api.request('DELETE', path),

  async download(path, body, filename) {
    const token = localStorage.getItem('token');
    const res = await fetch(API_BASE + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': '*/*', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify(body),
    });
    if (!res.ok) { const j = await res.json(); throw { message: j.message }; }
    const blob = await res.blob();
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 150);
  },
};
