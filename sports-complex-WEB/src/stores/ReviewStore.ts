import { makeObservable, observable, runInAction } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import { Review } from '../models/Review';
import { RootStore } from './RootStore';

export class ReviewStore extends BaseItem {
    public rootStore: RootStore;
    @observable public reviews: Review[] = [];
    @observable public newReview: Review = null;

    public constructor(rootStore: RootStore) {
        super();
        makeObservable(this);
        this.rootStore = rootStore;

        this.init();
    }

    public get score(): number {
        return (this.reviews.reduce((sum, review) => sum + review.score, 0) / this.reviews.length);
    }

    private init() {
        this.startLoading();
        this.reviews = [];

        let review = new Review({
            id: 1, name: "Atsiliepimas1", comment: "labai patiko", score: 10, date: new Date()
        });
        let review2 = new Review({
            id: 2, name: "Atsiliepimas2", comment: "labai nepatiko", score: 2, date: new Date()
        });
        let review3 = new Review({
            id: 3, name: "Atsiliepimas3", comment: "visai nieko", score: 6, date: new Date()
        });

        for (let i = 0; i < 6; i++) {
            var random_boolean = Math.random();
            if (random_boolean < 0.34) {
                this.reviews.push(review);
            } else if (random_boolean >= 0.34 && random_boolean < 0.67) {
                this.reviews.push(review2);
            } else {
                this.reviews.push(review3);
            }
        }

        this.endLoading();
    }

    public addReview(newReview: Review) {
        this.reviews.push(newReview);
    }

    public deleteReview(id: number) {
        const reviewId = this.reviews[id].id;
        runInAction(() => {
            this.reviews.splice(id, 1);
        });
    }
}