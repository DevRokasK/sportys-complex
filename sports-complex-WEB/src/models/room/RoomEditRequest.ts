import RoomActivityModifyRequest from './RoomActivityCreateRequest';

type RoomEditRequest = {
    activities: RoomActivityModifyRequest[];
    adDisabled: boolean;
    address: string;
    availability: boolean;
    description: string;
    forAdults: boolean;
    personPrice: number;
    maxClients: number;
    name: string;
    pictureUrl: string;
};

export type { RoomEditRequest };
export default RoomEditRequest;
