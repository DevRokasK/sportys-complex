type RoomActivityModifyRequest = {
    active: boolean;
    activityId: number;
    description: string;
    providedEquipment: string;
    trainer: boolean;
};

export type { RoomActivityModifyRequest };
export default RoomActivityModifyRequest;
