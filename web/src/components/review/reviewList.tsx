import React from "react";
import { ReviewStore } from "../../stores/ReviewStore";

export interface IReviewListProps {
    reviewStore: ReviewStore;
}

export class ReviewList extends React.Component<IReviewListProps> {

    public render() {
        let store = this.props.reviewStore;

        return (
            <div>
                {store.reviews.map((review, index) => {
                    return (
                        <div className="reviewContainer">
                            <div className="flexItemLarge">
                                <p className="field">{review.name}</p>
                            </div>
                            <div className="flexItemSmall">
                                <p className="field">Score: {review.score}</p>
                            </div>
                            <div className="flexItemSmall">
                                <p className="field">Review date: {review.date.toDateString()}</p>
                            </div>
                            <div className="flexItemLarge">
                                <p className="field">{review.comment}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    }
}
