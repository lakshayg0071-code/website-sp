function likePost(button) {
  let count = button.nextElementSibling;
  count.innerText = parseInt(count.innerText) + 1;
}

function submitForm() {
  alert("Message sent successfully!");
}