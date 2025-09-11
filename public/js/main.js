// FRONT-END (CLIENT) JAVASCRIPT HERE
const results = async function (event) {
  const response = await fetch("/results")
  const data = await response.json()

  const body = document.getElementById("results").getElementsByTagName("tbody")[0]
  body.innerHTML = ""

  data.forEach((obj, i) => {
    const row = body.insertRow()

    row.insertCell(0).innerText = obj.task
    row.insertCell(1).innerText = obj.priority
    row.insertCell(2).innerText = obj.creation
    row.insertCell(3).innerText = obj.deadline

    const del = row.insertCell(4)
    const delButton = document.createElement("button")
    delButton.innerText = "Delete"
    const info = JSON.stringify({ index: i })

    delButton.onclick = async () => {
      await fetch("/delete", {
        method: "POST",
        body: info
      })
      results()
    }
    del.appendChild(delButton)

    const modify = row.insertCell(5)
    const modifyButton = document.createElement("button")
    modifyButton.innerText = "Modify"

    modifyButton.onclick = () => openModal(obj, i)
    modify.appendChild(modifyButton)
  });
}

const submit = async function (event) {
  // stop form submission from trying to load
  // a new .html page for displaying results...
  // this was the original browser behavior and still
  // remains to this day
  event.preventDefault()

  const task = document.querySelector("#task").value
  const priority = document.querySelector("#priority").value
  const body = JSON.stringify({ task, priority })

  const response = await fetch("/submit", {
    method: "POST",
    body
  })

  document.querySelector("#task").value = ""
  results()
}

const openModal = (obj, i) => {
  const modal = document.getElementById("modify")
  document.getElementById("editTask").value = obj.task
  document.getElementById("editPriority").value = obj.priority

  const save = document.getElementById("save")
  const close = document.querySelector(".close")

  modal.style.display = "block"

  save.onclick = async () => {
    const newTask = document.getElementById("editTask").value
    const newPriority = document.getElementById("editPriority").value

    await fetch("/modify", {
      method: "POST",
      body: JSON.stringify({ i, newTask, newPriority })
    })

    modal.style.display = "none"
    results()
  }

  close.onclick = () => {
    modal.style.display = "none"
  }
}
window.onload = function () {
  const button = document.querySelector("button");
  button.onclick = submit;

  results()
}