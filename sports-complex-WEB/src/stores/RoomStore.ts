import { action, makeObservable, observable, runInAction } from 'mobx';

import { Activity } from '../models/Activity';
import { BaseItem } from '../models/BaseItem';
import Result, { resultOfError } from '../models/Result';
import { IRoom, Room } from '../models/room/Room';
import RoomActivityReportRequest from '../models/room/RoomActivityReportRequest';
import RoomCreateRequest from '../models/room/RoomCreateRequest';
import RoomEditRequest from '../models/room/RoomEditRequest';
import RoomReport from '../models/room/RoomReport';
import backendAxios from '../services/Axios';
import { toLocalDateString } from '../services/DateHandler';
import { RootStore } from './RootStore';
import Reservation from '../models/Reservation';
import axios from 'axios';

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
    public async init(): Promise<void> {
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

            await this.checkRecommendations();
        } catch (error) {
            console.error("Error fetching rooms:", error);
        } finally {
            this.endLoading();
        }
    }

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
    public async create(request: RoomCreateRequest): Promise<number | Result> {
        return await backendAxios
            .post<number>("https://localhost:8088/api/rooms", request)
            .then((response) => {
                return response.data;
            })
            .catch((error) => {
                console.error("Error creating room:", error);

                return resultOfError(error);
            });
    }

    @action
    public async delete(id: number): Promise<void | Result> {
        await backendAxios
            .delete(`https://localhost:8088/api/rooms/${id}`)
            .then(() => {
                runInAction(() => {
                    this.rooms = this.rooms.filter((r) => r.id !== id);
                });
            })
            .catch((error) => {
                console.error("Error removing room:", error);

                return resultOfError(error);
            });
    }

    @action
    public async edit(request: RoomEditRequest, id: number): Promise<void | Result> {
        try {
            await backendAxios.put(`https://localhost:8088/api/rooms/${id}`, request);
        } catch (error) {
            console.error("Error updating room:", error);

            return resultOfError(error);
        }
    }

    public async getActivities(roomId: number): Promise<Activity[] | Result> {
        return await backendAxios
            .get<Activity[]>(`https://localhost:8088/api/rooms/activities/${roomId}`)
            .then((response) => {
                return response.data;
            })
            .catch((error) => {
                console.error("Error getting activities:", error);

                return resultOfError(error);
            });
    }

    public async getReport(request: RoomActivityReportRequest): Promise<RoomReport | Result> {
        return await backendAxios
            .get<RoomReport>(
                "https://localhost:8088/api/rooms/reports/" +
                `${request.roomId}&${request.activityId}/${toLocalDateString(
                    request.dateStart
                )}&${toLocalDateString(request.dateEnd)}`
            )
            .then((response) => {
                return response.data;
            })
            .catch((error) => {
                console.error("Error getting report:", error);

                return resultOfError(error);
            });
    }

    private async checkRecommendations() {
        if (this.rootStore.authContextStore.isAuthenticated) {
            let reservations: Reservation[]

            let response = await axios.get(`https://localhost:8088/api/reservations/${this.rootStore.authContextStore.getUser.id}`);
            if (response.status === 200) {
                reservations = response.data.map((data: any) => new Reservation(data));
            }

            this.rooms.forEach(room => {
                const index = reservations.findIndex(value => value.roomId === room.id);
                if (index > -1) {
                    room.setRecommended();
                }
            })

            runInAction(() => {
                this.rooms.sort(this.compareObjects);
            });
        }
    }

    private compareObjects(a: Room, b: Room): number {
        if (a.isRecommended !== b.isRecommended) {
            return a.isRecommended ? -1 : 1;
        }

        return b.reviewStore.score - a.reviewStore.score;
    }
}

export default RoomStore;
