const fetch = require("node-fetch");

const books = [
  { title:"Book1", author:"Author1", category:"Fiction", publishedYear:2016, availableCopies:5 },
  { title:"Book2", author:"Author2", category:"Science", publishedYear:2017, availableCopies:3 },
  { title:"Book3", author:"Author3", category:"Fiction", publishedYear:2018, availableCopies:7 },
  { title:"Book4", author:"Author4", category:"Science", publishedYear:2019, availableCopies:2 },
  { title:"Book5", author:"Author5", category:"Fiction", publishedYear:2015, availableCopies:1 },
  { title:"Book6", author:"Author6", category:"History", publishedYear:2014, availableCopies:0 },
  { title:"Book7", author:"Author7", category:"Fiction", publishedYear:2020, availableCopies:4 }
];

fetch("http://localhost:3000/books/add", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(books)
})
.then(res => res.text())
.then(console.log)
.catch(console.error);