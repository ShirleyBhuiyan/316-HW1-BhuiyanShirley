/**
 * AddItem_Transaction.js
 *
 * Adds one item to list.  Action is undoable. 
 *
*/

import { jsTPS_Transaction } from '../../lib/jsTPS.js';

export class AddItem_Transaction extends jsTPS_Transaction {
    #model;
    #index;
    #item; 

    /**
     * @param {WolfieListsModel} model
     * @param {number} index which item to add 
     * @oaram {ListItem} item - the item user is trying to add 
     */
    constructor(model, item, index) {
        super();
        this.#model = model;
        this.#index = index;
        this.#item = item;
    }

    /* does the actual deleting action by asking model to add item at orig position*/ 
    doTransaction() {
        this.#model.addItemToCurrentList(this.#item, this.#index);
    }

    // Undo addition of item by removing item from the position it was added to 
    undoTransaction() {
        this.#model.removeItemFromCurrentList(this.#index); 
    }

    toString() {
        return `AddItem_Transaction(index ${this.#index})`;
    }
}
