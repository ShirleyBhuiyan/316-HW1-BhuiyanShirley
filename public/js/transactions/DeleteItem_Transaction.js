/**
 * DeleteItem_Transaction.js
 *
 * Deletes one item from list.  Action is undoable. 
 *
 * PROTOTYPE DESIGN PATTERN - follows DuplicateItem_Transaction (closest example of a transaction that removes an item on undo)
 */

import { jsTPS_Transaction } from '../../lib/jsTPS.js';

export class DeleteItem_Transaction extends jsTPS_Transaction {
    #model;
    #index;
    #itemDeleted;

    /**
     * @param {WolfieListsModel} model
     * @param {number} index which item to delete
     */
    constructor(model, index) {
        super();
        this.#model = model;
        this.#index = index;
        this.#itemDeleted = null;
    }

    /* does the actual deleting action */ 
    doTransaction() {
        if (this.#itemDeleted === null) { //first time deleting item 
            this.#itemDeleted = this.#model.removeItemFromCurrentList(this.#index); // removes item from list and returns it (used for undo)
        }  else { 
        this.#model.removeItemFromCurrentList(this.#index); // for redoing - item already is saved so it only needs to be removed again 
        }
    }

    undoTransaction() {
        if (this.#itemDeleted !== null) { // make sures that it puts back an item only if it was deleted 
            this.#model.addItemToCurrentList(this.#itemDeleted, this.#index); //put item back in its original spot 
        }
    }

    toString() {
        return `DeleteItem_Transaction(index ${this.#index})`;
    }
}
