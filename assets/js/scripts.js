document.querySelector('.menu-icon').addEventListener('click', function () {
    const menu = document.querySelector('.navigator__menu');
    menu.classList.toggle('activo');
});

document.querySelectorAll('.menu__enlace').forEach(link => {
    link.addEventListener('click', () => {
        const menu = document.querySelector('.navigator__menu');
        menu.classList.remove('activo');
    });
});

document.getElementById("opciones").addEventListener("change", function () {
    const categoriaSeleccionada = this.value;
    const cards = document.querySelectorAll(".catalogo__card");

    cards.forEach(card => {
      if (categoriaSeleccionada === "todos") {
        card.style.display = "block";
      } else 
        
        if (card.classList.contains(categoriaSeleccionada)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      
    });
  });