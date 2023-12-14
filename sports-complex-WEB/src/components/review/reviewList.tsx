import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { FaStar, FaTrash } from 'react-icons/fa';
import { Menu, MenuItem } from 'react-pro-sidebar';

import { ReviewStore } from '../../stores/ReviewStore';
import { NewReviewForm } from './createForm';

export interface IReviewListProps {
    reviewStore: ReviewStore;
    isAdmin: boolean;
    isRaport: boolean;
}

export const ReviewList: React.FC<IReviewListProps> = ({ reviewStore, isAdmin, isRaport }) => {
    const [isNewFormOpen, setNewFormOpen] = useState(false);
    const [confirmDeleteIndex, setConfirmDeleteIndex] = useState<number | null>(null);

    const showDeleteConfirmation = (index: number) => {
        setConfirmDeleteIndex(index);
    };

    const cancelDelete = () => {
        setConfirmDeleteIndex(null);
    };

    const handleDelete = () => {
        if (confirmDeleteIndex !== null) {
            reviewStore.deleteReview(confirmDeleteIndex);
            cancelDelete();
        }
    };

    const openNewForm = () => {
        setNewFormOpen(true);
    };

    const closeNewForm = () => {
        setNewFormOpen(false);
    };

    return (
        <div>
            {!isRaport &&
                <>
                    {!isNewFormOpen && reviewStore.allowNewReview && (
                        <Menu>
                            <MenuItem
                                icon={<FaStar />}
                                onClick={openNewForm}
                            >
                                Leave a review
                            </MenuItem>
                        </Menu>
                    )}
                    {isNewFormOpen && (
                        <div>
                            <NewReviewForm store={reviewStore} onSubmit={closeNewForm} />
                        </div>
                    )}
                </>
            }
            {reviewStore.reviews.map((review, index) => (
                <div key={index}>
                    <div className="reviewContainer">
                        <div className="flexItemLarge">
                            <p className="field">{review.name}</p>
                        </div>
                        <div className="flexItemSmall">
                            <p className="field">Score: {review.score}</p>
                        </div>
                        <div className="flexItemSmall">
                            <p className="field">Review date: {review.dateString}</p>
                        </div>
                        <div className="flexItemLarge">
                            <p className="field">{review.comment}</p>
                        </div>
                        {(isRaport || (reviewStore.allowNewReview && reviewStore.rootStore.authContextStore.isAuthenticated && reviewStore.rootStore.authContextStore.getUser.id)) &&
                            <div className="flexItemSmall">
                                <Menu>
                                    <MenuItem
                                        icon={<FaTrash />}
                                        className="action-button"
                                        onClick={() => showDeleteConfirmation(index)}
                                    >
                                        Delete
                                    </MenuItem>
                                </Menu>
                            </div>
                        }
                    </div>
                </div>
            ))}
            {confirmDeleteIndex !== null && (
                <Modal show={true} onHide={cancelDelete}>
                    <Modal.Header closeButton>
                        <Modal.Title>Confirm Deletion</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <p>Are you sure you want to delete this review?</p>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => cancelDelete()}>
                            No
                        </Button>
                        <Button variant="primary" onClick={() => handleDelete()}>
                            Yes
                        </Button>
                    </Modal.Footer>
                </Modal>
            )}
        </div>
    );
};
