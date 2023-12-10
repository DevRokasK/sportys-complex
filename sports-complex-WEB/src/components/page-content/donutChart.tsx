import { ArcElement, Chart, DoughnutController, Legend, Tooltip } from 'chart.js/auto';
import React, { createRef, useEffect } from 'react';
import { Doughnut } from 'react-chartjs-2';

Chart.register(ArcElement, Tooltip, Legend, DoughnutController);

interface IDonutChartProps {
    title: string;
    positive: number;
    neutral: number;
    negative: number;
}

export class DonutChart extends React.Component<IDonutChartProps> {
    private chartRef: React.RefObject<any>;

    constructor(props: IDonutChartProps) {
        super(props);
        this.chartRef = React.createRef();
    }

    componentDidUpdate(prevProps: IDonutChartProps) {
        const { positive, neutral, negative } = this.props;

        if (
            prevProps.positive !== positive ||
            prevProps.neutral !== neutral ||
            prevProps.negative !== negative
        ) {
            this.updateChart();
        }
    }

    updateChart() {
        if (this.chartRef.current) {
            const { positive, neutral, negative } = this.props;

            this.chartRef.current.data.datasets[0].data = [positive, neutral, negative];
            this.chartRef.current.update();
        }
    }

    render() {
        const { positive, neutral, negative } = this.props;

        const data = {
            labels: ['Positive reviews (7 & up)', 'Neutral reviews (5 & 6)', 'Negative reviews (4 & below)'],
            datasets: [{
                data: [positive, neutral, negative],
                backgroundColor: [
                    'rgb(54, 162, 235)',
                    'rgb(255, 205, 86)',
                    'rgb(255, 99, 132)',
                ],
                hoverOffset: 4,
            }],
        };

        return (
            <div className='chart'>
                <Doughnut ref={this.chartRef} data={data} key={`${positive}-${neutral}-${negative}`} />
            </div>
        );
    }
}