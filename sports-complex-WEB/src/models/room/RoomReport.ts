type RoomReport = {
    activityId: number;
    averageReview: number;
    busyness: number;
    endDate: Date;
    id: number;
    roomId: number;
    selectability: string;
    startDate: Date;
};

export default RoomReport;
export type { RoomReport };
