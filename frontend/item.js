const params = new URLSearchParams(window.location.search);
const id = params.get("id");

if (!id) {
  document.body.innerHTML = "<h2>No item ID provided</h2>";
  throw new Error("ID missing in URL");
}

async function loadItem() {
  try {
    const res = await fetch("https://twice-treasure-backend.onrender.com/api/items");
    const items = await res.json();

    const item = items.find(i => i._id === id);

    if (!item) {
      document.body.innerHTML = "<h2>Item not found</h2>";
      return;
    }

    const imageContainer = document.getElementById("itemImages");
    const detailsContainer = document.getElementById("itemDetails");

    if (!imageContainer || !detailsContainer) {
      throw new Error("HTML containers missing");
    }

    imageContainer.innerHTML = "";
    item.images.forEach(img => {
      const image = document.createElement("img");
      image.src = `https://twice-treasure-backend.onrender.com${img}`;
      image.style.width = "200px";
      image.style.margin = "10px";
      imageContainer.appendChild(image);
    });

    detailsContainer.innerHTML = `
      <h1>${item.name}</h1>
      <p>${item.description || "No description"}</p>
      <h3>${item.isDonation ? "Free" : "₹" + item.price}</h3>
    `;

  } catch (err) {
    console.error(err);
    document.body.innerHTML = "<h2>Error loading item</h2>";
  }
}

loadItem();
