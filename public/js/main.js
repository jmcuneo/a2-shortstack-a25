// FRONT-END (CLIENT) JAVASCRIPT

const submit = async function(event) {
    event.preventDefault();
    
    const name = document.querySelector("#Name").value;
    const weight = document.querySelector("#Weight").value;
    const wrestlerClass = document.querySelector("#Class").value;
    const wins = parseInt(document.querySelector("#Wins").value) || 0
    const losses = parseInt(document.querySelector("#Losses").value) || 0

    const json = { name, weight, class: wrestlerClass, wins, losses }

    const response = await fetch("/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(json)
    });

    const data = await response.json()
    updateTable(data);

    // Clear form
    document.querySelector("#wrestlerForm").reset()
};

function updateTable(data) {
    const table = document.querySelector("#resultsTable")
    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Weight</th>
            <th>Class</th>
            <th>Record</th>
            <th>Actions</th>
        </tr>
    `;

    data.forEach(wrestler => {
        const row = document.createElement("tr")
        row.dataset.id = wrestler.id

        row.innerHTML = `
            <td>${wrestler.name}</td>
            <td>${wrestler.weight}</td>
            <td>${wrestler.class}</td>
            <td>${wrestler.record || ""}</td>
            <td>
                <button class="editBtn">Edit</button>
                <button class="deleteBtn">Delete</button>
            </td>
        `;

        table.appendChild(row)
    });

    document.querySelectorAll(".deleteBtn").forEach(btn => {
        btn.addEventListener("click", handleDelete)
    });

    document.querySelectorAll(".editBtn").forEach(btn => {
        btn.addEventListener("click", handleEdit)
    });
}


async function handleDelete(event) {
    const id = event.target.closest("tr").dataset.id;

    const response = await fetch(`/delete/${id}`, { method: "DELETE" });
    const data = await response.json();
    updateTable(data)
}


async function handleEdit(event) {
    const row = event.target.closest("tr")
    const id = row.dataset.id;

 
    const cells = row.querySelectorAll("td")


    const name = cells[0].innerText;
    cells[0].innerHTML = `<input type="text" value="${name}">`

   
    const weight = cells[1].innerText;
    const weightOptions = [125, 133, 141, 149, 157, 165, 174, 184, 197, 285]
    let weightSelect = `<select>`
    weightOptions.forEach(w => {
        weightSelect += `<option value="${w}" ${w == weight ? "selected" : ""}>${w}</option>`
    });
    weightSelect += `</select>`
    cells[1].innerHTML = weightSelect;

   
    const wrestlerClass = cells[2].innerText
    const classOptions = ["Freshman", "Sophomore", "Junior", "Senior"]
    let classSelect = `<select>`
    classOptions.forEach(c => {
        classSelect += `<option value="${c}" ${c == wrestlerClass ? "selected" : ""}>${c}</option>`
    });
    classSelect += `</select>`;
    cells[2].innerHTML = classSelect;

    const [wins, losses] = (cells[3].innerText.split("-").map(Number)) || [0, 0]
    cells[3].innerHTML = `<input type="number" min="0" value="${wins}" style="width:50px">-<input type="number" min="0" value="${losses}" style="width:50px">`;

    const actionCell = cells[4]
    actionCell.innerHTML = ""
    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";
    saveBtn.addEventListener("click", async () => {
        const updatedData = {
            id: parseInt(id),
            name: cells[0].querySelector("input").value,
            weight: cells[1].querySelector("select").value,
            class: cells[2].querySelector("select").value,
            wins: parseInt(cells[3].querySelectorAll("input")[0].value) || 0,
            losses: parseInt(cells[3].querySelectorAll("input")[1].value) || 0
        };

        // Send PUT request
        const response = await fetch(`/edit/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedData)
        })

        const data = await response.json()
        updateTable(data)
    });

    actionCell.appendChild(saveBtn)
}


window.onload = function() {
    const form = document.querySelector("#wrestlerForm")
    form.addEventListener("submit", submit)

    fetch("/data")
        .then(res => res.json())
        .then(data => updateTable(data))
        .catch(err => console.error(err))
}
