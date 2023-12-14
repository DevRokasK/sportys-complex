import { action, makeObservable, observable, runInAction } from 'mobx';
import { BaseItem } from '../models/BaseItem';
import { Room } from '../models/Room';
import { RootStore } from './RootStore';
import backendAxios from '../services/axios';
import axios from 'axios';
import Reservation from '../models/Reservation';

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
                .catch(() => []);

            this.checkRecommendations();

            this.endLoading();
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

    private async checkRecommendations() {
        if (this.rootStore.authContextStore.isAuthenticated) {
            let reservations: Reservation[]

            let response = await axios.get(`https://localhost:8088/api/reservations/${this.rootStore.authContextStore.getUser.id}`);
            if (response.status = 200) {
                reservations = response.data.map((data: any) => new Reservation(data));
            }

            this.rooms.forEach(room => {
                const index = reservations.findIndex(value => value.roomId === room.id);
                if (index > -1) {
                    room.setRecommended();
                }
            })

            this.rooms.sort(this.compareObjects);
        }
    }

    private compareObjects(a: Room, b: Room): number {
        if (a.isRecommended === b.isRecommended) {
            return b.reviewStore.score - a.reviewStore.score;
        } else {
            return b.isRecommended ? 1 : -1;
        }
    }
}

export default RoomStore;