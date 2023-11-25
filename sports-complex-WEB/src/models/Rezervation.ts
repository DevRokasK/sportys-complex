import { observable } from 'mobx';

import { BaseItem } from './BaseItem';
import { Review } from './Review';

export interface IRezervation {
    id: number;
    name: string;
    start: Date;
    end: Date;
    peopleCount: number;
    price: number;
    state: RezervationState;
    review: Review;
}

export enum RezervationState {
    new = 1,
    confirmed = 2,
    finished = 3,
    canceled = 4,
    failed = 5,
}

export class Rezervation extends BaseItem implements IRezervation {
    @observable public id: number;
    @observable public name: string;
    @observable public start: Date;
    @observable public end: Date;
    @observable public peopleCount: number;
    @observable public price: number;
    @observable public state: RezervationState;
    @observable public review: Review;

    public constructor(item: IRezervation) {
        super();

        this.id = item.id;
        this.name = item.name;
        this.start = item.start;
        this.end = item.end;
        this.peopleCount = item.peopleCount;
        this.price = item.price;
        this.state = item.state;
        this.review = item.review;
    }
}