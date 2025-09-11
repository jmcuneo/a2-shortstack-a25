async function fetchData() {
  const res = await fetch("/results")
  const data = await res.json()
  renderTable(data)
}

function renderTable(data) {
  const tbody = document.querySelector("#anime-table tbody")
  tbody.innerHTML = ""
  data.forEach(anime => {
    const row = document.createElement("tr")

    row.innerHTML = `
      <td>${anime.title}</td>
      <td>${anime.episodes}</td>
      <td>${anime.watched}</td>
      <td>${anime.status}</td>
      <td>${anime.progress}%</td>
      <td>${anime.category}</td>
      <td><button class="delete-btn" data-title="${anime.title}">X</button></td>
    `

    // add delete listener
    row.querySelector(".delete-btn").onclick = async function() {
      await fetch("/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: anime.title })
      })
      fetchData()
    }

    tbody.appendChild(row)
  })
}

window.onload = function() {
  const form = document.getElementById("anime-form")

  form.onsubmit = async function(event) {
    event.preventDefault()

    const title = document.getElementById("title").value
    const episodes = parseInt(document.getElementById("episodes").value)
    const watched = parseInt(document.getElementById("watched").value)
    const status = document.getElementById("status").value

    const newAnime = { title, episodes, watched, status }

    await fetch("/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAnime)
    })

    form.reset()
    fetchData()
  }

  // initial load
  fetchData()
}
