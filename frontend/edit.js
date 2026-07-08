const id = new URLSearchParams(window.location.search).get("id");

async function loadItem() {
  const res = await fetch("https://twice-treasure-backend.onrender.com/api/items");
  const items = await res.json();
  const item = items.find(i => i._id === id);

  if (!item) return;

  document.getElementById("name").value = item.name;
  document.getElementById("description").value = item.description;
  document.getElementById("price").value = item.price;
}

loadItem();

document.getElementById("editForm")
  .addEventListener("submit", async (e) => {

    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name.value);
    formData.append("description", description.value);
    formData.append("price", price.value);

    const files = images.files;
    for (let i = 0; i < files.length; i++) {
      formData.append("images", files[i]);
    }

    await fetch(`https://twice-treasure-backend.onrender.com/api/items/${id}`, {
      method: "PUT",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      },
      body: formData
    });

    alert("Item updated!");
    window.location.href = "index.html";
});
