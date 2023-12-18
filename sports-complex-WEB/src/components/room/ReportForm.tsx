import { Pie } from 'react-chartjs-2';

import { Paper, Rating } from '@mui/material';

import Selectability from '../../constants/Selectability';
import RoomReport from '../../models/room/RoomReport';

type ReportFormProperties = {
    report: RoomReport;
};

const ReportForm = ({ report }: ReportFormProperties) => {
    const selectabilityClass = report.selectability === 0
        ? 'bg-danger' : report.selectability === 1
            ? `bg-warning` : 'bg-success';

    return (
        <div className='d-flex justify-content-center align-items-center flex-column'>
            <p className='w-100 bg-accent-light'>⭐ <strong>Average Review</strong></p>

            <Rating readOnly={true} value={report.averageReview} max={10} />

            <p className='mt-3 w-100 bg-accent-light'>⏳ <strong>Busy-ness</strong></p>

            <Pie
                data={
                    {
                        labels: ['Busy', 'Not Busy'],
                        datasets: [
                            {
                                data: [report.busyness, 1 - report.busyness],
                                backgroundColor: [
                                    'rgb(255, 99, 132)',
                                    'rgb(154, 162, 235)',
                                ],
                                hoverOffset: 4,
                            },
                        ],
                    }
                }
                options={{ responsive: true }}
            />

            <p className='mt-3 w-100 bg-accent-light'>👋 <strong>Choosability Over Other Rooms</strong></p>

            <Paper elevation={24} style={{
                height: '100px',
                width: '100px',
            }}>
                <div className={selectabilityClass + ' w-100 h-100 d-flex justify-content-center align-items-center rounded p-1'}>
                    <strong>
                        {Selectability[report.selectability]}
                    </strong>
                </div>
            </Paper>

        </div>
    );
};

export default ReportForm;