import type { wedding } from './config'

const clockTime = /^([01]\d|2[0-3]):[0-5]\d$/

function formatDate(timestamp: number, dateStyle: 'full' | 'long') {
  return new Intl.DateTimeFormat('id-ID', { dateStyle, timeZone: 'Asia/Jakarta' }).format(timestamp)
}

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

function formatTime(time: string) {
  return `${time.replace(':', '.')} WIB`
}

export function renderEvent({ date, startTime, akad, reception, venue, address }: typeof wedding.event) {
  const section = document.querySelector<HTMLElement>('#acara')!
  section.querySelector('.venue h3')!.textContent = venue
  section.querySelector('.venue p')!.textContent = address
  const map = section.querySelector<HTMLAnchorElement>('.venue__link')!
  const destination = `${venue.replace(/\s+/g, ' ')}, ${address.replace(/\.$/, '')}`
  map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(destination)

  const hasDate = validDate(date)
  const hasTime = clockTime.test(startTime)
  const hasSchedule = clockTime.test(akad) || clockTime.test(reception)
  if (hasDate || hasTime || hasSchedule) {
    section.querySelector('#event-title')!.textContent = 'Jadwal Acara'
  }
  if (hasTime) {
    const time = section.querySelector<HTMLTimeElement>('#event-time')!
    time.dateTime = startTime
    time.textContent = `Pukul ${formatTime(startTime)}`
    time.hidden = false
  }
  if (hasSchedule) {
    section.querySelector<HTMLElement>('.event__times')!.hidden = false
    if (clockTime.test(akad)) section.querySelector('#akad-time')!.textContent = formatTime(akad)
    if (clockTime.test(reception)) section.querySelector('#reception-time')!.textContent = formatTime(reception)
  }
  const dateLine = section.querySelector('.event__date')!
  if (!hasDate) {
    if (hasTime || hasSchedule) dateLine.textContent = 'Tanggal menyusul.'
    return
  }

  dateLine.textContent = formatDate(Date.parse(date), 'full')
  if (!hasTime) return

  // WIB selalu UTC+7, terlepas dari zona waktu perangkat tamu.
  const start = `${date}T${startTime}:00+07:00`
  const target = Date.parse(start)
  const summary = document.querySelector<HTMLTimeElement>('.opening__summary')!
  summary.dateTime = start
  summary.textContent = `${formatDate(target, 'long')} · ${formatTime(startTime)}`
  summary.hidden = false
  startCountdown(target, section.querySelector<HTMLElement>('[role="status"]')!)
}
