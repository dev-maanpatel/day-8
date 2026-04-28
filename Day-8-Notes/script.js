let notes = JSON.parse(localStorage.getItem("notes")) || [];

function displayNotes() {
    const container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <div class="note-text">${note}</div>
            <div class="delete-btn" onclick="deleteNote(${index})">
                 <i class="fa-solid fa-trash"></i>
            </div>`;

        container.appendChild(div);
    });
}

function addNote() {
    const input = document.getElementById("noteInput");
    const noteText = input.value.trim();

    if (noteText === "") {
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'warning',
            title: 'Please write something!',
            showConfirmButton: false,
            timer: 2000,
            timerProgressBar: true
        });
        return; 
    }

    // ✅ Only runs when text is valid
    notes.push(noteText);
    localStorage.setItem("notes", JSON.stringify(notes));

    input.value = "";
    displayNotes();
}

function deleteNote(index) {
    notes.splice(index, 1);
    localStorage.setItem("notes", JSON.stringify(notes));
    displayNotes();
}

displayNotes();

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}