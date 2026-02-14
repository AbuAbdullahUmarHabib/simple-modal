const openModalBtn = document.querySelector(".open-modal-btn");
const openBtn = document.querySelector(".btn-open");
const closeModal = document.querySelector(".close-modal");

openBtn.addEventListener("click", function () {
  openModalBtn.classList.remove("hidden");
});
closeModal.addEventListener("click", function () {
  openModalBtn.classList.add("hidden");
});
