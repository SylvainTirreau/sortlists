import {elements as elementsComputeList} from "./dom";
import {createButton, createDiv, createParagraph} from "../commons/dom";
import {getAllPairs, getPairKey, toTime, range} from "../commons/utils";
import {loadTexts} from "../lang/main";

export class Main {
    list: { [index: string]: string };
    questionStep: number;
    questionIter: number;
    couplesToCompute: any[];
    pairsComputed: { [index: string]: boolean };
    pairSequences: [string, string][];
    timeleft: string;
    allPairs: string[];
    results: { [index: string]: number };
    loosers: string[];
    estimatedSeconds: number;
    startDate: any;
    firstComputing: boolean;

    constructor(list: {}) {
        this.list = list;
        this.pairsComputed = {};
        this.couplesToCompute = [];
        this.pairSequences = [];
        this.allPairs = [];
        this.questionStep = 1;
        this.questionIter = 1;
        this.results = {};
        this.loosers = [];
        this.estimatedSeconds = 0;
        this.firstComputing = true;
        elementsComputeList.timeLeft.innerHTML = "";
    }

    launch = () => {
        this.generateAllPairs();
        this.initQuestions();
    }

    generateAllPairs() {
        let combinations = getAllPairs(Object.keys(this.list));
        for (let pair of combinations) {
            this.allPairs.push(pair.join('_'));
        }
    }

    /**
     * Une paire est "calculée" quand elle est résolue : soit par une réponse directe,
     * soit par transitivité. La clé est canonique (voir getPairKey) : une paire n'a
     * qu'une seule entrée, quel que soit le sens dans lequel elle a été résolue.
     */
    isPairComputed = (first: string, second: string) => {
        return this.pairsComputed[getPairKey(first, second)] === true;
    }

    markPairComputed = (first: string, second: string) => {
        this.pairsComputed[getPairKey(first, second)] = true;
    }

    getPairsComputedCount = () => {
        return Object.keys(this.pairsComputed).length;
    }

    computeCouples = () => {
        this.couplesToCompute = [];
        let firstNumber = this.questionStep;
        let secondNumber = this.questionStep + this.questionIter;
        for (let number of range(this.questionStep, Object.keys(this.list).length, this.questionIter)) {
            let couple: any[] = [firstNumber, secondNumber];
            if (!this.isPairComputed(couple[0], couple[1]) && secondNumber <= Object.keys(this.list).length) this.couplesToCompute.push(couple);
            firstNumber = secondNumber;
            secondNumber = secondNumber + this.questionIter;
        }
        this.questionIter += 1;
        if (this.couplesToCompute.length == 0) {
            this.generateCouples();
        }
    }

    generateCouples = () => {
        if (this.questionStep + this.questionIter <= Object.keys(this.list).length) {
            this.computeCouples();
        } else {
            if (this.questionStep != Object.keys(this.list).length - 1) {
                this.questionStep += 1;
                this.questionIter = 1;
                this.computeCouples();
            }
        }
    }

    initProgressBar = () => {
        (<HTMLProgressElement>elementsComputeList.progressBar).max = this.allPairs.length;
    }

    setProgressValue = (last: boolean = false) => {
        if (last) {
            (<HTMLProgressElement>elementsComputeList.progressBar).value = this.allPairs.length;
        } else {
            (<HTMLProgressElement>elementsComputeList.progressBar).value = this.getPairsComputedCount();
        }
    }

    initQuestions = () => {
        let generateCouples = new Promise((resolve, reject) => {
            this.generateCouples();
            resolve("Couples generated.");
            reject("Couples not generated.");
        })

        generateCouples
            .then(() => {
                this.initProgressBar();
            })
            .then(() => {
                this.writeButtons();
            })
    }

    writeButtons = () => {
        elementsComputeList.combinations.innerHTML = "";
        if (this.couplesToCompute.length > 0) {
            let i = 1;
            for (let couple of this.couplesToCompute) {
                let showHiddenClass: string;
                (i == 1) ? showHiddenClass = 'show' : showHiddenClass = 'hidden';
                let wrapperId = "btn-wrapper-" + i.toString();
                let coupleId = couple.join('_');
                let wrapper = createDiv(wrapperId, ["btn-wrapper", "d-flex", "flex-column", showHiddenClass]);
                let wrapperBtn1 = createDiv(null, ["d-flex", "justify-content-center"]);
                let wrapperBtn2 = createDiv(null, ["d-flex", "justify-content-center"]);
                let btn1 = createButton(null, ['btn', 'btn-primary', 'btn1'], null, {
                    "id": couple[0],
                    "couple": coupleId,
                    "iter": i.toString()
                }, null, null, this.list[couple[0]]);
                let btn2 = createButton(null, ['btn', 'btn-primary', 'btn2'], null, {
                    "id": couple[1],
                    "couple": coupleId,
                    "iter": i.toString()
                }, null, null, this.list[couple[1]]);

                btn1.addEventListener('click', () => {
                    this.computeChoiceAndLoadNext(btn1);
                })

                btn2.addEventListener('click', () => {
                    this.computeChoiceAndLoadNext(btn2);
                })

                wrapperBtn1.appendChild(btn1);
                wrapperBtn2.appendChild(btn2);
                wrapper.appendChild(wrapperBtn1);
                wrapper.appendChild(wrapperBtn2);
                elementsComputeList.combinations.appendChild(wrapper);
                i += 1;
            }
        } else {
            let pairsLeft = this.allPairs.length - this.getPairsComputedCount();
            if (pairsLeft == 0) {
                this.computePriorities();
            } else {
                console.error("Il ne devrait pas rester des paires non calculées. Or, il en reste", pairsLeft);
            }
        }
    }

    computeAndWriteTimeLeft = () => {
        let computeTimeLeft = new Promise((resolve, reject) => {
            this.computeTimeLeft();
            resolve("Couples generated.");
            reject("Couples not generated.");
        })

        computeTimeLeft.then(() => {
            this.writeTimeLeft();
        })
    }

    computeTimeLeft = () => {
        let couplesLeftSize = this.allPairs.length - this.getPairsComputedCount();
        let seconds = couplesLeftSize * 5;
        if (this.firstComputing) {
            this.startDate = new Date();
            this.estimatedSeconds = seconds;
            this.firstComputing = false;
        }
        this.timeleft = toTime(seconds);
    }

    writeTimeLeft = (last: boolean = false) => {
        let writeTimeLeft = new Promise((resolve, reject) => {
            if (last) {
                let endDate: any = new Date();
                let timeDifference = endDate - this.startDate;
                timeDifference /= 1000
                elementsComputeList.timeLeft.innerHTML = "<span id='i18n-real-time' class='prtz-i18n' style='font-weight: bold'></span><span> : " + toTime(Math.round(timeDifference)) + "</span><br>";
                elementsComputeList.timeLeft.innerHTML += "<span id='i18n-estimated-time' class='prtz-i18n' style='font-weight: bold'></span><span> : " + toTime(this.estimatedSeconds) + "</span>";
            } else {
                elementsComputeList.timeLeft.innerHTML = "<span id='i18n-time-left' class='prtz-i18n' style='font-weight: bold'></span><span> : " + this.timeleft + "</span>";
            }
            resolve("Time left written.");
            reject("Time left not written.");
        })

        writeTimeLeft
            .then(() => {
                loadTexts();
            })

    }

    computeChoiceAndLoadNext = (btn: any) => {
        let recordChoice = new Promise((resolve, reject) => {
            let couple = btn.dataset.couple.split('_');
            this.recordChoice(couple[0], couple[1], btn.dataset.id);
            resolve("Couples generated.");
            reject("Couples not generated.");
        })

        recordChoice
            .then(() => {
                this.applyTransitivity();
            })
            .then(() => {
                return this.showNextUnresolvedCouple(parseInt(btn.dataset.iter));
            })
            .then((hasNext: boolean) => {
                if (hasNext) {
                    this.setProgressValue();
                    this.computeAndWriteTimeLeft();
                }
            })
    }

    /**
     * Enregistre la réponse directe. Si la paire a déjà été résolue entre-temps
     * (bouton obsolète : la transitivité a déduit la réponse depuis les réponses
     * précédentes), la réponse est ignorée : une paire n'est résolue qu'une fois.
     */
    recordChoice = (first: string, second: string, winner: string) => {
        if (this.isPairComputed(first, second)) return;
        (first == winner) ? this.pairSequences.push([first, second]) : this.pairSequences.push([second, first]);
        this.markPairComputed(first, second);
    }

    /**
     * Passe au prochain couple du lot dont la réponse n'est pas déjà déduite par
     * transitivité : une question déjà déduite n'est jamais posée. Les questions
     * suivantes résolues entre-temps sont aussi sautées. Retourne false quand le
     * lot est épuisé.
     */
    showNextUnresolvedCouple = (currentIter: number) => {
        let currentElement = document.getElementById("btn-wrapper-" + currentIter.toString());
        currentElement.classList.remove('show');
        currentElement.classList.add('hidden');
        for (let i = currentIter + 1; i <= this.couplesToCompute.length; i++) {
            let couple = this.couplesToCompute[i - 1];
            if (!this.isPairComputed(couple[0], couple[1])) {
                let nextElement = document.getElementById("btn-wrapper-" + i.toString());
                nextElement.classList.remove('hidden');
                nextElement.classList.add('show');
                return true;
            }
        }
        this.computeAndLoadNextStep();
        return false;
    }

    computeAndLoadNextStep = () => {
        this.initQuestions();
    }

    /**
     * Une transitivité est applicable s'il existe X > M et M > Y dont la paire
     * X/Y n'est pas encore résolue.
     */
    hasTransitivity = () => {
        for (let currentSequence of this.pairSequences) {
            for (let sequence of this.pairSequences) {
                if (sequence != currentSequence && currentSequence[1] == sequence[0] && !this.isPairComputed(currentSequence[0], sequence[1])) {
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * Si X > M et M > Y, alors X > Y : on marque la paire comme résolue et on
     * ajoute la flèche déduite. La déduction n'est jamais appliquée à une paire
     * déjà résolue : la réponse directe (ou une déduction antérieure) prime sur
     * la déduction. C'est ce qui garantit qu'une paire n'a jamais deux flèches
     * contradictoires, donc que le classement final reste un ordre total et que
     * les scores finaux ne peuvent pas être identiques.
     */
    computeTransitiveElements = (currentSequence: string[]) => {
        for (let sequence of this.pairSequences) {
            if (sequence != currentSequence && currentSequence[1] == sequence[0]) {
                let first = currentSequence[0];
                let last = sequence[1];
                if (!this.isPairComputed(first, last)) {
                    this.markPairComputed(first, last);
                    this.pairSequences.push([first, last]);
                }
            }
        }
    }

    applyTransitivity = () => {
        if (this.hasTransitivity()) {
            let sequencesCopy = this.pairSequences.slice();
            for (let sequence of sequencesCopy) {
                this.computeTransitiveElements(sequence);
            }
            this.applyTransitivity();
        }
    }

    computePriorities = () => {
        let sortResults = new Promise((resolve, reject) => {
            this.sortResults();
            resolve("Results sorted.");
            reject("Results not sorted.");
        })

        sortResults
            .then(() => {
                this.getLoosers();
            })
            .then(() => {
                this.comfortLooser();
            })
            .then(() => {
                if (this.hasDuplicate()) {
                    // Filet de sécurité : avec des paires sans contradiction, cela ne doit jamais arriver.
                    console.warn("Des éléments ont un score identique, l'ordre d'affichage des égalités est arbitraire.");
                }
                this.writeResults();
            })
    }

    hasDuplicate = () => {
        let score: number[] = [];
        for (let result in this.results) {
            if (score.indexOf(this.results[result]) == -1) {
                score.push(this.results[result]);
            } else {
                return true;
            }
        }
        return false;
    }

    sortResults = () => {
        for (let pairSequence of this.pairSequences) {
            if (Object.keys(this.results).indexOf(pairSequence[0]) == -1) {
                this.results[pairSequence[0]] = 1;
            } else {
                this.results[pairSequence[0]] += 1;
            }
        }
    }

    writeResults = () => {
        let sortedResults = Object.entries(this.results).sort((a, b) => b[1] - a[1]);
        let i = 1;
        elementsComputeList.combinations.innerHTML = "";
        for (let element of sortedResults) {
            let p = createParagraph(null, null, null, null, null, i.toString() + " - " + this.list[element[0].toString()]);
            elementsComputeList.combinations.appendChild(p);
            i += 1;
        }
        this.setProgressValue(true);
        this.writeTimeLeft(true);
        elementsComputeList.computeListTip.classList.add('hide-element');
        elementsComputeList.computeListResult.classList.remove('hide-element');
    }

    comfortLooser = () => {
        if (this.loosers.length > 0) {
            for (let looser of this.loosers) {
                this.results[looser] = 0;
            }
        }
    }

    getLoosers = () => {
        if (Object.keys(this.list).length > Object.keys(this.results).length) {
            for (let key in this.list) {
                if (Object.keys(this.results).indexOf(key) == -1) this.loosers.push(key);
            }
        }
    }

}