import { observer } from 'mobx-react';
import React, { useState } from 'react';
import { Modal } from 'react-bootstrap';
import { FaStar, FaTrash } from 'react-icons/fa';
import { Menu, MenuItem } from 'react-pro-sidebar';

import { ReviewStore } from '../../stores/ReviewStore';
import { NewReviewForm } from './createForm';

export interface IReviewListProps {
    reviewStore: ReviewStore;
    isAdmin: boolean;
    isRaport: boolean;
}

const ReviewList: React.FC<IReviewListProps> = ({ reviewStore, isAdmin, isRaport }) => {
    const [isNewFormOpen, setNewFormOpen] = useState(false);
    const [confirmDeleteIndex, setConfirmDeleteIndex] = useState<number | null>(null);
    const [selectedScoreFilter, setSelectedScoreFilter] = useState<number | null>(null);

    const handleScoreFilterChange = (score: number | null) => {
        setSelectedScoreFilter(score);
    };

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

    const filteredReviews = selectedScoreFilter === null
        ? reviewStore.reviews
        : reviewStore.reviews.filter((review) => review.score === selectedScoreFilter);

    return (
        <div>
            {!isRaport &&
                <>
                    {!isNewFormOpen && reviewStore.allowNewReview && (
                        <button className='bg-accent-primary-hoverable w-25 p-1 d-flex align-items-center justify-content-center gap-1' onClick={openNewForm}>
                            <FaStar /> Leave a review
                        </button>
                    )}

                    {isNewFormOpen && (
                        <div>
                            <NewReviewForm store={reviewStore} onSubmit={closeNewForm} />
                        </div>
                    )}
                </>
            }

            <div className='d-flex mb-3 mt-3 justify-content-start align-items-start w-100 flex-column'>
                <br />

                <label>
                    <strong>
                        Filter by Score
                    </strong>
                </label>

                <br />

                <select
                    className='form-select form-select-sm w-25'
                    value={selectedScoreFilter || ''}
                    onChange={(e) => handleScoreFilterChange(e.target.value === '' ? null : Number(e.target.value))}
                >
                    <option value="">All Scores</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>

            {filteredReviews.map((review, index) => (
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
                        {(isRaport || (!isRaport && reviewStore.allowNewReview && reviewStore.rootStore.authContextStore.isAuthenticated && review.userId === reviewStore.rootStore.authContextStore.getUser.id)) &&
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
                    <Modal.Footer className='w-100'>
                        <button className='bg-accent-primary-hoverable w-25 p-1 rounded-1' onClick={() => cancelDelete()}>
                            🚫 Cancel
                        </button>

                        <button className='bg-accent-primary-hoverable w-25 p-1 rounded-1' onClick={() => handleDelete()}>
                            🗑️ Delete
                        </button>
                    </Modal.Footer>
                </Modal>
            )}
        </div>
    );
};

export default observer(ReviewList);