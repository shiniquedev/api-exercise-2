const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api"

async function manipulateBooks() {
    try {
        const response = await fetch(API_URL)
        const data = await response.json()

        // TODO: Fetch all books and use filter() to keep only the Fantasy books
        const books = data.books
        const fantasyBooks = books.filter(book => book.genre === "Fantasy")

        console.log("Fantasy Books:", fantasyBooks)

        // TODO: Use sort() to order the books by rating, highest first
        const sortedBooks = books.sort((a, b) => b.rating - a.rating)

        console.log("Books by Rating:", sortedBooks)

        // TODO: Use find() to get the first book published before 1950
        const oldBook = books.find(book => book.year < 1950)

        console.log("Book published before 1950:", oldBook)

        // TODO: Use reduce() to work out the average number of pages, rounded to one decimal place
        const totalPages = books.reduce((total, book) => total + book.pages, 0)
        const averagePages = (totalPages / books.length).toFixed(1)

        console.log("Average Pages:", averagePages)

        // TODO: Fetch the authors and add an authorName property to each book using its authorId
        const authors = data.authors

        const booksWithAuthors = books.map(book => {
            const author = authors.find(author => author.id === book.authorId)

            return {
                ...book,
                authorName: author ? author.name : "Unknown"
            }
        })

        console.log("Books with Authors:", booksWithAuthors)

        // TODO: Fetch a single author by id (/authors/6) and use filter() on the books to list the titles they wrote
        const author = authors.find(author => author.id === 6)
        const authorBooks = books.filter(book => book.authorId === 6)

        console.log("Author:", author)
        console.log("Books written by author:", authorBooks.map(book => book.title))

        // TODO: Fetch the loans for one member using a query string (/loans?memberId=1) and log how many books they have borrowed
        const loans = data.loans.filter(loan => loan.memberId === 1)

        console.log("Number of books borrowed:", loans.length)

    } catch (error) {
        console.log("Something went wrong:", error.message)
    }
}

manipulateBooks()