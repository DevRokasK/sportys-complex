import { observable } from 'mobx';

import { BaseItem } from './BaseItem';

export interface IReview {
    id: number;
    name: string;
    comment: string;
    score: number;
    date: Date;
    userId: number;
    roomId: number;
}

export class Review extends BaseItem implements IReview {
    @observable public id: number;
    @observable public name: string;
    @observable public comment: string;
    @observable public score: number;
    @observable public date: Date;
    @observable public dateString: string;
    @observable public userId: number;
    @observable public roomId: number;

    public constructor(item: IReview) {
        super();
        this.id = item.id;
        this.name = item.name;
        this.comment = item.comment;
        this.score = item.score;
        this.date = new Date(item.date);
        this.userId = item.userId;
        this.roomId = item.roomId;
        this.dateString = this.date.getFullYear() + "-" + (this.date.getMonth() + 1) + "-" + this.date.getDate();
    }
}