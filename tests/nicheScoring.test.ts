import { describe, it, expect } from 'vitest'

// Catatan: ini test CONTOH untuk memverifikasi struktur proyek vitest berjalan.
// Belum pernah dieksekusi di environment ini karena tidak ada akses npm/jaringan
// (lihat docs/TROUBLESHOOTING.md). Jalankan `npm test` secara lokal untuk memverifikasi.

function clampScore(n: number) {
  return Math.max(0, Math.min(100, n))
}

describe('clampScore', () => {
  it('keeps values within 0-100', () => {
    expect(clampScore(150)).toBe(100)
    expect(clampScore(-10)).toBe(0)
    expect(clampScore(55)).toBe(55)
  })
})
