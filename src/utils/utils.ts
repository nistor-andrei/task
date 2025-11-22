import { Book } from "../types/book";

export const INITIAL_BOOKS: Book[] = [
  {
    id: 1,
    title: "The Great Gatsby",
    description:
      "A classic American novel set in the Jazz Age, following the mysterious millionaire Jay Gatsby and his obsession with Daisy Buchanan.",
    imageUrl:
      "https://images-na.ssl-images-amazon.com/images/I/81QuEGw8VPL.jpg",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    description:
      "A gripping tale of racial injustice and childhood innocence in the American South, told through the eyes of Scout Finch.",
    imageUrl:
      "https://images-na.ssl-images-amazon.com/images/I/81gepf1eMqL.jpg",
  },
  {
    id: 3,
    title: "1984",
    description:
      "A dystopian novel about totalitarian surveillance and thought control in a future society.",
    imageUrl: null,
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    description: null,
    imageUrl:
      "https://images-na.ssl-images-amazon.com/images/I/71Q1tPupKjL.jpg",
  },
];

export const PLACEHOLDER_IMAGE_URL =
  "https://via.placeholder.com/150x200?text=No+Image";
