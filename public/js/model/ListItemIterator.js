/**
 * ListItemIterator.js
 *
 * An Iterator over the items inside a single WolfieList. This is what the
 * ListView uses to walk a list when it renders it into the DOM, so the view has
 * no idea whether a list stores its items in an array, a linked list, or
 * somewhere else entirely.
 *
 * Because Iterator implements Symbol.iterator, this also works with for...of:
 *
 *     for (const item of list.createIterator()) { ... }
 *
 * ---------------------------------------------------------------------------
 * YOU HAVE TO WRITE THIS ONE. As it stands hasNext() always answers false, so a
 * list renders as empty however many items it holds.
 *
 * WolfieListIterator, beside this file, is the finished version of the same idea
 * for the collection of lists. Read it first.
 * ---------------------------------------------------------------------------
 */
import { Iterator } from '../common/Iterator.js';

export class ListItemIterator extends Iterator {
    // holds the lists and a cursor in private fields
    // position of item user is currently on list, or about to go to 
    #cursor;
    //The WolfieList that we are going to go through. 
    #list;
    #indexOfLastReturned;





    /**
     * @param {WolfieList} list the list to walk
     */
    constructor(list) {
        super();
        this.#list = list; 
        this.reset(); 
    }

    /**
     * @return {boolean} true while there is another item to hand out
     */
    hasNext() {
        // size() instead of .length because we want to know how many items are actually in the list 
        return this.#cursor < this.#list.size(); // compares position of cursor with num of items in list 
    }

    /**
     * @return {ListItem} the next item in the list
     * @throws {RangeError} if there is no next item
     */
    next() {
        if (!this.hasNext()) {
            throw new RangeError("ListItemIterator has no more items!");
        }
       const item = this.#list.getItemAt(this.#cursor); // this gets the current item in list at cursor position 
       this.#indexOfLastReturned = this.#cursor // keeps track of last item returned 
       this.#cursor++; // cursor moves onto the next item in list 
       return item; // return item at cursor position before it incremented forward
    }

    /**
     * @return {number} the position of the list next() most recently returned
     */
    get index() {
        return this.#indexOfLastReturned;
    }

    /**
     * Puts the iterator back at the first item.
     */
    reset() {
        this.#cursor = 0;
        this.#indexOfLastReturned = -1;
    }

    size() { 
        return this.#list.size(); 
    }
}
