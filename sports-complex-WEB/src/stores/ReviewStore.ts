import { action, makeObservable, observable, runInAction } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import Reservation from '../models/Reservation';
import { Review } from '../models/Review';
import backendAxios from '../services/axios';
import { RootStore } from './RootStore';

export class ReviewStore extends BaseItem {
    public rootStore: RootStore;
    @observable public roomId: number = null;
    @observable public reviews: Review[] = [];
    @observable public newReview: Review = null;
    @observable public allowNewReview: boolean = false;

    public constructor(rootStore: RootStore, roomId: number) {
        super();

        makeObservable(this);

        this.roomId = roomId;
        this.rootStore = rootStore;

        this.init().then();
    }

    public get score(): number {
        return this.reviews.reduce((sum, review) => sum + review.score, 0) / this.reviews.length;
    }

    public get scoreFixed(): string {
        return this.score.toPrecision(2);
    }

    @action
    public async init() {
        this.startLoading();

        this.getReviews();

        this.allowReview()
            .then((result) => {
                runInAction(() => {
                    this.allowNewReview = result;
                });
            })
            .catch((error) => {
                console.error("Error when checking if review is allowed:", error);
            })
            .finally(() => {
                this.endLoading();
            });
    }

    @action
    public async getReviews() {
        this.reviews = [];

        try {
            const response = await backendAxios.get(
                `https://localhost:8088/api/reviews/${this.roomId}`
            );

            runInAction(() => {
                this.reviews = response.data.map((roomData: any) => new Review(roomData));
                this.reviews.sort((a, b) => (a.score > b.score ? -1 : 1));
            });
        } catch (error) {
            console.error("Error loading reviews:", error);
        }
    }

    @action
    public async addReview(newReview: Review) {
        if (!this.rootStore.authContextStore.isGuest) {
            try {
                const reviewData = {
                    name: newReview.name,
                    comment: newReview.comment,
                    score: newReview.score,
                    userId: this.rootStore.authContextStore.getUser.id,
                    roomId: this.roomId
                };

                const response = await backendAxios.post(
                    `https://localhost:8088/api/reviews`,
                    reviewData
                );
                if (response.status == 200) {
                    runInAction(() => {
                        this.reviews.push(newReview);
                    });
                }
            } catch (error) {
                console.error("Error loading reviews:", error);
            }
        }
    }

    @action
    public async deleteReview(id: number) {
        const reviewId = this.reviews[id].id;

        try {
            await backendAxios.delete(`https://localhost:8088/api/reviews/${reviewId}`);

            runInAction(() => {
                this.reviews.splice(id, 1);
            });
        } catch (error) {
            console.error("Error when deleting a review:", error);
        }
    }

    public async allowReview(): Promise<boolean> {
        if (this.rootStore.authContextStore.isGuest) {
            return false;
        }

        if (this.rootStore.authContextStore.isAuthenticated) {
            let response = await backendAxios.get(
                `https://localhost:8088/api/reservations/${this.rootStore.authContextStore.getUser.id}`
            );
            if ((response.status = 200)) {
                let reservations: Reservation[];
                reservations = response.data.map((data: any) => new Reservation(data));
                const index = reservations.findIndex(
                    (value) =>
                        value.roomId === this.roomId &&
                        this.checkDate(value.end) /* && value.statusId === 3 */
                );
                if (index !== -1) {
                    return true;
                }
            }
        }

        return false;
    }

    private checkDate(dateToCheck: Date) {
        const now = new Date();

        const timeDifference = now.getTime() - dateToCheck.getTime();
        const daysDifference = timeDifference / (1000 * 3600 * 24);

        return daysDifference <= 7;
    }
}
