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
                if(!this.reservations.includes(reservation)){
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
                if(!this.reservations.includes(reservation)){
                    this.reservations.push(reservation)
                }
            });
        }).catch(() => {})
        .finally(() => {this.endLoading()})
        console.log("Done")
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
            personCount: Number(state["personCnt"]),
            price: 10,
            request: state["request"],
            statusId: 1,
            userId: Number(state["user"]),
            roomId: Number(state["room"])
        })

        reservation.start.setHours(start)
        reservation.end.setHours(end)
        console.log(reservation.userId)
        console.log(reservation.start)
        console.log(reservation.end)

        return await backendAxios
            .post<number>("/reservations", reservation)
            .then(async (response) => {
                //const userNew = await this.get(response.data);

                //if (userNew.success) {
                //    runInAction(() => {
                //        this.users.push(userNew.value);
                //    });
                //}

                return undefined;
            })
            .catch((e) => {
                return resultOfError(e);
            });
    }
}


class ReservationCreate extends BaseItem{
    public name: string;
    public start: Date;
    public end: Date;
    public personCount: number;
    public price: number;
    public request: string;
    public statusId: number;
    public userId: number;

    public constructor(data: any) {
        super();
        this.name = data.name;
        this.start = data.start;
        this.end = data.end;
        this.personCount = data.personCnt;
        this.price = data.price;
        this.request = data.request;
        this.statusId = data.statusId;
        this.userId = data.userId
    }
}

class ReservationClean extends BaseItem{
    public id: number;
    public name: string;
    public start: Date;
    public end: Date;
    public personCount: number;
    public price: number;
    public request: string;
    public statusId: number;
    public userId: number;

    public constructor(data: any) {
        super();
        this.id = data.id;
        this.name = data.name;
        this.start = data.start;
        this.end = data.end;
        this.personCount = data.personCnt;
        this.price = data.price;
        this.request = data.request;
        this.statusId = data.statusId;
        this.userId = data.userId
    }
}