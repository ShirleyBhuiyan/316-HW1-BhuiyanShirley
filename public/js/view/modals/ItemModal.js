/**
 * ItemModal.js
 *
 * The modal that pops up on top of a list for viewing and editing one item. It
 * carries a labelled control for each of an item's fields, Next for walking the
 * list without closing the box, and OK and Cancel.
 *
 * This modal changes nothing. It reads an item's values in, hands the values the
 * user typed back out as an ITEM_MODAL_COMMIT event, and lets the controller
 * decide whether that becomes an edit transaction or nothing at all because the
 * user changed their mind.
 *
 * Next commits first and then moves, which is what makes it useful: a user can
 * open the first item, fix a typo, press Next, fix the next one, and every one of
 * those fixes lands on the undo stack as its own transaction.
 */
import { Modal } from './Modal.js';
import { EventTypes } from '../../common/EventTypes.js';
import { DateUtil } from '../../common/DateUtil.js';

export class ItemModal extends Modal {
    #heading;
    #form;
    #descriptionInput;
    #dateEnteredInput;
    #nextButton;
    #previousButton;
    #cancelButton;
    #okButton;
    #targetDateInput;
    #priorityInput;
    #checkboxInput;

    // which item the modal is currently being used for
    #index;
    #itemCount;

    constructor() {
        super('item-modal');

        this.#heading = document.getElementById('item-modal-heading');
        this.#form = document.getElementById('item-modal-form');
        this.#descriptionInput = document.getElementById('item-description-input');
        this.#dateEnteredInput = document.getElementById('item-date-entered-input');
        this.#nextButton = document.getElementById('item-next-button');
        this.#cancelButton = document.getElementById('item-cancel-button');
        this.#okButton = document.getElementById('item-ok-button');
        this.#previousButton = document.getElementById('item-previous-button'); 
        this.#targetDateInput = document.getElementById('item-target-date-input');
        this.#checkboxInput = document.getElementById('item-completed-checkbox');
        this.#priorityInput = document.getElementById("item-priority-select"); 

        this.#index = -1;
        this.#itemCount = 0;

        this.#wireEventHandlers();
    }

    // -------------------------------------------------------------------------
    // opening
    // -------------------------------------------------------------------------

    /**
     * Opens the modal on one existing item.
     *
     * @param {WolfieList} list the list that item belongs to
     * @param {number} index which item
     */
    openForItem(list, index) {
        const item = list?.getItemAt(index);
        if (!item) return;

        this.#index = index;
        this.#itemCount = list.size();

        this.#heading.textContent = `Item ${index + 1} of ${list.size()}`;
        this.#okButton.textContent = 'OK';
        this.#loadValues(item.getValues());
        this.#updateNavigationButtons();
        this.show();
    }

    /**
     * Opens the modal for a new item that is being added 
     *
     * @param {WolfieList} list the list that item belongs to
     * @param {number} index which item
     */
    openForNewItem() {
        this.#heading.textContent = 'New Item';
        this.#okButton.textContent = 'Add';
        this.#previousButton.disabled = true; 
        this.#nextButton.disabled = true; 
        
        // default values when user tries to make new item 
        this.#descriptionInput.value = '';
        this.#dateEnteredInput.value = DateUtil.today();
        this.#priorityInput.value = "Low"; // returns low if priority value is null 
        this.#targetDateInput.value = ''; // returns no date if target value is null 
        this.#checkboxInput.checked = false; // returns false if completed value is null 
        
        this.show();
        this.#index = -1; // item always goes at the end of the list, otherwise index from clicking on another item would save and new added item would go under it 
    }

    /**
     * The description is the field the user actually came here to type in, so
     * that is where focus belongs, not on whatever control happens to come first.
     */
    focusFirstControl() {
        this.#descriptionInput.focus();
        this.#descriptionInput.select();
    }

    /**
     * Escape means cancel, exactly like the Cancel button.
     */
    requestCancel() {
        this.notifyObservers(EventTypes.ITEM_MODAL_CANCELLED, {});
        this.hide();
    }

    // -------------------------------------------------------------------------
    // wiring
    // -------------------------------------------------------------------------

    #wireEventHandlers() {
        this.#okButton.addEventListener('click', () => this.#commit('close'));
        this.#cancelButton.addEventListener('click', () => this.requestCancel());
        this.#nextButton.addEventListener('click', () => this.#commit('next'));
        this.#previousButton.addEventListener('click', () => this.#commit('previous'));

        // pressing Enter anywhere in the form is the same as pressing OK.
        // preventDefault also stops the browser from submitting the form itself.
        this.#form.addEventListener('keydown', (domEvent) => {
            if (domEvent.key !== 'Enter') return;
            domEvent.preventDefault();
            this.#commit('close');
        });
        this.#form.addEventListener('submit', (domEvent) => domEvent.preventDefault());
    }

    // -------------------------------------------------------------------------
    // reading and writing the controls
    // -------------------------------------------------------------------------

    /**
     * @param {Object} values description, dateEntered
     */
    #loadValues(values) {
        this.#descriptionInput.value = values.description ?? '';
        this.#dateEnteredInput.value = values.dateEntered ?? DateUtil.today();
        this.#priorityInput.value = values.priority ?? "Low"; // returns low if priority value is null 
        this.#targetDateInput.value = values.targetDate ?? ''; // returns no date if target value is null 
        this.#checkboxInput.checked = values.completed ?? false; // returns false if completed value is null 
    }   

    /**
     * @return {Object} whatever the user has typed, cleaned up
     */
    #collectValues() {
        let targetDate = this.#targetDateInput.value.trim(); 
        if (targetDate === '') { 
            targetDate = null; 
        }

        return {
            description: this.#descriptionInput.value.trim(),
            targetDate: targetDate, 
            dateEntered: this.#dateEnteredInput.value || DateUtil.today(),
            priority: this.#priorityInput.value, 
            completed: this.#checkboxInput.checked //checked is alreaday built in property 
        };
    }

    /**
     * Next is meaningless on the last item.
     */
    #updateNavigationButtons() {
        this.#nextButton.disabled = this.#index >= this.#itemCount - 1;
        this.#previousButton.disabled = this.#index <= 0;
    }

    /**
     * Validates, then announces what the user wants done.
     *
     * @param {string} then what to do afterwards, one of close, next
     */
    #commit(then) {
        const values = this.#collectValues();

        if (values.description === '') {
            this.notifyObservers(EventTypes.ITEM_MODAL_INVALID, {
                title: 'A Description Is Required',
                message: 'Every item needs a description.'
            });
            return;
        }

        this.notifyObservers(EventTypes.ITEM_MODAL_COMMIT, {
            index: this.#index,
            values,
            then
        });
    }
}
