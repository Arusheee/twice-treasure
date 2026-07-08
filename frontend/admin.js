const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

// 🚨 safety check
if (!token || role !== "admin") {
  alert("Access denied");
  window.location.href = "login.html";
}

// load NGOs
async function loadNGOs() {
  const res = await fetch("https://twice-treasure-backend.onrender.com/api/ngos");
  const ngos = await res.json();

  const div = document.getElementById("ngoList");
  div.innerHTML = "";

  ngos.forEach(ngo => {
    const el = document.createElement("div");

    el.innerHTML = `
      <h3>${ngo.name}</h3>
      <p>${ngo.email}</p>
      <p>Status: ${ngo.isVerified ? "✅ Verified" : "❌ Not Verified"}</p>
      ${
        !ngo.isVerified
          ? `<button onclick="verifyNGO('${ngo._id}')">Verify</button>`
          : ""
      }
      <hr/>
    `;

    div.appendChild(el);
  });
}

async function verifyNGO(id) {
  const res = await fetch(
    `https://twice-treasure-backend.onrender.com/api/ngos/${id}/verify`,
    {
      method: "PATCH",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    }
  );

  const data = await res.json();

  if (!res.ok) {
    alert(data.msg || "Verification failed");
    return;
  }

  alert("NGO Verified!");
  loadNGOs();
}
card.classList.add("listing-card");


loadNGOs();
