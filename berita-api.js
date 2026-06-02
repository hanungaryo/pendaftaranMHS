const API_KEY = "b01d52bf12334a1f37a46c79cb702e9a"; 

function tampilkanBerita() {
  const beritaTbody = document.getElementById("tabelBerita");
  if (!beritaTbody) return; // Hanya eksekusi jika berada di halaman data.html

  fetch(`https://gnews.io/api/v4/search?q=teknologi&lang=id&country=id&max=5&apikey=${API_KEY}`)
    .then(response => response.json())
    .then(data => {
      data.articles.forEach(berita => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><a href="${berita.url}" target="_blank">${berita.title}</a></td>
          <td>${berita.source.name}</td>
          <td>${new Date(berita.publishedAt).toLocaleDateString("id-ID")}</td>
        `;
        beritaTbody.appendChild(tr);
      });
    })
    .catch(error => {
      console.error("Gagal mengambil berita:", error);
    });
}

document.addEventListener("DOMContentLoaded", tampilkanBerita);
