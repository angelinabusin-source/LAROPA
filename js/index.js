function toggleMenu() {
let  menu = document.getElementById('menu');
let  fondo = document.getElementById('fondo');

if (menu.classList.contains('open')) {
     menu.classList.remove('open');
    fondo.style.display = 'none';
} else {
      menu.classList.add('open');
      fondo.style.display = 'block';
    }
  }