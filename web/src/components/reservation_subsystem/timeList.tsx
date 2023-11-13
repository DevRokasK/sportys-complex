import { Checkbox, FormGroup, FormControlLabel, FormControl, FormLabel }from '@mui/material';
import React from "react";
import { Col, Form, Row } from "react-bootstrap";

export class TimeList extends React.Component{
    public render(){
        let free = [false, false, true, true, true, false, true];
        let hourOffset = 8;
        return (
        <Row>
            {free.map(function(status, i){
                return(
                    <Col key={i}>
                        <FormControlLabel
                            value="top"
                            control={<Checkbox />}
                            label={`${(i * 2) + hourOffset}:00 - ${(i * 2) + hourOffset + 2}:00 `}
                            disabled={status}
                            labelPlacement="top"
                        />
                    </Col>
                )
            })}
        </Row>
        );
    }
}