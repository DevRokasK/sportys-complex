import { action, makeObservable, observable } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import { Reservation } from '../models/Reservation';

import { Review } from '../models/Review';
import { resultOfError } from '../models/Result';
import { IRoom, Room } from '../models/room/Room';
import backendAxios from '../services/Axios';
import ReservationStatus from '../models/ReservationStatus';
import { RootStore } from './RootStore';

export class ReservationStore extends BaseItem {
    public rootStore: RootStore;
    @observable public reservations: Reservation[] = [];
    @observable public ratedRooms: RoomRating[] = [];
    @observable public statusTable: ReservationStatus[] = [];
    public occupied: boolean[] = [false, false, false, false, false, false, false];
    public selected: boolean[] = [false, false, false, false, false, false, false];
    public selectedCount: number;

    public constructor(rootStore: RootStore) {
        super();
        this.rootStore = rootStore;
        this.reservations = []
        makeObservable(this);
    }

    @action
    public async load(): Promise<void> {
        this.startLoading();
        this.reservations = [];
        await backendAxios.get<Reservation[]>("/reservations").then((response) =>{
            response.data.forEach( (data) =>{
                let reservation = new Reservation({
                    id: data.id,
                    name: data.name,
                    start: new Date(data.start),
                    end: new Date(data.end),
                    personCount: data.personCount,
                    price: data.price,
                    statusId: data.statusId,
                    request: data.request,
                    roomId: data.roomId,
                    userId: data.userId
                });
                if(this.reservations.find((element) => element.id == reservation.id) == undefined){
                    this.reservations.push(reservation)
                }
            });
        }).catch(() => {})
        .finally(() => {this.endLoading()})
    }

    @action
    public async loadUsers(id: number): Promise<void> {
        this.startLoading();
        this.reservations = [];
        await backendAxios.get<Reservation[]>(`/reservations/${id}`).then((response) =>{
            response.data.forEach( (data) =>{
                let reservation = new Reservation({
                    id: data.id,
                    name: data.name,
                    start: new Date(data.start),
                    end: new Date(data.end),
                    personCount: data.personCount,
                    price: data.price,
                    statusId: data.statusId,
                    request: data.request,
                    roomId: data.roomId,
                    userId: data.userId
                });
                if(this.reservations.find((element) => element.id == reservation.id) == undefined){
                    this.reservations.push(reservation)
                }
            });
        }).catch(() => {})
        .finally(() => {this.endLoading()})
    }

    public async UpdateReservation(state: any, reservId: Number, isAdmin: boolean){
        let hourOffset = 8;
        var start = -1
        var end = -1

        for (var i = 0; i < 7; i++){
            if(this.selected[i] == true && start == -1){
                start = (i * 2) + hourOffset
                end = (i * 2) + hourOffset + 2
            }
            else if(this.selected[i] == true && end != -1 && (i * 2) + hourOffset != end){
                return "Chosen time is not continious"
            }
            else if (this.selected[i] == true){
                end = (i * 2) + hourOffset + 2
            }
        }

        if(start == -1){
            return "You did not choose a time"
        }

        let count = state["count"]
        if(isNaN(count) || !Number.isInteger(Number(count))){
            return "Person count needs to be a whole number"
        }
        else if (Number(count) == 0){
            return "You need to select atleast 1 person"
        }
        else if (Number(count) < 0){
            return "Person count cannot be negative"
        }

        let reservation = new Reservation({
            name: state["name"],
            start: this.reservations.find(r => r.id == reservId).start,
            end: this.reservations.find(r => r.id == reservId).end,
            personCount: Number(state["count"]),
            price: 10,
            request: state["request"],
            statusId: 2,
            userId: this.reservations.find(r => r.id == reservId).userId,
            roomId: this.reservations.find(r => r.id == reservId).roomId
        })
        reservation.start.setHours(start)
        reservation.end.setHours(end)

        if(!isAdmin){
            let currentDate = new Date()
            let timeDiff = (reservation.start.getTime() - currentDate.getTime())

            if(timeDiff/1000 < 7200){
                return "Cannot edit reservation, because less than 2 hours is left until its start"
            }
        }
        return await backendAxios
        .put<number>(`/reservations/${reservId}`, reservation)
        .then(async (response) => {
            return "Ok";
        })
        .catch((e) => {
            return e.response.status;
        });
    }


    @action
    public async CreateReservation(state: any, times: boolean[]): Promise<string>{

        let hourOffset = 8;
        var start = -1
        var end = -1

        for (var i = 0; i < 7; i++){
            if(times[i] == true && start == -1){
                start = (i * 2) + hourOffset
                end = (i * 2) + hourOffset + 2
            }
            else if(times[i] == true && end != -1 && (i * 2) + hourOffset != end){
                return "Chosen time is not continious"
            }
            else if (times[i] == true){
                end = (i * 2) + hourOffset + 2
            }
        }

        if(start == -1){
            return "You did not choose a time"
        }


        let count = state["count"]
        if(isNaN(count) || !Number.isInteger(Number(count))){
            return "Person count needs to be a whole number"
        }
        else if (Number(count) == 0){
            return "You need to select atleast 1 person"
        }
        else if (Number(count) < 0){
            return "Person count cannot be negative"
        }

        let reservation = new Reservation({
            name: state["name"],
            start: new Date(state["date"]),
            end: new Date(state["date"]),
            personCount: Number(state["count"]),
            price: Number(state["price"]),
            request: state["request"],
            statusId: 2,
            userId: Number(state["user"]),
            roomId: Number(state["room"])
        })
        reservation.start.setHours(start)
        reservation.end.setHours(end)

        let currentDate = new Date()
        let timeDiff = (reservation.start.getTime() - currentDate.getTime())

        if(timeDiff < 0){
            return "You cannot create a reservation in the past"
        }


        return await backendAxios
            .post<number>("/reservations", reservation)
            .then(async (response) => {
                return "Ok";
            })
            .catch((e) => {
                return e.response.status;
            });
    }

    @action
    public async cancelReservation(reservId: number): Promise<string>{
        let reservation = this.reservations.find(r => r.id == reservId)
        let currentDate = new Date()
        currentDate.setHours(currentDate.getHours() - 2);
        let timeDiff = (reservation.start.getTime() - currentDate.getTime())

        if(timeDiff/1000 < 7200){
            return "time"
        }
        return await backendAxios
            .put<number>(`/reservations/cancel/${reservId}`)
            .then(async (response) => {
                return "Ok";
            })
            .catch((e) => {
                return e.response.status;
            });
    }

    @action
    public async deleteReservation(reservId: number){
        return await backendAxios
            .delete<number>(`/reservations/${reservId}`)
            .then(async (response) => {
                return undefined;
            })
            .catch((e) => {
                return e.response.status;
            });
    }


    @action
    public async reloadTimes(date: Date, roomId: number){
        this.occupied = [false, false, false, false, false, false, false];

        await backendAxios.get<Reservation[]>(`/reservations/date/${roomId}`).then((response) =>{
            response.data.forEach( (data) =>{
                let start = new Date(data.start)
                let end = new Date(data.end)
                if(date.getDate() == start.getDate()){  
                    if(start.getHours() == end.getHours() - 2){
                        this.occupied[(Number(start.getHours()) - 6)/2] = true
                    }
                    else{
                        for(var i = (Number(start.getHours()) - 6)/2; i <= (Number(end.getHours() - 2) - 6)/2; i++){
                            this.occupied[i] = true
                        }
                    }
                }
            });
        }).catch(() => {})
        .finally(() => {})
    }

    @action
    public async reloadSelected(resrvId: number){
        this.selected = [false, false, false, false, false, false, false];
        await backendAxios.get<Reservation>(`/reservations/reservation/${resrvId}`).then((response) =>{
                let start = new Date(response.data.start)
                let end = new Date(response.data.end)

                if(start.getHours() == end.getHours() - 2){
                    this.selected[(Number(start.getHours()) - 6)/2] = true
                    this.occupied[(Number(start.getHours()) - 6)/2] = false
                }
                else{
                    for(var i = (Number(start.getHours()) - 6)/2; i <= (Number(end.getHours() - 2) - 6)/2; i++){
                        this.selected[i] = true
                        this.occupied[i] = false
                    }
                }
        }).catch(() => {})
        .finally(() => {console.log(this.selected)})
        this.selectedCount = 0
        for(let i = 0; i < this.selected.length; i++){
            if(this.selected[i]) this.selectedCount = this.selectedCount + 1
        }
    }

    @action
    public async loadRatedRooms(userId: number){
        this.startLoading();
        this.ratedRooms = []
        console.log(this.ratedRooms)
        await backendAxios.get<IRoom[]>(`/rooms`).then((response) =>{
            this.ratedRooms = response.data
                .map((r) => new RoomRating({
                    room: new Room(r, this.rootStore),
                }))
        }).catch(() => {return "There was an issue rating your rooms"}).finally(() => {})

        await backendAxios.get<Reservation[]>(`/reservations/${userId}`).then((response) =>{
            response.data.forEach( (data) =>{
                let oldValue = this.ratedRooms.find(r => r.room.id == data.roomId).rating
                this.ratedRooms.find(r => r.room.id == data.roomId).rating = oldValue + 10
            });
        }).catch(() => {})
        .finally(() => {})

        console.log(this.ratedRooms)

        for(let i = 0; i < this.ratedRooms.length;i++){
            let room = this.ratedRooms[i];
            await backendAxios.get<Review[]>(`reviews/${room.room.id}`).then((response) =>{
                response.data.forEach((review) => {
                    if(review.userId == userId){
                        room.rating = room.rating - 5 + review.score;
                    }
                });
            }).catch(() => {})
            .finally(() => {})
        }

        this.ratedRooms.sort((r1, r2) => r2.rating - r1.rating)
        console.log(this.ratedRooms)
        this.endLoading()
    }

    @action async loadStatusTable(){
        this.startLoading()
        await backendAxios.get<ReservationStatus[]>(`reservations/status`).then((response) =>{
            this.statusTable = response.data.map(item => new ReservationStatus(item.id, item.name))
        }).catch(() => {})
        .finally(() => {this.endLoading()})
    }
}

class RoomRating extends BaseItem{
    room: Room;
    rating: number;
    public constructor(data: any) {
        super();
        this.room = data.room;
        this.rating = 0;
    }
}