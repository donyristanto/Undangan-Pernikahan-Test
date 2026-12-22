import { wedding } from './config'

const cover = document.querySelector<HTMLElement>('#cover')
const openButton = document.querySelector<HTMLButtonElement>('#open-invitation')
const content = document.querySelector<HTMLElement>('#invitation-content')
const scene = document.querySelector<HTMLElement>('.scene')
const placeholderNames = document.querySelector<HTMLElement>('.placeholder__names')
const groom = document.querySelector<HTMLElement>('#groom')
const bride = document.querySelector<HTMLElement>('#bride')

if (!cover || !openButton || !content || !scene || !placeholderNames || !groom || !bride) {
  throw new Error('Elemen sampul undangan tidak ditemukan.')
}

const couple = `${wedding.groom} & ${wedding.bride}`
document.title = `Undangan Pernikahan ${couple}`
placeholderNames.textContent = couple
groom.textContent = wedding.groom
bride.textContent = wedding.bride

openButton.addEventListener('click', async () => {
  openButton.disabled = true
  cover.classList.add('is-opening')

  // Gerakan joglo berakhir paling akhir. CSS meniadakannya saat gerakan dikurangi.
  // Tetap buka undangan jika animasi dibatalkan di tengah jalan.
  await Promise.allSettled(scene.getAnimations().map(animation => animation.finished))
  cover.hidden = true
  content.inert = false
  content.focus({ preventScroll: true })
}, { once: true })
