type RoomActivityCreateRequest = {
  active: boolean;
  activityId: number;
  description: string;
  providedEquipment: string;
  trainer: boolean;
};

export type { RoomActivityCreateRequest };
export default RoomActivityCreateRequest;
