/**
 * ItemCardPrototype.js
 *
 * Stamps out the cards inside an open list, one per item. Each card shows the
 * item's description and the date it was entered, plus a duplicate button on the
 * right.
 *
 * These cards are draggable, and each is stamped with the index it currently
 * occupies, which is what the drag and drop code in ListView works from.
 *
 * ---------------------------------------------------------------------------
 * YOU HAVE TO WRITE initializeClone. The <template> in index.html is the shape
 * of a card and carries no text at all, so until this method fills one in, every
 * item card is drawn blank — and, because the index is stamped onto the element
 * here, neither the buttons on a card nor dragging it will work.
 *
 * ListCardPrototype, beside this file, is the finished version of the same idea
 * for the cards on the home screen. Read it first.
 * ---------------------------------------------------------------------------
 */
import { CardPrototype } from './CardPrototype.js';
import { DateUtil } from '../../common/DateUtil.js';

export class ItemCardPrototype extends CardPrototype {
    /** the id of this card's <template> in index.html */
    static TEMPLATE_ID = 'item-card-template';

    /**
     * Note firstElementChild rather than firstChild: indenting the markup nicely
     * leaves a text node in front of the card. Called once, so a missing template
     * would fail immediately and obviously.
     *
     * @return {HTMLElement} a blank item card, cloned out of index.html
     */
    buildPrototypeElement() {
        const template = document.getElementById(ItemCardPrototype.TEMPLATE_ID);
        return template.content.firstElementChild.cloneNode(true);
    }

    /**
     * Pours one item's data into a fresh copy of the blank card.
     *
     * @param {HTMLElement} element a fresh clone of the blank card
     * @param {ListItem} item the item this card stands for
     * @param {number} index where that item currently sits in the list
     */
    initializeClone(element, item, index) {
        element.dataset.itemId = item.id; 
        element.dataset.index = String(index);
        element.setAttribute('aria-label', `Open the item  ${item.description}`); // gives card label that describes what it does

        CardPrototype.requirePart(element, '.item-description').textContent = item.description;
        CardPrototype.requirePart(element, '.item-date.item-date-entered').textContent = DateUtil.format(item.dateEntered);
        CardPrototype.requirePart(element, '.item-target-date').textContent = DateUtil.format(item.targetDate);
        CardPrototype.requirePart(element, '.priority-pill').textContent = item.priority; 

        // changes card appearance if item has been completed 
        if (item.completed === true) { 
            element.setAttribute('aria-label', `Open the completed item ${item.description}`);
            CardPrototype.requirePart(element, '.item-completed-mark').textContent = "✔";
            element.classList.add("item-completed");
            element.classList.add(".item-card.item-completed");
        } 

        //add priority class to card and to pill 
        if (item.priority === "High") { 
            element.classList.add("side-priority-high"); 
            CardPrototype.requirePart(element, '.priority-pill').classList.add("priority-high"); //finds priority part of item card, classList from lec 
        } else if (item.priority === "Medium") { 
            element.classList.add("side-priority-medium"); 
            CardPrototype.requirePart(element, '.priority-pill').classList.add("priority-medium"); 
        } else { 
            element.classList.add("side-priority-low"); 
            CardPrototype.requirePart(element, '.priority-pill').classList.add("priority-low"); 
        }

        let duplicateButton = CardPrototype.requirePart(element, '[data-action="duplicate-item"]'); 
        duplicateButton.setAttribute('aria-label', `Duplicate ${item.description}`);

        let deleteButton = CardPrototype.requirePart(element, '[data-action="delete-item"]'); 
        deleteButton.setAttribute('aria-label', `Delete ${item.description}`);
    }
}
