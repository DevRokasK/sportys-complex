import { observable } from 'mobx';

import { BaseItem } from './BaseItem';

export interface IReview {
    id: number;
    name: string;
    comment: string;
    score: number;
    date: Date;
}

export class Review extends BaseItem implements IReview {
    @observable public id: number;
    @observable public name: string;
    @observable public comment: string;
    @observable public score: number;
    @observable public date: Date;

    public constructor(item: IReview) {
        super();
        this.id = item.id;
        this.name = item.name;
        this.comment = item.comment;
        this.score = item.score;
        this.date = item.date;
    }
}