/**
 * DeleteItem_Transaction.js
 *
 * Deletes one item from list.  Action is undoable. 
 *
 * PROTOTYPE DESIGN PATTERN - follows DuplicateItem_Transaction (closest example of a transaction that removes an item on undo)
 */


import { jsTPS_Transaction } from '../../lib/jsTPS.js';

export class DuplicateItem_Transaction extends jsTPS_Transaction {
    #model;
    #index;
    #copy;

    /**
     * @param {WolfieListsModel} model
     * @param {number} index which item to duplicate
     */
    constructor(model, index) {
        super();
        this.#model = model;
        this.#index = index;
        this.#copy = null;
    }

    doTransaction() {
        if (this.#copy === null) {
            const original = this.#model.getCurrentList()?.getItemAt(this.#index);
            if (!original) return;
            this.#copy = original.clone();
        }
        this.#model.addItemToCurrentList(this.#copy, this.#index + 1);
    }

    undoTransaction() {
        this.#model.removeItemFromCurrentList(this.#index + 1);
    }

    toString() {
        return `DuplicateItem_Transaction(index ${this.#index})`;
    }
}
