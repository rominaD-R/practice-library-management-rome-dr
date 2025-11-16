// Scenario:
// You are tasked with designing a library management system. The library lends out various types of items such as books, DVDs, and magazines. While
// all items share some common properties (e.g., title, id, isAvailable), each type has unique properties and behaviors. For example:
//      ● Books have an author and a genre.
//      ● DVDs have a director and duration.
//      ● Magazines have an issueNumber and publisher.

// Tasks
// 1. Step 1: Create a Base Class
//      ○ Define a class LibraryItem to represent shared properties (title, id, isAvailable) 
//      and methods (e.g., checkOut() and returnItem()).

// 2. Step 2: Extend the Base Class
//      ○ Create child classes Book, DVD, and Magazine that inherit from LibraryItem.
//      ○ Add unique properties and methods for each child class:
//          ■ Book: Add properties like author and genre.
//          ■ DVD: Add properties like director and duration.
//          ■ Magazine: Add properties like issueNumber and publisher.
// 3. Step 3: Instantiate Objects
//      ○ Create instances of each class and test the shared and unique methods.
// 4. Step 4: Test the Inheritance
//      ○ Use inherited methods like checkOut() and returnItem() to manage the availability of items.
//      ○ Test accessing and displaying unique properties of each child class.

class LibraryItem {
    constructor(title, id, isAvailable) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut() {
        if (this.isAvailable = false) {
            console.log("This item isn't available for checkout, sorry");
        }
        this.isAvailable = false;
    }

    returnItem() {
        this.isAvailable = true;
    }
}

class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre, pages, currentPage = 1) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
        this.pages = pages;
        this.currentPage = currentPage;
    }

    markPage(page) {
        this.currentPage = page;
    }
}

class DVD extends LibraryItem {
    constructor(title, id, isAvailable, director, duration) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }

    durationInHours() {
        console.log(`${this.title} is ${Math.floor(this.duration/60.00)} hours and ${this.duration%60.0} minutes long`);
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}

let animalBook = new Book('Fuzz', 12324, true, 'Mary Roach', 'Non-fiction', 248);
let poppyBook = new Book('Poppy', 13448, false, 'Abby', "Children's Fiction", 224, 35);
let airbudMovie = new DVD('AirBud', 32411, false, 'Micheal', 84);
let ngMagazine = new Magazine('Great Whites of the North', 41167, true, 205, 'National Geographic');

console.log(animalBook);
console.log(airbudMovie);
console.log(ngMagazine);
console.log(poppyBook);

airbudMovie.returnItem();
ngMagazine.checkOut();

console.log(`Is ${airbudMovie.title} available?:  ${airbudMovie.isAvailable}`);
console.log(`Is ${ngMagazine.title} available?:  ${ngMagazine.isAvailable}`);

poppyBook.markPage(57);
console.log(`You are on page ${poppyBook.currentPage} of ${poppyBook.title}`);
airbudMovie.durationInHours();
