import React from 'react';
import { Col, Container, Form, Row } from 'react-bootstrap';
import { FaCheck } from 'react-icons/fa';
import { Menu, MenuItem } from 'react-pro-sidebar';
import { ReviewStore } from '../../stores/ReviewStore';
import { Review } from '../../models/Review';



export interface IReviewListProps {
    store: ReviewStore;
    onSubmit: () => void;
}

export class NewReviewForm extends React.Component<IReviewListProps> {
    state = {
        title: '',
        score: '',
        comment: '',
    };

    public render() {
        return (
            <div className="reviewContainer">
                <Container>
                    <Row>
                        <Col xs={9}>
                            <Form.Label>Review Title</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter the review title"
                                value={this.state.title}
                                onChange={(e) => this.setState({ title: e.target.value })}
                            />
                        </Col>
                        <Col>
                            <Form.Label>How would you rate your reservation?</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter your review score (1 to 10)"
                                value={this.state.score}
                                onChange={(e) => this.setState({ score: e.target.value })}
                            />
                        </Col>
                    </Row>
                    <Row>
                        <br />
                    </Row>
                    <Row>
                        <Form.Label>Review</Form.Label>
                        <Form.Control
                            as="textarea"
                            aria-label="With textarea"
                            placeholder="Enter your review"
                            value={this.state.comment}
                            onChange={(e) => this.setState({ comment: e.target.value })}
                        />
                    </Row>
                    <Row>
                        <br />
                    </Row>
                    <Row>
                        <Menu>
                            <MenuItem icon={<FaCheck />} onClick={this._onSubmit}>
                                Submit
                            </MenuItem>
                        </Menu>
                    </Row>
                    <Row>
                        <br />
                    </Row>
                </Container>
            </div>
        );
    }

    private _onSubmit = () => {
        const { title, score, comment } = this.state;

        this.props.store.addReview({
            id: Date.now(), // Assuming unique ID generation
            name: title,
            score: parseInt(score, 10), // Convert to integer
            comment,
            date: new Date(),
        } as Review);

        // Clear form and trigger the parent's onSubmit callback
        this.setState({ title: '', score: '', comment: '' }, () => {
            this.props.onSubmit();
        });
    }
}
