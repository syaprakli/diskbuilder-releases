// DiskBuilder site: language switch, latest download link, buy button.

// ── The one place to change when the payment page exists ─────────────────────
// Paste the sales contact link here, e.g. https://wa.me/90XXXXXXXXXX?text=DiskBuilder%20Pro
// (the app's own "Buy Pro" button uses the link set in the license panel).
// While empty, "Buy" buttons show "coming soon" and stay disabled.
const BUY_URL = 'https://wa.me/905550389399?text=' + encodeURIComponent('Merhaba, DiskBuilder Pro satın almak istiyorum.')
// ─────────────────────────────────────────────────────────────────────────────

const RELEASES = 'https://github.com/syaprakli/diskbuilder-releases/releases/latest'

// Language: saved choice, else browser language (Turkish → tr, otherwise en).
const saved = localStorage.getItem('lang')
const lang = saved || ((navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en')
document.documentElement.dataset.lang = lang
document.documentElement.lang = lang

document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
        const next = document.documentElement.dataset.lang === 'tr' ? 'en' : 'tr'
        document.documentElement.dataset.lang = next
        document.documentElement.lang = next
        localStorage.setItem('lang', next)
    })
})

// Download: point straight at the newest installer; fall back to the
// releases page if the GitHub API is unreachable or rate-limited.
const downloadLinks = document.querySelectorAll('[data-download]')
downloadLinks.forEach((a) => (a.href = RELEASES))
fetch('https://api.github.com/repos/syaprakli/diskbuilder-releases/releases/latest')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((release) => {
        const exe = (release.assets || []).find((a) => /\.exe$/i.test(a.name))
        if (!exe) return
        downloadLinks.forEach((a) => (a.href = exe.browser_download_url))
        document.querySelectorAll('[data-version]').forEach((el) => (el.textContent = release.tag_name))
    })
    .catch(() => {})

// Buy
document.querySelectorAll('[data-buy]').forEach((a) => {
    if (BUY_URL) {
        a.href = BUY_URL
        a.target = '_blank'
        a.rel = 'noopener'
    } else {
        a.removeAttribute('href')
        a.setAttribute('aria-disabled', 'true')
        a.querySelectorAll('[data-buy-label]').forEach((el) => (el.hidden = true))
        a.querySelectorAll('[data-soon-label]').forEach((el) => (el.hidden = false))
    }
})

document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()))
