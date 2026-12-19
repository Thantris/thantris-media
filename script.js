const modal = document.querySelector("#video-modal");
const modalTitle = document.querySelector("#modal-title");
const closeButton = document.querySelector(".modal-close");

document.querySelectorAll(".video-thumb").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modal.showModal();
  });
});

closeButton.addEventListener("click", () => modal.close());

modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});
