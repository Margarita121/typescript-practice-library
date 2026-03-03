import { Book } from "./book";

export class Author {
  firstName: string;
  lastName: string;
  booksReleased: Book[];

  constructor(firstName: string, lastName: string, booksReleased: Book[]) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.booksReleased = booksReleased;
  }

  public getBooksByAuthor(): Book[] {
    return this.booksReleased;
  }
}
