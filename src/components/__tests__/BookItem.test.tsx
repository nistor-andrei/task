import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BookItem from "../BookItem";

describe("BookItem", () => {
  it("renders the book title", () => {
    const { getByText } = render(<BookItem title="Test Book" />);
    expect(getByText("Test Book")).toBeInTheDocument();
  });

  it("renders the description when toggle is clicked", async () => {
    const { getByRole, queryByText, getByText } = render(
      <BookItem title="Test Book" description="Test description" />
    );

    const toggleButton = getByRole("button", {
      name: /show description/i,
    });
    expect(queryByText("Test description")).not.toBeInTheDocument();

    await userEvent.click(toggleButton);
    expect(getByText("Test description")).toBeInTheDocument();
    expect(
      getByRole("button", { name: /hide description/i })
    ).toBeInTheDocument();
  });

  it("hides the description when toggle is clicked again", async () => {
    const { getByRole, getByText, queryByText } = render(
      <BookItem title="Test Book" description="Test description" />
    );

    const toggleButton = screen.getByRole("button", {
      name: /show description/i,
    });
    await userEvent.click(toggleButton);
    expect(getByText("Test description")).toBeInTheDocument();

    const hideButton = getByRole("button", {
      name: /hide description/i,
    });
    await userEvent.click(hideButton);
    expect(queryByText("Test description")).not.toBeInTheDocument();
  });

  it("displays placeholder message when description is missing and toggle is active", async () => {
    const { getByRole, getByText } = render(<BookItem title="Test Book" />);

    const toggleButton = getByRole("button", {
      name: /show description/i,
    });
    await userEvent.click(toggleButton);

    expect(getByText(/no description available/i)).toBeInTheDocument();
  });

  it("renders image when imageUrl is provided", () => {
    const imageUrl = "https://example.com/book.jpg";
    const { getByAltText } = render(
      <BookItem title="Test Book" imageUrl={imageUrl} />
    );

    const image = getByAltText(/test book cover/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", imageUrl);
  });

  it("renders placeholder image when imageUrl is not provided", () => {
    const { getByAltText } = render(<BookItem title="Test Book" />);

    const image = getByAltText(/placeholder image/i);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      expect.stringContaining("placeholder")
    );
  });

  it("updates aria-expanded when description is toggled", async () => {
    const { getByRole } = render(
      <BookItem title="Test Book" description="Test description" />
    );

    const toggleButton = getByRole("button");
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");

    await userEvent.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
  });
});
