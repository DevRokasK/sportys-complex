import { observable } from "mobx";
import { BaseItem } from "./BaseItem";

export class Review extends BaseItem {
    @observable public id: number;
    @observable public name: string;
    @observable public comment: string;
    @observable public score: number;
    @observable public date: Date;

    public constructor(data: any) {
        super();
        this.id = data.id;
        this.name = data.name;
        this.comment = data.comment;
        this.score = data.score;
        this.date = data.date;
    }
}