import { wedding } from './config'

const { groom, bride, akad } = wedding

document.title = `Undangan Pernikahan ${groom} & ${bride}`
document.querySelector('#groom')!.textContent = groom
document.querySelector('#bride')!.textContent = bride

const date = document.querySelector('time')!
date.dateTime = akad
date.textContent = new Intl.DateTimeFormat('id-ID', {
  dateStyle: 'full',
  timeZone: 'Asia/Jakarta',
}).format(new Date(akad))
