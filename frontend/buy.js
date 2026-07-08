async function loadItems() {
  try {
    const res = await fetch("https://twice-treasure-backend.onrender.com/api/items");
    const items = await res.json();

    const container = document.getElementById("buyContainer");
    container.innerHTML = "";

    items.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("listing-card");

      const imageUrl = item.images && item.images.length
        ? `https://twice-treasure-backend.onrender.com${item.images[0]}`
        : "images/placeholder.png";

      card.innerHTML = `
        <div class="listing-image">
          <img src="${imageUrl}" alt="${item.name}">
          <span class="listing-badge ${item.isDonation ? "donate" : "sale"}">
            ${item.isDonation ? "For Donation" : "For Sale"}
          </span>
        </div>

        <div class="listing-info">
          <h3 class="listing-title">${item.name}</h3>

          <div class="listing-details">
            <span class="detail">Condition: ${item.condition || "Good"}</span>
          </div>

          <div class="listing-footer">
            <span class="listing-price">
              ${item.isDonation ? "Free" : "₹" + item.price}
            </span>

            <button class="btn btn-small btn-primary"
              onclick="window.location.href='item.html?id=${item._id}'">
              View Details
            </button>
          </div>
        </div>
      `;

      container.appendChild(card);
    });

  } catch (err) {
    console.error("Error loading items:", err);
  }
}

loadItems();
