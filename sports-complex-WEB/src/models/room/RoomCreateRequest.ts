import RoomActivityModifyRequest from './RoomActivityCreateRequest';

type RoomCreateRequest = {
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

export type { RoomCreateRequest };
export default RoomCreateRequest;
