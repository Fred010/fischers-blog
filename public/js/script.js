function openDeleteModal(postId) {
  const modal = document.getElementById("deleteModal");
  const form = document.getElementById("deleteForm");
  form.action = `/delete/${postId}`;
  modal.classList.remove("hidden");
}

function closeDeleteModal() {
  document.getElementById("deleteModal").classList.add("hidden");
}
