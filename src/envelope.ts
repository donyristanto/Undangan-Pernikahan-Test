import type { wedding } from './config'

export function setupEnvelope(account: typeof wedding.envelope) {
  const toggle = document.querySelector<HTMLButtonElement>('#envelope-toggle')!
  const label = document.querySelector('#envelope-label')!
  const details = document.querySelector<HTMLElement>('#envelope-details')!
  const status = document.querySelector('#envelope-status')!

  document.querySelector('#envelope-bank')!.textContent = account.bank
  document.querySelector('#envelope-recipient')!.textContent = account.recipient
  document.querySelector('#envelope-number')!.textContent = account.number

  toggle.addEventListener('click', () => {
    const open = details.hidden
    details.hidden = !open
    toggle.setAttribute('aria-expanded', String(open))
    label.textContent = open ? 'Tutup Amplop' : 'Buka Amplop'
    status.textContent = ''
  })

  document.querySelector('#envelope-copy')!.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(account.number)
      status.textContent = 'Nomor rekening disalin'
    } catch {
      status.textContent = 'Gagal menyalin. Pilih nomor rekening di atas, lalu salin secara manual.'
    }
  })

  document.querySelector<HTMLElement>('#amplop')!.hidden = false
}
