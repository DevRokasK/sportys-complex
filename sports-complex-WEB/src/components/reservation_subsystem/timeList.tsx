import React from 'react';
import { Col, Row } from 'react-bootstrap';

import { Checkbox, FormControlLabel } from '@mui/material';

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