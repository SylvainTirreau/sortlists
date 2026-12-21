import {elements as elementsHeader} from "../header/dom";

/**
 * Toutes les paires possibles de la liste, chaque paire une seule fois :
 * x avant y dans l'ordre de la liste, jamais y_x en plus de x_y.
 */
export const getAllPairs = (array: string[]): [string, string][] => {
    let pairs: [string, string][] = [];
    for (let i = 0; i < array.length; i++) {
        for (let j = i + 1; j < array.length; j++) {
            pairs.push([array[i], array[j]]);
        }
    }
    return pairs;
}

/**
 * Clé canonique d'une paire d'éléments (identifiants numériques) : toujours
 * orientée "plus petit_plus grand", pour qu'une paire n'ait qu'une seule clé
 * quel que soit le sens dans lequel elle a été résolue.
 */
export const getPairKey = (first: string, second: string) => {
    return (parseInt(first, 10) < parseInt(second, 10)) ? first + "_" + second : second + "_" + first;
}

export const toTime = (seconds: any) => {
    let date = new Date(null);
    date.setSeconds(seconds);
    let result = date.toISOString().substring(11, 19).split(':');
    return result[0] + 'h ' + result[1] + "mn " + result[2] + "s";
}

export function* range(start: number = 0, end: number = null, step: number = 1) {
    if (end == null) {
        end = start;
        start = 0;
    }

    for (let i = start; i < end; i += step) {
        yield i;
    }
}

export const showScreen = (screen: string) => {
    let screens = document.querySelectorAll('*[id^="screen-"]');
    screens.forEach((element) => {
        if ("screen-" + screen == element.id) {
            if (element.classList.contains('hide-element')) element.classList.remove('hide-element');
        } else {
            if (!element.classList.contains('hide-element')) element.classList.add('hide-element');
        }
    })
    elementsHeader.siteName.dataset.current = screen;
}

export const sendEmail = (token:string) => {
            let address = atob(token);
            window.location.href = "mailto:" + address;
        }