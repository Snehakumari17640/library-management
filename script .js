
function showMessage(msg) {
    document.getElementById("message").innerText = msg;
}

async function addBook() {
    let name = document.getElementById("bookName").value;

    let res = await fetch("/add", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name: name})
    });

    let data = await res.json();

    showMessage(data.message);
    document.getElementById("bookName").value = "";
    loadBooks();
}

async function issueBook() {
    let name = document.getElementById("issueName").value;
    let student = document.getElementById("student").value;
    let days = document.getElementById("days").value;

    let res = await fetch("/issue", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name: name, student: student, days: days})
    });

    let data = await res.json();
    showMessage(data.message);
    loadBooks();
}

async function returnBook() {
    let name = document.getElementById("returnName").value;

    let res = await fetch("/return", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name: name})
    });

    let data = await res.json();

    if (res.ok) {
        showMessage(data.message + " | Late days: " + data.late + " | Fine: Rs. " + data.fine);
    } else {
        showMessage(data.message);
    }

    loadBooks();
}

async function loadBooks() {
    let res = await fetch("/books");
    let books = await res.json();

    let list = document.getElementById("bookList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    let total = 0;
    let available = 0;
    let issued = 0;

    for (let name in books) {
        total++;

        let book = books[name];

        if (book.available) {
            available++;
        } else {
            issued++;
        }

        if (name.toLowerCase().includes(search)) {
            list.innerHTML += `
                <div class="book">
                    <b>${name}</b> -
                    ${book.available ? "Available" : "Issued to " + book.student}
                </div>
            `;
        }
    }

    document.getElementById("total").innerText = total;
    document.getElementById("available").innerText = available;
    document.getElementById("issued").innerText = issued;
}

loadBooks();
