import React from 'react';
import { Button, Modal } from 'react-bootstrap';
import { FaStar, FaTrash } from 'react-icons/fa';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';

import { ReviewStore } from '../../stores/ReviewStore';

export interface IReviewListProps {
    reviewStore: ReviewStore;
}

export class ReviewList extends React.Component<IReviewListProps> {
    private confirmDeleteIndex: number | null = null;

    public render() {
        let store = this.props.reviewStore;

        return (
            <div>
                <Menu>
                    <MenuItem
                        icon={<FaStar />}
                        component={<Link to={`/page/review/new`} />}
                    >
                        Leave a review
                    </MenuItem>
                </Menu>
                {store.reviews.map((review, index) => {
                    return (
                        <>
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
                                <div className="flexItemSmall">
                                    <Menu>
                                        <MenuItem
                                            icon={<FaTrash />}
                                            className="action-button"
                                            onClick={() => this.showDeleteConfirmation(index)}
                                        >
                                            Delete
                                        </MenuItem>
                                    </Menu>
                                </div>
                            </div>
                            {this.confirmDeleteIndex !== null && (
                                // Delete confirmation modal
                                <Modal show={true} onHide={() => this.cancelDelete()}>
                                    <Modal.Header closeButton>
                                        <Modal.Title>Confirm Deletion</Modal.Title>
                                    </Modal.Header>
                                    <Modal.Body>
                                        <p>Are you sure you want to delete this room?</p>
                                    </Modal.Body>
                                    <Modal.Footer>
                                        <Button variant="secondary" onClick={() => this.cancelDelete()}>
                                            No
                                        </Button>
                                        <Button variant="primary" onClick={() => this.handleDelete()}>
                                            Yes
                                        </Button>
                                    </Modal.Footer>
                                </Modal>
                            )}
                        </>
                    );
                })}
            </div>
        );
    }

    private showDeleteConfirmation = (index: number) => {
        this.confirmDeleteIndex = index;
        this.forceUpdate();
    };

    private cancelDelete = () => {
        this.confirmDeleteIndex = null;
        this.forceUpdate();
    };

    private handleDelete = () => {
        // Implement the logic to remove the room
        // ...
        // After deletion, reset the confirmation state
        this.cancelDelete();
    };
}
