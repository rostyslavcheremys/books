const BookSorter = require("../src/BookSorter.js");
const { books, singleBook } = require("../constants/books.js");

describe("book sorting", () => {
    test("sort books by title", () => {
        const sorted = BookSorter.sortByTitle(books);

        expect(sorted[0].title).toBe("The Fault in Our Stars");
        expect(sorted[1].title).toBe("The Green Mile");
        expect(sorted[2].title).toBe("The Little Prince");
    });

    test("sort books by author", () => {
        const sorted = BookSorter.sortByAuthor(books);

        expect(sorted[0].author).toBe("Antoine de Saint-Exupery");
        expect(sorted[1].author).toBe("John Green");
        expect(sorted[2].author).toBe("Stephen King");
    });

    test("sort books by year", () => {
        const sorted = BookSorter.sortByYear(books);

        expect(sorted[0].year).toBe(1943);
        expect(sorted[1].year).toBe(1996);
        expect(sorted[2].year).toBe(2012);
    });

    test("sort books by price", () => {
        const sorted = BookSorter.sortByPrice(books);

        expect(sorted[0].price).toBe(14);
        expect(sorted[1].price).toBe(15);
        expect(sorted[2].price).toBe(16);
    });

    test("empty list returns empty", () => {
        expect(BookSorter.sortByTitle([])).toEqual([]);
    });

    test("single book remains unchanged", () => {
        expect(BookSorter.sortByTitle(singleBook)).toEqual(singleBook);
    });
});