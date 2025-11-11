export class Player {
    name: string;
    deck?: Card[];
    session: number;
    life: number;
    main: boolean;

    constructor(name: string, deck: Card[], session: number, life: number, main: boolean){
        this.name = name
        this.deck = deck
        this.life = life
        this.session = session
        this.main = main
    }
}

export class Card {
    name: string;

    constructor(name:string){
        this.name = name
    }
}