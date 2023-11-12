import { computed, makeObservable, observable } from "mobx";
import { BaseItem } from "../models/BaseItem";
import { RootStore } from "./RootStore";
import { Review } from "../models/Review";

export class ReviewStore extends BaseItem {
    public rootStore: RootStore;
    @observable public reviews: Review[] = [];

    public constructor(rootStore: RootStore) {
        super();
        makeObservable(this);
        this.rootStore = rootStore;
    }

    @computed
    public get score(): number {
        return (this.reviews.reduce((sum, review) => sum + review.score, 0) / this.reviews.length);
    }
}