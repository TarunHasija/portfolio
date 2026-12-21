import type { Book } from "@/config/types";

export const bookshelfConfig = {
  title: "Bookshelf",
  href: "/#bookshelf",
  defaultBookId: "show-your-work",
  coverUnavailable: "Cover unavailable",
  empty: "More books will find their way here.",
};

// Titles verified against https://austinkleon.com/books/.
// Front covers are self-hosted ISBN artwork; typographic SVG spines use their palettes.
export const booksConfig: Book[] = [
  {
    id: "steal-like-an-artist", title: "Steal Like an Artist", author: "Austin Kleon",
    cover: { src: "/images/books/steal-like-an-artist.webp", width: 260, height: 260, alt: "Steal Like an Artist by Austin Kleon, black cover with white handwritten lettering" },
    sourceUrl: "https://austinkleon.com/steal/",
    coverSourceUrl: "https://covers.openlibrary.org/b/isbn/9780761169253-L.jpg?default=false",
    spine: { src: "/images/books/steal-like-an-artist-spine.svg", height: 252, width: 31 }, order: 0,
  },
  {
    id: "show-your-work", title: "Show Your Work!", author: "Austin Kleon",
    cover: { src: "/images/books/show-your-work.webp", width: 260, height: 260, alt: "Show Your Work! by Austin Kleon, yellow cover with black handwritten lettering" },
    sourceUrl: "https://austinkleon.com/show-your-work/",
    coverSourceUrl: "https://covers.openlibrary.org/b/isbn/9780761178972-L.jpg?default=false",
    spine: { src: "/images/books/show-your-work-spine.svg", height: 252, width: 31 }, order: 1,
  },
  {
    id: "keep-going", title: "Keep Going", author: "Austin Kleon",
    cover: { src: "/images/books/keep-going.webp", width: 500, height: 500, alt: "Keep Going by Austin Kleon, blue cover with white handwritten lettering" },
    sourceUrl: "https://austinkleon.com/keepgoing/",
    coverSourceUrl: "https://covers.openlibrary.org/b/isbn/9781523506644-L.jpg?default=false",
    spine: { src: "/images/books/keep-going-spine.svg", height: 252, width: 31 }, order: 2,
  },
];

export function getEnabledBooks() {
  return booksConfig.filter((book) => book.enabled !== false).sort((a, b) => a.order - b.order);
}
