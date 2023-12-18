import Selectability from '../../constants/Selectability';

type RoomReport = {
    activityId: number;
    averageReview: number;
    busyness: number;
    endDate: Date;
    id: number;
    roomId: number;
    selectability: Selectability;
    startDate: Date;
};

export default RoomReport;
export type { RoomReport };
