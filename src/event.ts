import type { wedding } from './config'

const clockTime = /^([01]\d|2[0-3]):[0-5]\d$/
const jakartaDate = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'full',
  timeZone: 'Asia/Jakarta',
})

function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  // Tolak tanggal yang dinormalisasi JavaScript ke bulan berikutnya.
  const day = new Date(date)
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === date
}

function startCountdown(target: number, status: HTMLElement) {
  const timer = document.querySelector<HTMLElement>('.countdown__clock')!
  const digits = timer.querySelectorAll('b')

  function tick() {
    const remaining = target - Date.now()
    if (remaining <= 0) {
      timer.hidden = true
      status.textContent = 'Hari pernikahan telah tiba.'
      status.hidden = false
      return
    }

    const seconds = Math.ceil(remaining / 1000)
    const values = [
      Math.floor(seconds / 86400),
      Math.floor(seconds / 3600) % 24,
      Math.floor(seconds / 60) % 60,
      seconds % 60,
    ]
    digits.forEach((digit, index) => {
      digit.textContent = String(values[index]).padStart(2, '0')
    })
    status.hidden = true
    timer.hidden = false
    window.setTimeout(tick, remaining % 1000 || 1000)
  }

  tick()
}

export function showEvent({ date, akad, reception, venue, address }: typeof wedding.event) {
  const section = document.querySelector<HTMLElement>('#acara')!
  section.querySelector('.venue h3')!.textContent = venue
  section.querySelector('.venue p')!.textContent = address
  const map = section.querySelector<HTMLAnchorElement>('.venue__link')!
  const destination = `${venue.replace(/\s+/g, ' ')}, ${address}`
  map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(destination)

  const hasDate = validDate(date)
  const hasTime = clockTime.test(akad) || clockTime.test(reception)
  if (hasDate || hasTime) {
    section.querySelector('#event-title')!.textContent = 'Jadwal Acara'
    section.querySelector<HTMLElement>('.event__times')!.hidden = false
  }
  if (clockTime.test(akad)) section.querySelector('#akad-time')!.textContent = `${akad} WIB`
  if (clockTime.test(reception)) section.querySelector('#reception-time')!.textContent = `${reception} WIB`
  section.hidden = false
  const dateLine = section.querySelector('.event__date')!
  if (!hasDate) {
    if (hasTime) dateLine.textContent = 'Tanggal menyusul.'
    return
  }

  // Tanpa jam akad, hitung hingga pergantian hari di Wlingi (WIB).
  const midnight = Date.parse(`${date}T00:00:00+07:00`)
  dateLine.textContent = jakartaDate.format(midnight)
  const status = section.querySelector<HTMLElement>('[role="status"]')!
  if (akad && !clockTime.test(akad)) {
    status.textContent = 'Hitung mundur akan dimulai setelah jam akad dikonfirmasi.'
    return
  }
  startCountdown(akad ? Date.parse(`${date}T${akad}:00+07:00`) : midnight, status)
}
