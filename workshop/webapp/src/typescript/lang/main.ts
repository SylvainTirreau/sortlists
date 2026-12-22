import {texts as textsFr} from "./translations/fr";
import {texts as textsEn} from "./translations/en";
import {texts as textsEs} from "./translations/es";

export const localesMapping: {[index:string]: any} = {
    'fr': textsFr,
    'en': textsEn,
    'es': textsEs
}

/*
 * Langue courante : cookie « language » du portail (posé par le
 * sélecteur de la barre de navigation, partagé par toutes les applis
 * du domaine outils.tirreau.fr), puis langue du navigateur, puis
 * français. L'ancien sélecteur de l'en-tête a disparu au profit de
 * celui du portail (SDK /static/portal/portal.js).
 */
export const currentLanguage = (): string => {
    const cookie = document.cookie.match(/(?:^|;\s*)language=([^;]+)/);
    const fromCookie = cookie ? decodeURIComponent(cookie[1]) : null;
    if (fromCookie && localesMapping[fromCookie] !== undefined) {
        return fromCookie;
    }
    const browser = (navigator.language || "fr").slice(0, 2);
    return localesMapping[browser] !== undefined ? browser : "fr";
}

export const setPageLanguage = (lang: string = currentLanguage()) => {
    document.documentElement.lang = lang;
}

export const loadTexts = (lang: string = currentLanguage()) => {
    let elements = document.getElementsByClassName('prtz-i18n');
    Array.from(elements).forEach(function (element) {
        element.innerHTML = localesMapping[lang][element.id.split('i18n-')[1]];
    });
}
