import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookList from "../BookList";

describe("BookList", () => {
  it("renders the initial list of books", () => {
    const { getByText } = render(<BookList />);

    expect(getByText("The Great Gatsby")).toBeInTheDocument();
    expect(getByText("To Kill a Mockingbird")).toBeInTheDocument();
    expect(getByText("1984")).toBeInTheDocument();
    expect(getByText("Pride and Prejudice")).toBeInTheDocument();
  });

  it("displays the correct book count", () => {
    const { getByText } = render(<BookList />);

    expect(getByText(/books \(4\)/i)).toBeInTheDocument();
  });

  it("adds a new book when Add New Book button is clicked", async () => {
    const { getByRole, getAllByRole, getByText } = render(<BookList />);

    const addButton = getByRole("button", { name: /add a new book/i });
    const initialCount = getAllByRole("article").length;

    await userEvent.click(addButton);

    expect(getAllByRole("article").length).toBe(initialCount + 1);
    expect(getByText("New Book 5")).toBeInTheDocument();
    expect(getByText(/books \(5\)/i)).toBeInTheDocument();
  });

  it("can add multiple books", async () => {
    const { getByRole, getByText } = render(<BookList />);

    const addButton = getByRole("button", { name: /add a new book/i });

    await userEvent.click(addButton);
    await userEvent.click(addButton);
    await userEvent.click(addButton);

    expect(getByText(/books \(7\)/i)).toBeInTheDocument();
    expect(getByText("New Book 5")).toBeInTheDocument();
    expect(getByText("New Book 6")).toBeInTheDocument();
    expect(getByText("New Book 7")).toBeInTheDocument();
  });
});
