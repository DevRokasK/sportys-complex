import { action, makeObservable, observable, runInAction } from 'mobx';

import { Activity } from '../models/Activity';
import { BaseItem } from '../models/BaseItem';
import Result, { resultOfError } from '../models/Result';
import { IRoom, Room } from '../models/room/Room';
import RoomCreateRequest from '../models/room/RoomCreateRequest';
import backendAxios from '../services/axios';
import { RootStore } from './RootStore';

export class RoomStore extends BaseItem {
  public rootStore: RootStore;

  @observable public rooms: IRoom[];
  @observable public selectedRoom: IRoom | null;
  @observable public activities: Activity[];

  public constructor(rootStore: RootStore) {
    super();

    makeObservable(this);

    this.rootStore = rootStore;
    this.rooms = [];
    this.activities = [];
  }

  @action
  public clearSelectedRoom() {
    this.selectedRoom = null;
  }

  updateRoom(roomId: number, updatedRoom: Partial<IRoom>) {
    const existingRoom = this.rooms.find((room) => room.id === roomId);

    if (existingRoom) {
      Object.assign(existingRoom, updatedRoom);
    }
  }

  @action
  public init = async () => {
    this.startLoading();

    try {
      const response = await backendAxios.get<IRoom[]>(
        "https://localhost:8088/api/rooms"
      );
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
  public getRoomDetailsById = async (id: number) => {
    try {
      const response = await backendAxios.get(
        `https://localhost:8088/api/rooms/${id}`
      );

      runInAction(() => {
        this.selectedRoom = new Room(response.data, this.rootStore);
      });
    } catch (error) {
      console.error("Error fetching room details:", error);
    }
  };

  @action
  public selectRoom(room: IRoom | null) {
    this.selectedRoom = room;
  }

  @action
  public async create(room: RoomCreateRequest): Promise<void | Result> {
    try {
      await backendAxios.post("https://localhost:8088/api/rooms", room);
    } catch (error) {
      console.error("Error saving room changes:", error);
      return resultOfError(error);
    }
  }
}

export default RoomStore;
