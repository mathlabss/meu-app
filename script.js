// script.js
const app = document.getElementById('app');
const p = document.createElement('p');
let contador = 0;
const btn = document.createElement('button');
btn.textContent = 'Clique em mim';
btn.addEventListener('click', () => {
contador++;
p.textContent = `Você clicou ${contador} vezes`;
});
app.appendChild(btn);
app.appendChild(p);