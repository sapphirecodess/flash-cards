import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="card">Карточка 1</div>
`

const card = document.querySelector('.card')

card.addEventListener('click', () => {
  card.classList.toggle('card-check')
})