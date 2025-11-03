let quantity = 1;
function decreaseButton() {
  document.querySelector('button[onclick="decreaseQuantity()"]').disabled =
    quantity <= 1;
}

function increaseQuantity() {
  quantity++;
  document.getElementById("quantity").value = quantity;
  decreaseButton();
}

function decreaseQuantity() {
  if (quantity > 1) {
    quantity--;
    document.getElementById("quantity").value = quantity;
    decreaseButton();
  }
}

function changeImage(imageUrl) {
  document.getElementById("mainImage").src = imageUrl;

  const thumbnails = document.querySelectorAll(".thumbnail-btn");
  thumbnails.forEach((btn) => {
    btn.classList.remove("border-blue-500");
    btn.classList.add("border-gray-300");
  });
  event.currentTarget.classList.remove("border-gray-300");
  event.currentTarget.classList.add("border-blue-500");
}
decreaseButton();
