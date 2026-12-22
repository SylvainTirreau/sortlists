import {Main as Header} from "./typescript/header/main";
import {Main as Footer} from "./typescript/footer/main";
import {Main as Home} from "./typescript/home/main";
import {Main as Changelog} from "./typescript/changelog/main";
import {Main as Contact} from "./typescript/contact/main";
import {Main as Help} from "./typescript/help/main";
import {loadTexts, setPageLanguage} from "./typescript/lang/main";

window.addEventListener("DOMContentLoaded", (event) => {
    let app = new Main();
    app.start();
});

interface Navigator {
  userLanguage?: string;
  browserLanguage?: string;
  languages: readonly string[];
  language: string;
}

const navigator: Navigator = window.navigator;

class Main {
    home: any;
    changelog: any;
    contact: any;
    help: any;
    header: any;
    footer: any;

    constructor() {
        this.header = new Header();
        this.footer = new Footer();
        this.home = new Home();
        this.changelog = new Changelog();
        this.contact = new Contact();
        this.help = new Help();
    }

    start() {
        // La langue vient du cookie du portail, puis du navigateur,
        // puis du français : logique centralisée dans lang/main.ts.
        setPageLanguage();
        loadTexts();
    }
}
