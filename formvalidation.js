const bookform = document.getElementById('bookForm');

const author = document.getElementById("author");
const authorError = document.querySelector("#author + span"); //selects the span element with class error that follows an element with the author id
const authorMessage = "You need to enter an author name";

const title = document.getElementById("title");
const titleError = document.querySelector("#title + span");
const titleMessage = "You need to enter a title";

const pages = document.getElementById("pages");
const pagesError = document.querySelector("#pages + span");
const pagesMessage = "You need to enter the amount of pages";

function eventCreator(element, elementError, message) {

    element.addEventListener("input", (event) => {
        if (element.validity.valid) {
            elementError.textContent = ""; //removes error message if there is
            elementError.className = ""; //applies only the error class (without specifying the active class so that active class is removed)
        } else {
            showError();
        }
    });

    bookform.addEventListener("submit", (event) => {
        if (!element.validity.valid) {
            showError();
            event.preventDefault(); //prevent form submission\
        }
    });

    function showError() {
        if (element.validity.valueMissing) {
            elementError.textContent = message;
        }
        elementError.className = "error active" //applies both the error and active class
    }

}

export function createEventListeners(){
    eventCreator(author, authorError, authorMessage);
    eventCreator(title, titleError, titleMessage);
    eventCreator(pages, pagesError, pagesMessage);
};