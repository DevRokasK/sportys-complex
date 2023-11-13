import React from "react";
import { ReviewStore } from "../../stores/ReviewStore";
import { Review } from "../../models/Review";
import { Form, Container, Row, Col, Button } from 'react-bootstrap';
import { Menu, MenuItem } from "react-pro-sidebar";
import { FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

export interface IReviewListProps {
    //store: ReviewStore;
}

export class NewReviewForm extends React.Component<IReviewListProps> {

    public render() {
        //let store = this.props.store;

        return (
            <div className="reviewContainer">
                <Container>
                    <Row>
                        <Col xs={9}>
                            <Form.Label>Review Title</Form.Label>
                            <Form.Control type="text" placeholder="Enter the review title" />
                        </Col>
                        <Col>
                            <Form.Label>How would you rate your reservation?</Form.Label>
                            <Form.Control type="text" placeholder="Enter your review score (1 to 10)" />
                        </Col>
                    </Row>
                    <Row>
                        <br />
                    </Row>
                    <Row>
                        <Form.Label>Review</Form.Label>
                        <Form.Control as="textarea" aria-label="With textarea" placeholder="Enter your review" />
                    </Row>
                    <Row>
                        <br />
                    </Row>
                    <Row>
                        <Menu>
                            <MenuItem
                                icon={<FaCheck />}
                                component={<Link to={`/page/rooms`} />}
                            >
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
}
