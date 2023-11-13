import * as React from 'react';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js/auto';
import { Doughnut } from 'react-chartjs-2';
import { Room } from '../../models/Room';

interface IDonutChartProps {
    title: string;
    positive: number;
    neutral: number;
    negative: number;
}

Chart.register(ArcElement, Tooltip, Legend);

export class DonutChart extends React.Component<IDonutChartProps, {}> {
    componentDidMount(): void {

    }

    public render() {
        const data = {
            labels: ['Positive reviews (7 & up)', 'Neutral reviews (5 & 6)', 'Negative reviews (4 & below)'],
            datasets: [{
                data: [
                    this.props.positive,
                    this.props.neutral,
                    this.props.negative
                ],
                backgroundColor: [
                    'rgb(54, 162, 235)',
                    'rgb(255, 205, 86)',
                    'rgb(255, 99, 132)'
                ],
                hoverOffset: 4
            }]
        };

        return (
            <div className='chart'>
                <Doughnut data={data} />
            </div>
        );
    }
}