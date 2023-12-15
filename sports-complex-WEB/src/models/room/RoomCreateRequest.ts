import RoomActivityCreateRequest from './RoomActivityCreateRequest';

type RoomCreateRequest = {
  activities: RoomActivityCreateRequest[];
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

export type { RoomCreateRequest };
export default RoomCreateRequest;
