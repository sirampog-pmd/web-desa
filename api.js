// api.js
const API_URL = 'https://script.google.com/macros/s/AKfycbx4Gb0UnQui2wL7E2Iy87CX6p3zsyU_IxiZpzeLV9gAfIPPtTqEy1fFZy7FHZTH8zTUtA/exec'; // Ganti!

async function apiGet(params = {}) {
  const url = new URL(API_URL);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), { method: 'GET', redirect: 'follow' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

async function apiPost(payload) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow'
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

// Konversi camelCase (dari getReports) → PascalCase (untuk admin.html)
function toPascalReport(r) {
  return {
    ID: r.id,
    Title: r.title,
    Category: r.category,
    Location: r.location,
    Lat: r.coords?.lat ?? 0,
    Lng: r.coords?.lng ?? 0,
    Reporter: r.reporter,
    Status: r.status,
    CreatedAt: r.createdAt,
    Description: r.description,
    Photo: r.photo,
    Timeline: Array.isArray(r.timeline) ? r.timeline : []
  };
}
