import { Author } from "./author";

export enum BalticCountry {
  Estonia = "Estonia",
  Latvia = "Latvia",
  Lithuania = "Lithuania",
}

export class Book {
  name: string;
  pageAmount: number;
  releaseCountry: BalticCountry;
  genre: string;
  author: Author;

  constructor(
    name: string,
    pageAmount: number,
    releaseCountry: BalticCountry,
    genre: string,
    author: Author
  ) {
    this.name = name;
    this.pageAmount = pageAmount;
    this.releaseCountry = releaseCountry;
    this.genre = genre;
    this.author = author;
  }
}
