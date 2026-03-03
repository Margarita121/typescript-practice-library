import { Author } from "./author";
import { Book } from "./book";

export class Library {
  allAuthors: Author[];
  allBooks: Book[];

  constructor(allAuthors: Author[], allBooks: Book[]) {
    this.allAuthors = allAuthors; // "this" keyword refers to the current object
    this.allBooks = allBooks;
  }

  addAuthor(author: Author): void {
    this.allAuthors.push(author); // author added to library's allAuthors array
  }

  removeAuthor(author: Author): void {
    const authorIndex = this.allAuthors.indexOf(author);
    if (authorIndex !== -1) { // if author is found
      this.allAuthors.splice(authorIndex, 1); // remove author from library's allAuthors array
      author.booksReleased.forEach((book) => this.removeBook(book)); // remove author's books from library's allBooks array
    }
  }

  addBook(book: Book): void {
    this.allBooks.push(book);
    book.author.booksReleased.push(book); // add book to author's booksReleased array
  }

  removeBook(book: Book): void {
    const bookIndex = this.allBooks.indexOf(book);
    if (bookIndex !== -1) { // if book is found
      this.allBooks.splice(bookIndex, 1); // remove book from library's allBooks array
      const author = book.author;
      const bookIndexInAuthor = author.booksReleased.indexOf(book);
      if (bookIndexInAuthor !== -1) {
        author.booksReleased.splice(bookIndexInAuthor, 1); // remove book from author's booksReleased array
      }
    }
  }

  topAuthors(): {
    AuthorFirstName: string;
    AuthorLastName: string;
    BooksReleased: number;
  }[] {
    const authorBookCount: Map<Author, number> = new Map();

    // count the number of books written by each author
    for (const book of this.allBooks) {
      const author = book.author;
      const count = authorBookCount.get(author) || 0;
      authorBookCount.set(author, count + 1);
    }

    // convert the Map to an array of tuples and sort in descending order by the count
    const authorBookCountArray: [Author, number][] = Array.from(
      authorBookCount.entries()
    );
    authorBookCountArray.sort((a, b) => b[1] - a[1]);

    // convert the array of tuples to an array of objects with AuthorFirstName, AuthorLastName, and BooksReleased properties
    const result: {
      AuthorFirstName: string;
      AuthorLastName: string;
      BooksReleased: number;
    }[] = [];
    for (const [author, count] of authorBookCountArray) {
      const { firstName, lastName } = author;
      result.push({
        AuthorFirstName: firstName,
        AuthorLastName: lastName,
        BooksReleased: count,
      });
    }
    return result;
  }

  mostInGenre(): { genre: string; count: number }[] {
    const genreCounts = {};
    // for each book get the genre of the book and check if it is already in the genreCounts object
    // if book is not in genreCounts object count is 1, if it is already there increment the count
    this.allBooks.forEach((book) => {
      const genre = book.genre;
      if (!genreCounts[genre]) {
        genreCounts[genre] = 1;
      } else {
        genreCounts[genre]++;
      }
    });
    // sort genres by the count in descending order
    const sortedGenres = Object.keys(genreCounts).sort(
      (a, b) => genreCounts[b] - genreCounts[a]
    );
    // return the genres in descending oder by the count of books in that genre
    return sortedGenres.map((genre) => ({
      genre,
      count: genreCounts[genre],
    }));
  }
}
