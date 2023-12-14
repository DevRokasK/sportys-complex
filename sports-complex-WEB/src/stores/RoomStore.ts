import { action, makeObservable, observable, runInAction } from 'mobx';
import { BaseItem } from '../models/BaseItem';
import { Room } from '../models/Room';
import { RootStore } from './RootStore';
import backendAxios from '../services/axios';

export class RoomStore extends BaseItem {
    public rootStore: RootStore;

    @observable public rooms: Room[];
    @observable public selectedRoom: Room | null;

    public constructor(rootStore: RootStore) {
        super();

        makeObservable(this);

        this.rootStore = rootStore;
    }

    @action
    public init = async () => {
        this.startLoading();

        runInAction(async () => {
            this.rooms = await backendAxios.get<Room[]>('https://localhost:8088/api/rooms')
                .then((response) => {
                    return response.data
                        .map((r) => new Room(r, this.rootStore))
                        .sort((a, b) => (a.reviewStore.score > b.reviewStore.score) ? -1 : 1);
                })
                .catch(() => [])
                .finally(() => this.endLoading());
        })
    }

    @action
    async getRoomDetailsById(id: number) {
        try {
            const response = await backendAxios.get(`https://localhost:8088/api/rooms/${id}`);
            this.selectedRoom = response.data;
        } catch (error) {
            console.error('Error fetching room details:', error);
        }
    }

    @action
    public selectRoom(room: Room | null) {
        this.selectedRoom = room;
    }

    @action
    public async saveRoom(room: Room) {
        try {
            const roomData = {
                RoomName: room.name,
                Picture: room.pictureUrl,
                Address: room.address,
                MaxClients: room.maxClients,
                HourlyRate: room.personPrice,
                ActivityId: room.activities,
                Description: room.description,
                ForAdults: room.forAdults,
            };

            if (room.id) {
                await backendAxios.put(`https://localhost:8088/api/rooms/${room.id}`, roomData);
            } else {
                await backendAxios.post('https://localhost:8088/api/rooms', roomData);
            }
        } catch (error) {
            console.error('Error saving room changes:', error);
        }
    }
}

export default RoomStore;