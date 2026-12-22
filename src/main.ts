import { wedding } from './config'

const cover = document.querySelector<HTMLElement>('#cover')
const openButton = document.querySelector<HTMLButtonElement>('#open-invitation')
const content = document.querySelector<HTMLElement>('#invitation-content')
const groom = document.querySelector<HTMLElement>('#groom')
const bride = document.querySelector<HTMLElement>('#bride')

if (!cover || !openButton || !content || !groom || !bride) {
  throw new Error('Elemen sampul undangan tidak ditemukan.')
}

document.title = `Undangan Pernikahan ${wedding.groom} & ${wedding.bride}`
groom.textContent = wedding.groom
bride.textContent = wedding.bride

openButton.addEventListener('click', () => {
  if (cover.classList.contains('is-opening')) return

  cover.classList.add('is-opening')
  openButton.disabled = true
  content.setAttribute('aria-hidden', 'false')

  const finishOpening = () => {
    cover.hidden = true
    content.focus({ preventScroll: true })
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finishOpening()
  } else {
    cover.addEventListener('animationend', finishOpening, { once: true })
  }
})
