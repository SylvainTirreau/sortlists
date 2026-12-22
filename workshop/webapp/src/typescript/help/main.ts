import {elements as elementsHelp} from "./dom";
import {showScreen} from "../commons/utils";

export class Main {
    constructor() {
        this.eventListenerCloseBtn();
    }

    eventListenerCloseBtn = () => {
        elementsHelp.helpClose.addEventListener('click', ()=> {
            showScreen('home');
        })
    }
}
