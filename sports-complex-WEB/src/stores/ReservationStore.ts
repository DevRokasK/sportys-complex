import { action, makeObservable, observable, runInAction } from 'mobx';

import { BaseItem } from '../models/BaseItem';
import { Reservation } from '../models/Reservation';
import { RootStore } from './RootStore';
import backendAxios from '../services/axios';
import { useState } from 'react';
import { Result, resultOfError, resultOfSuccess } from '../models/Result';

export class ReservationStore extends BaseItem {
    public rootStore: RootStore;
    @observable public reservations: Reservation[] = [];
    public occupied: boolean[] = [false, false, false, false, false, false, false];
    public selected: boolean[] = [false, false, false, false, false, false, false];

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
                return "Not continuous"
            }
            else if (times[i] == true){
                end = (i * 2) + hourOffset + 2
            }
        }

        if(start == -1){
            return "No time chosen"
        }


        let count = state["count"]
        if(isNaN(count) || !Number.isInteger(Number(count))){
            return "Not an integer"
        }

        let reservation = new Reservation({
            name: state["name"],
            start: new Date(state["date"]),
            end: new Date(state["date"]),
            personCount: Number(state["count"]),
            price: 10,
            request: state["request"],
            statusId: 1,
            userId: Number(state["user"]),
            roomId: Number(state["room"])
        })
        console.log(reservation)
        reservation.start.setHours(start)
        reservation.end.setHours(end)
        console.log(start)
        console.log(end)
        console.log(reservation.start)
        console.log(reservation.end)

        return await backendAxios
            .post<number>("/reservations", reservation)
            .then(async (response) => {
                return undefined;
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }

    @action
    public async cancelReservation(index: number){
        let reservationId = this.reservations[index].id;
        return await backendAxios
            .put<number>(`/reservations/cancel/${reservationId}`)
            .then(async (response) => {
                return undefined;
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }

    @action
    public async deleteReservation(index: number){
        let reservationId = this.reservations[index].id;
        return await backendAxios
            .delete<number>(`/reservations/${reservationId}`)
            .then(async (response) => {
                return undefined;
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }


    @action
    public async reloadTimes(date: Date, roomId: number){
        this.occupied = [false, false, false, false, false, false, false];
        console.log(roomId)
        await backendAxios.get<Reservation[]>(`/reservations/date/${roomId}`).then((response) =>{
            response.data.forEach( (data) =>{
                let start = new Date(data.start)
                let end = new Date(data.end)
                if(date.getDate() == start.getDate()){  
                    console.log(roomId) 
                    console.log("Doing")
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
    }
}