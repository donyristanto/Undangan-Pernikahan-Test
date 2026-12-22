import type { wedding } from './config'

type Wish = { name: string, message: string }

// Hanya memperbarui tampilan di tab ini. Tidak ada penyimpanan atau permintaan jaringan.
function displayWish({ name, message }: Wish) {
  const entry = document.createElement('li')
  const author = document.createElement('h3')
  const text = document.createElement('p')
  author.textContent = name
  text.textContent = message
  entry.append(author, text)
  document.querySelector('.wishes')!.prepend(entry)
}

function simulateForm(form: HTMLFormElement, onValid: () => string) {
  const result = form.querySelector<HTMLElement>('[role="status"]')!
  const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select')
  form.noValidate = true

  form.addEventListener('input', event => {
    result.textContent = ''
    if (event.target instanceof HTMLElement) event.target.removeAttribute('aria-invalid')
  })

  form.addEventListener('submit', event => {
    event.preventDefault()
    for (const field of fields) {
      if (!field.required || field.value.trim()) continue
      field.setAttribute('aria-invalid', 'true')
      result.textContent = field instanceof HTMLSelectElement
        ? 'Pilih salah satu jawaban kehadiran.'
        : field instanceof HTMLTextAreaElement ? 'Tulis ucapan Anda terlebih dahulu.' : 'Isi nama Anda terlebih dahulu.'
      field.focus()
      return
    }

    result.textContent = onValid()
    form.reset()
  })
}

export function setupGuestForms({ name, attendance }: typeof wedding.rsvp) {
  const rsvp = document.querySelector<HTMLFormElement>('#rsvp-form')!
  const wishes = document.querySelector<HTMLFormElement>('#wish-form')!
  const select = rsvp.querySelector('select')!
  rsvp.querySelector('#rsvp-name-label')!.textContent = name.label
  rsvp.querySelector('input')!.placeholder = name.placeholder
  rsvp.querySelector('#attendance-label')!.textContent = attendance.label
  select.add(new Option(attendance.placeholder, ''))
  for (const option of attendance.options) select.add(new Option(option, option))

  simulateForm(rsvp, () =>
    `Simulasi selesai. Pilihan “${select.value}” tidak dikirim atau disimpan.`
  )

  simulateForm(wishes, () => {
    displayWish({
      name: wishes.querySelector('input')!.value.trim(),
      message: wishes.querySelector('textarea')!.value.trim(),
    })
    return 'Ucapan tampil sementara di halaman Anda. Ucapan tidak disimpan online.'
  })

  document.querySelector<HTMLElement>('#rsvp')!.hidden = false
  document.querySelector<HTMLElement>('#ucapan')!.hidden = false
}
