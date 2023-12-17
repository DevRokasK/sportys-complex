import { IRoomActivity } from './RoomActivity';

type RoomFormValues = {
    adDisabled: boolean;
    address: string;
    availability: boolean;
    description: string;
    forAdults: boolean;
    personPrice: number;
    maxClients: number;
    name: string;
    pictureUrl: string;
    activities: IRoomActivity[];
};

export default RoomFormValues;
export type { RoomFormValues };
