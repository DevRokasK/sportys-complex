import React from 'react';

import { DonutChart } from '../../components/page-content/donutChart';
import { ReviewList } from '../../components/review/reviewList';
import { RoomStore } from '../../stores/RoomStore';

export interface IReviewPaportProps {
    store: RoomStore;
    isAdmin: boolean;
}

export class ReviewRaport extends React.Component<IReviewPaportProps> {
    public render() {
        let store = this.props.store;
        let isAdmin = this.props.isAdmin;

        return (
            <>
                <header>
                    <h1>Review raport</h1>
                </header>

                {!store.loading &&
                    <>
                        {store.rooms?.map((room, index) => {
                            room.countReviews();
                            return (
                                <div key={index}>
                                    <div className="chartContainer">
                                        <h2 className="flexItemLarge">{room.name} reviews</h2>
                                        <DonutChart title={room.name} positive={room.positive} neutral={room.neutral} negative={room.negative} />
                                        <div className="flexItemLarge">
                                            <ReviewList reviewStore={room.reviewStore} isAdmin={isAdmin} isRaport={true} />
                                        </div>
                                    </div>
                                </div>);
                        })}
                    </>
                }
                {store.loading &&
                    <div className="text-center">
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                }
            </>
        );
    }
}
