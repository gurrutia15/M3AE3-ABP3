document.getElementById("opciones").addEventListener("change", function () {
  const categoriaSeleccionada = this.value;
  const cards = document.querySelectorAll(".catalogo__card");

  cards.forEach(card => {
    if (categoriaSeleccionada === "todos") {
      card.classList.remove("hidden");
    } else if (card.classList.contains(categoriaSeleccionada)) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
});