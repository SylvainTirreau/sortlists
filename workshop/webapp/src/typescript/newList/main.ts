import {elements as elementsNewList} from "./dom";
import {Main as computeList} from "../computeList/main";
import {showScreen} from "../commons/utils";

/**
 * Les écouteurs sont enregistrés une seule fois : la classe est instanciée à
 * chaque clic sur "nouvelle liste" et un ré-enregistrement cumulait les
 * gestionnaires (le dblclick s'auto-annulait dès la deuxième ouverture).
 */
let listenersRegistered = false;

export class Main {

    constructor() {
        this.resetNewList();
        if (!listenersRegistered) {
            this.eventListenerTextarea();
            this.eventListenerCancelBtn();
            listenersRegistered = true;
        }
    }

    /**
     * Remet la zone de saisie dans son état initial (comme dans le HTML :
     * inactive, lecture seule, bouton de calcul désactivé).
     */
    resetNewList = () => {
        (<HTMLTextAreaElement>elementsNewList.newList).value = "";
        (<HTMLTextAreaElement>elementsNewList.newList).readOnly = true;
        elementsNewList.newList.classList.add('inactive');
        (<HTMLButtonElement>elementsNewList.btnComputeList).disabled = true;
    }

    eventListenerCancelBtn = () => {
        elementsNewList.btnCancelNewList.addEventListener('click', (event) => {
            showScreen('home')
        })
    }

    eventListenerOutsideTextarea = (event: any) => {
        if (!elementsNewList.newList.contains(event.target)) {
            this.disableTextarea();
        }
    }

    disableTextarea = () => {
        elementsNewList.newList.classList.add('inactive');
        elementsNewList.newList.blur();
        (<HTMLTextAreaElement>elementsNewList.newList).readOnly = true;
        window.removeEventListener('click', this.eventListenerOutsideTextarea);
    }

    eventListenerTextarea = () => {
        elementsNewList.newList.addEventListener('dblclick', (event) => {
            if (elementsNewList.newList.classList.contains('inactive')) {
                elementsNewList.newList.classList.remove('inactive');
                (<HTMLTextAreaElement>elementsNewList.newList).readOnly = false;
                window.addEventListener('click', this.eventListenerOutsideTextarea);
            } else {
                this.disableTextarea();
            }
        })
        elementsNewList.newList.addEventListener('input', (event) => {
            let lineBreak;
            let emptyLine = false;
            let value = (<HTMLTextAreaElement>elementsNewList.newList).value;
            let lines = value.split('\n');
            for (let item of lines) {
                if (item == "") emptyLine = true;
            }
            (value.indexOf('\n') != -1) ? lineBreak = true : lineBreak = false;

            if (lineBreak && !emptyLine && lines.length >= 3) {
                (<HTMLButtonElement>elementsNewList.btnComputeList).disabled = false;
                (<HTMLButtonElement>elementsNewList.btnComputeList).addEventListener('click', this.eventListenerComputeBtn);
            } else {
                (<HTMLButtonElement>elementsNewList.btnComputeList).disabled = true;
                (<HTMLButtonElement>elementsNewList.btnComputeList).removeEventListener('click', this.eventListenerComputeBtn);
            }

        })
    }

    buildList = () => {
        if ((<HTMLTextAreaElement>elementsNewList.newList).value.indexOf('\n') != -1) {
            let listArray = (<HTMLTextAreaElement>elementsNewList.newList).value.split('\n');
            let result: { [index: string]: string } = {};
            let i = 1;
            for (let item of listArray) {
                if (item != "") {
                    result[i.toString()] = item;
                    i += 1;
                }
            }
            return result;
        } else {
            console.error("Il n'y a pas de saut de ligne détecté !")
            return null;
        }
    }

    eventListenerComputeBtn = (event: any) => {
        showScreen('compute-list');
        let list: { [index: string]: string };

        let buildList = new Promise((resolve, reject) => {
            list = this.buildList();
            resolve("List built.");
            reject("List not built.");
        })

        buildList.then(() => {
            let cl = new computeList(list);
            cl.launch();
        })
    }
}