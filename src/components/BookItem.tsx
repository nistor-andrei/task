import { FC, useState } from "react";
import type { BookItemProps } from "../types/book";
import "./BookItem.css";
import { PLACEHOLDER_IMAGE_URL } from "../utils/utils";

const BookItem: FC<BookItemProps> = ({ title, description, imageUrl }) => {
  const [isDescriptionVisible, setIsDescriptionVisible] =
    useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  const handleToggleDescription = (): void => {
    setIsDescriptionVisible((prev) => !prev);
  };

  const handleImageError = (): void => {
    setImageError(true);
  };

  const displayImageUrl =
    imageUrl && !imageError ? imageUrl : PLACEHOLDER_IMAGE_URL;
  const imageAlt =
    imageError || !imageUrl ? "Placeholder image" : `${title} cover`;
  const descriptionId = `description-${title}`;

  return (
    <article className="book-item" aria-label={`Book: ${title}`}>
      <div className="book-item-content">
        <div className="book-item-image-container">
          <img
            src={displayImageUrl}
            alt={imageAlt}
            className="book-item-image"
            onError={handleImageError}
            loading="lazy"
          />
        </div>
        <div className="book-item-text">
          <h2 className="book-item-title">{title || "Untitled Book"}</h2>
          <button
            type="button"
            className="book-item-toggle"
            onClick={handleToggleDescription}
            aria-expanded={isDescriptionVisible}
            aria-controls={descriptionId}
          >
            {isDescriptionVisible ? "Hide Description" : "Show Description"}
          </button>
          {isDescriptionVisible && description && (
            <p id={descriptionId} className="book-item-description">
              {description}
            </p>
          )}
          {isDescriptionVisible && !description && (
            <p className="book-item-description book-item-description--empty">
              No description available for this book.
            </p>
          )}
        </div>
      </div>
    </article>
  );
};

export default BookItem;
