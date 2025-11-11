export class Player {
    name: string;
    deck?: Card[];
    session: number;
    life: number;

    constructor(name: string, deck: Card[], session: number, life: number){
        this.name = name
        this.deck = deck
        this.life = life
        this.session = session
    }
}

export class Card {
    name: string;

    constructor(name:string){
        this.name = name
    }
}