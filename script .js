if (name.toLowerCase().includes(search)) {

    let status = book.available
        ? '<span>Available</span>'
        : '<span style="background:#fff0e3;color:#d88b32">Issued to '
          + book.student + '</span>';

    let item = document.createElement("div");
    item.className = "book";

    let bookName = document.createElement("b");
    bookName.textContent = name;

    let statusBox = document.createElement("div");
    statusBox.innerHTML = status;

    item.appendChild(bookName);
    item.appendChild(statusBox);

    list.appendChild(item);
}
