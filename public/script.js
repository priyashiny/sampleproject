function addBook() {
  const book = {
    title: title.value,
    author: author.value,
    category: category.value,
    publishedYear: Number(year.value),
    availableCopies: Number(copies.value)
  };

  fetch("/books/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book)
  })
  .then(res => res.text())
  .then(msg => {
    alert(msg);
    getBooks();
  });
}

function getBooks() {
  fetch("/books")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("bookList");
      list.innerHTML = "";

      data.forEach(book => {
        const li = document.createElement("li");
        li.innerText = `${book.title} | ${book.author} | ${book.availableCopies}`;
        list.appendChild(li);
      });
    });
}
