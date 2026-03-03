import { Author } from "./author";
import { Book, BalticCountry } from "./book";
import { Library } from "./library";

const author1 = new Author("Nora", "Ikstena", []);
const author2 = new Author("Inga", "Gaile", []);
const book1 = new Book("Book 1", 100, BalticCountry.Latvia, "Fiction", author1);
const book2 = new Book(
  "Book 2",
  200,
  BalticCountry.Latvia,
  "Non-fiction",
  author1
);
const book3 = new Book(
  "Book 3",
  300,
  BalticCountry.Lithuania,
  "Fiction",
  author2
);

const library = new Library([], []);
library.addAuthor(author1);
library.addAuthor(author2);
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

console.log(library.allAuthors);
console.log(library.allBooks);

console.log("***********************************");
console.log(`Books by author ${author1.firstName} ${author1.lastName}`);
console.log(author1.getBooksByAuthor());

// add and remove author
const author3 = new Author("Alberts", "Bells", []);
library.addAuthor(author3);
console.log("***********************************");
console.log(`Author ${author3.firstName} ${author3.lastName} added`);
console.log(library.allAuthors);
console.log(library.allBooks);
library.removeAuthor(author2);
console.log(`Author ${author2.firstName} ${author2.lastName} removed`);
console.log(library.allAuthors);
console.log(library.allBooks);

// add and remove book
const book4 = new Book(
  "Book 4",
  200,
  BalticCountry.Estonia,
  "Romance",
  author1
);
library.addBook(book4);
console.log("***********************************");
console.log(`Book ${book4.name} added`);
console.log(library.allBooks);
library.removeBook(book4);
console.log(`Book ${book4.name} removed`);
console.log(library.allBooks);

// top authors
console.log("***********************************");
const book5 = new Book(
  "Book 5",
  200,
  BalticCountry.Estonia,
  "Fiction",
  author3
);
const book6 = new Book(
  "Book 6",
  200,
  BalticCountry.Estonia,
  "Romance",
  author3
);
const book7 = new Book(
  "Book 7",
  200,
  BalticCountry.Estonia,
  "Romance",
  author3
);
const book8 = new Book(
  "Book 8",
  200,
  BalticCountry.Estonia,
  "Romance",
  author3
);
library.addBook(book5);
library.addBook(book6);
library.addBook(book7);
library.addBook(book8);
console.log("Top authors:");
const topAuthors = library.topAuthors();
console.log(topAuthors);

// most in genre
console.log("***********************************");
const mostInGenre = library.mostInGenre();
console.log("Most in genre:");
console.log(mostInGenre);
