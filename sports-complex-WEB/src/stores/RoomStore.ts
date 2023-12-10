// RoomStore.ts
import { action, makeObservable, observable } from 'mobx';
import axios from 'axios';

import { BaseItem } from '../models/BaseItem';
import { Room } from '../models/Room';
import { RootStore } from './RootStore';

export class RoomStore extends BaseItem {
    public rootStore: RootStore;
    @observable public rooms: Room[] = [];
    @observable public selectedRoom: Room | null = null;

    public constructor(rootStore: RootStore) {
        super();
        makeObservable(this);
        this.rootStore = rootStore;

        this.init();
    }

    @action
    public async init() {
        this.startLoading();
        this.rooms = [];
        this.selectedRoom = null;

        try {
            const response = await axios.get('https://localhost:8088/api/rooms');
            this.rooms = response.data.map((roomData: any) => new Room(roomData, this.rootStore));
            this.rooms.sort((a, b) => (a.reviewStore.score > b.reviewStore.score) ? -1 : 1);
        } catch (error) {
            console.error('Error loading rooms:', error);
        }

        this.endLoading();
    }

    @action
    public async getRoomDetailsById(roomId: number) {
        try {
            const response = await axios.get(`https://localhost:8088/api/rooms/${roomId}`);
            const roomDetails = response.data;

            // Create a Room instance with the fetched details
            this.selectedRoom = new Room(roomDetails, this.rootStore);
        } catch (error) {
            console.error('Error loading room details:', error);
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
                Picture: room.pictureURL,
                Address: room.adress,
                MaxClients: room.peopleLimit,
                HourlyRate: room.pricePerPerson,
                Description: room.description,
                AdDisabled: room.isAccesableToDisabled,
                isAccesable: room.isAccesable,
                ForAdults: room.isAdultOnly,
            };

            if (room.id) {
                await axios.put(`https://localhost:8088/api/rooms/${room.id}`, roomData);
            } else {
                await axios.post('https://localhost:8088/api/rooms', roomData);
            }
        } catch (error) {
            console.error('Error saving room changes:', error);
        }
    }
}

export default RoomStore;
