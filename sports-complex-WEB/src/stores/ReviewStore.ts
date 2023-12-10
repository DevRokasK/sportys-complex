import { makeObservable, observable, runInAction } from 'mobx';
import axios from 'axios';

import { BaseItem } from '../models/BaseItem';
import { Review } from '../models/Review';
import { RootStore } from './RootStore';

export class ReviewStore extends BaseItem {
    public rootStore: RootStore;
    @observable public roomId: number = null;
    @observable public reviews: Review[] = [];
    @observable public newReview: Review = null;

    public constructor(rootStore: RootStore, roomId: number) {
        super();
        makeObservable(this);
        this.roomId = roomId;
        this.rootStore = rootStore;

        this.init().then();
    }

    public get score(): number {
        return (this.reviews.reduce((sum, review) => sum + review.score, 0) / this.reviews.length);
    }

    private async init() {
        this.startLoading();
        this.reviews = [];

        try {
            const response = await axios.get(`https://localhost:8088/api/reviews/${this.roomId}`);
            this.reviews = response.data.map((roomData: any) => new Review(roomData));
            this.reviews.sort((a, b) => (a.score > b.score) ? -1 : 1);
        } catch (error) {
            console.error('Error loading reviews:', error);
        }

        this.endLoading();
    }

    public async addReview(newReview: Review) {
        try {
            const reviewData = {
                name: newReview.name,
                comment: newReview.comment,
                score: newReview.score,
                date: newReview.date,
                userId: this.rootStore.authContextStore.getUser.id,
                roomId: this.roomId,
            };

            const response = await axios.post(`https://localhost:8088/api/reviews`, reviewData);
            if (response.status == 200) {
                this.reviews.push(newReview);
            }
        } catch (error) {
            console.error('Error loading reviews:', error);
        }

    }

    public async deleteReview(id: number) {
        const reviewId = this.reviews[id].id;

        try {
            await axios.delete(`https://localhost:8088/api/reviews/${reviewId}`);

            runInAction(() => {
                this.reviews.splice(id, 1);
            });
        } catch (error) {
            console.error('Error when deleting a review:', error);
        }
    }

    public dummyData() {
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
    }
}