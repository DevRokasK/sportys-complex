import React, { useState } from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';
import { FaCheck } from 'react-icons/fa';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { ReviewStore } from '../../stores/ReviewStore';
import { Review } from '../../models/Review';



export interface INewReviewFormProps {
    store: ReviewStore;
    onSubmit: () => void;
}

export const NewReviewForm: React.FC<INewReviewFormProps> = ({ store, onSubmit }) => {
    const [formData, setFormData] = useState({
        title: '',
        score: '',
        comment: '',
    });

    const [error, setError] = useState<string>('');

    const _onSubmit = () => {
        const { title, score, comment } = formData;

        if (title.length === 0) {
            setError('Title is missing');
        } else if (+score <= 0 || +score > 10) {
            setError('Incorrect score');
        } else if (comment.length === 0) {
            setError('Review is missing');
        } else {
            store.addReview({
                id: Date.now(),
                name: title,
                score: parseInt(score, 10),
                comment,
                date: new Date(),
            } as Review);

            setFormData({ title: '', score: '', comment: '' });
            setError('');

            onSubmit();
        }
    };

    return (
        <div className="reviewContainer">
            <Container>
                {error && (
                    <Row>
                        <Col xs={12}>
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        </Col>
                    </Row>
                )}
                <Row>
                    <Col xs={9}>
                        <Form.Label>Review Title</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter the review title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </Col>
                    <Col xs={3}>
                        <Form.Label>Rate Your Reservation</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter your review score (1 to 10)"
                            value={formData.score}
                            onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                        />
                    </Col>
                </Row>
                <Row>
                    <Row>
                        <br />
                    </Row>
                </Row>
                <Row>
                    <Col xs={12}>
                        <Form.Label>Review</Form.Label>
                        <Form.Control
                            as="textarea"
                            aria-label="With textarea"
                            placeholder="Enter your review"
                            value={formData.comment}
                            onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                        />
                    </Col>
                </Row>
                <Row>
                    <br />
                </Row>
                <Row>
                    <Col xs={12}>
                        <Menu>
                            <MenuItem icon={<FaCheck />} onClick={_onSubmit}>
                                Submit
                            </MenuItem>
                        </Menu>
                    </Col>
                </Row>
                <Row>
                    <br />
                </Row>
            </Container>
        </div>
    );
};