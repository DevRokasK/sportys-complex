import { action, observable } from 'mobx';

import { ReviewStore } from '../../stores/ReviewStore';
import { RootStore } from '../../stores/RootStore';
import { BaseItem } from '../BaseItem';
import { IReview, Review } from '../Review';
import { IRoomActivity } from './RoomActivity';

export interface IRoom {
    adDisabled: boolean;
    availability: boolean;
    id?: number;
    name: string;
    address: string;
    maxClients: number;
    personPrice: number;
    description: string;
    pictureUrl: string;
    forAdults: boolean;
    reservedActivities: any[]; // TODO: Use ReservedActivity model
    activities: IRoomActivity[];
    reports: any[]; // TODO: Use RoomReport model
    reviews: IReview[];
}

export class Room extends BaseItem implements IRoom {
    private rootStore: RootStore;

    @observable public adDisabled: boolean;
    @observable public availability: boolean;
    @observable public id?: number;
    @observable public name: string;
    @observable public address: string;
    @observable public maxClients: number;
    @observable public personPrice: number;
    @observable public description: string;
    @observable public pictureUrl: string;
    @observable public forAdults: boolean;
    @observable public activities: IRoomActivity[];
    @observable public reservedActivities: any[]; // TODO: Use ReservedActivity model
    @observable public reports: any[]; // TODO: Use RoomReport model
    @observable public reviewStore: ReviewStore;
    @observable public reviews: IReview[];
    @observable public positive: number = 0;
    @observable public neutral: number = 0;
    @observable public negative: number = 0;
    @observable public isRecommended: boolean = false;

    public constructor(item: IRoom, rootStore: RootStore) {
        super();

        this.adDisabled = item.adDisabled;
        this.availability = item.availability;
        this.id = item.id;
        this.name = item.name;
        this.address = item.address;
        this.maxClients = item.maxClients;
        this.personPrice = item.personPrice;
        this.description = item.description;
        this.pictureUrl = item.pictureUrl;
        this.forAdults = item.forAdults;

        this.reservedActivities = item.reservedActivities;
        this.activities = item.activities;
        this.reports = item.reports;

        this.rootStore = rootStore;
        this.reviews = item.reviews.map((review) => new Review(review));
        this.reviewStore = new ReviewStore(this.rootStore, this.id);


    }

    @action
    public countReviews() {
        this.startLoading();

        this.positive = 0;
        this.neutral = 0;
        this.negative = 0;

        this.reviewStore.reviews.forEach((review) => {
            if (review.score > 6) {
                this.positive++;
            } else if (review.score > 4 && review.score < 7) {
                this.neutral++;
            } else {
                this.negative++;
            }
        });

        this.endLoading();
    }

    @action
    public setRecommended() {
        this.isRecommended = true;
    }
}
