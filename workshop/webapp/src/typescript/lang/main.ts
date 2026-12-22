import {texts as textsFr} from "./translations/fr";
import {texts as textsEn} from "./translations/en";
import {texts as textsEs} from "./translations/es";

export const localesMapping: {[index:string]: any} = {
    'fr': textsFr,
    'en': textsEn,
    'es': textsEs
}

/*
 * Langue courante, de la plus fiable à la moins fiable :
 * 1. le cookie « language » du portail (posé par le sélecteur de la
 *    barre de navigation, partagé par toutes les applis du domaine
 *    outils.tirreau.fr) : le choix explicite du visiteur gagne ;
 * 2. la langue déclarée par la page (attribut data-lang de <html>) :
 *    les copies par langue de l'appli (/prioritizer/, /prioritizer/en/,
 *    /prioritizer/es/) désignent leur langue aux crawlers, qui n'ont
 *    pas de cookie ;
 * 3. la langue du navigateur ;
 * 4. le français.
 */
export const currentLanguage = (): string => {
    const cookie = document.cookie.match(/(?:^|;\s*)language=([^;]+)/);
    const fromCookie = cookie ? decodeURIComponent(cookie[1]) : null;
    if (fromCookie && localesMapping[fromCookie] !== undefined) {
        return fromCookie;
    }
    const page = document.documentElement.dataset.lang;
    if (page && localesMapping[page] !== undefined) {
        return page;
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
    // Le bouton d'aide du bandeau ne porte pas de span prtz-i18n : son
    // libellé d'accessibilité suit la langue courante.
    const helpButton = document.getElementById('btn-help');
    if (helpButton) {
        helpButton.setAttribute('aria-label', localesMapping[lang]['help']);
    }
}
