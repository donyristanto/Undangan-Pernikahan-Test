import type { wedding } from './config'

export function startMusic({ title, artist, src }: typeof wedding.music) {
  const player = document.querySelector<HTMLElement>('.music')!
  const audio = player.querySelector('audio')!
  const button = player.querySelector('button')!
  const message = player.querySelector('span')!
  player.querySelector('strong')!.textContent = `${title} — ${artist}`
  player.hidden = false

  let hideInfo: number | undefined
  function showInfo() {
    window.clearTimeout(hideInfo)
    player.classList.add('show-info')
    hideInfo = window.setTimeout(() => player.classList.remove('show-info'), 4000)
  }

  function update(state: 'missing' | 'paused' | 'playing' | 'error', status: string) {
    player.dataset.state = state
    const labels = {
      missing: 'Informasi musik',
      paused: 'Putar',
      playing: 'Jeda',
      error: 'Coba putar kembali',
    }
    button.setAttribute('aria-label', `${labels[state]} ${title}`)
    message.textContent = status
  }

  button.addEventListener('keydown', event => {
    if (event.key === 'Escape') player.classList.remove('show-info')
  })
  button.addEventListener('blur', () => player.classList.remove('show-info'))

  if (!src.trim()) {
    update('missing', 'Musik belum tersedia.')
    button.addEventListener('click', showInfo)
    showInfo()
    return
  }

  function failed() {
    update('error', 'Musik gagal diputar. Tekan untuk mencoba lagi.')
    showInfo()
  }

  audio.addEventListener('error', failed)
  audio.addEventListener('playing', () => update('playing', 'Sedang diputar'))
  audio.addEventListener('pause', () => {
    if (!audio.error) update('paused', 'Musik dijeda.')
  })
  async function play() {
    if (!audio.src || audio.error) audio.src = src.trim()
    update('playing', 'Memuat musik…')
    try {
      await audio.play()
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      failed()
    }
  }

  button.addEventListener('click', () => {
    showInfo()
    if (audio.paused) void play()
    else audio.pause()
  })
  void play()
}
