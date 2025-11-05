class BookSorter {
    static sortByTitle(books) {
        return [...books].sort((a, b) => a.title.localeCompare(b.title));
    }

    static sortByAuthor(books) {
        return [...books].sort((a, b) => a.author.localeCompare(b.author));
    }

    static sortByYear(books) {
        return [...books].sort((a, b) => a.year - b.year);
    }

    static sortByPrice(books) {
        return [...books].sort((a, b) => a.price - b.price);
    }
}

module.exports = BookSorter;