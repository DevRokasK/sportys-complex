import { action, makeObservable, observable, runInAction } from 'mobx';

import { Activity } from '../models/Activity';
import { BaseItem } from '../models/BaseItem';
import Result, { resultOfError } from '../models/Result';
import { IRoom, Room } from '../models/room/Room';
import RoomCreateRequest from '../models/room/RoomCreateRequest';
import RoomEditRequest from '../models/room/RoomEditRequest';
import backendAxios from '../services/axios';
import { RootStore } from './RootStore';

export class RoomStore extends BaseItem {
    public rootStore: RootStore;

    @observable public activities: Activity[];
    @observable public rooms: Room[];

    public constructor(rootStore: RootStore) {
        super();

        makeObservable(this);

        this.activities = [];
        this.rooms = [];
        this.rootStore = rootStore;
    }

    @action
    public init = async () => {
        this.startLoading();

        try {
            const response = await backendAxios.get<IRoom[]>("https://localhost:8088/api/rooms");
            const activitiesResponse = await backendAxios.get<Activity[]>(
                "https://localhost:8088/api/activities"
            );

            runInAction(() => {
                this.rooms = response.data
                    .map((r) => new Room(r, this.rootStore))
                    .sort((a, b) => (a.reviewStore.score > b.reviewStore.score ? -1 : 1));

                this.activities = activitiesResponse.data;
            });
        } catch (error) {
            console.error("Error fetching rooms:", error);
        } finally {
            this.endLoading();
        }
    };

    @action
    public getRoomById = async (id: number) => {
        return await backendAxios
            .get(`https://localhost:8088/api/rooms/${id}`)
            .then((response) => {
                return new Room(response.data, this.rootStore);
            })
            .catch((error) => {
                console.error("Error fetching room details:", error);
            });
    };

    @action
    public async create(room: RoomCreateRequest): Promise<number | Result> {
        return await backendAxios
            .post<number>("https://localhost:8088/api/rooms", room)
            .then((response) => {
                return response.data;
            })
            .catch((error) => {
                console.error("Error creating room:", error);

                return resultOfError(error);
            });
    }

    @action
    public async delete(room: IRoom): Promise<void | Result> {
        await backendAxios
            .delete(`https://localhost:8088/api/rooms/${room.id}`)
            .then(() => {
                runInAction(() => {
                    this.rooms = this.rooms.filter((r) => r.id !== room.id);
                });
            })
            .catch((error) => {
                console.error("Error removing room:", error);

                return resultOfError(error);
            });
    }

    @action
    public async edit(room: RoomEditRequest, id: number): Promise<void | Result> {
        try {
            await backendAxios.put(`https://localhost:8088/api/rooms/${id}`, room);
        } catch (error) {
            console.error("Error updating room:", error);

            return resultOfError(error);
        }
    }
}

export default RoomStore;
