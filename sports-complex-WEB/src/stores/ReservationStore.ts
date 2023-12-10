import { action, makeObservable, observable } from 'mobx';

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
        makeObservable(this);
        this.rootStore = rootStore;

        this.init();
    }


    @action
    private init() {
        this.startLoading();
        this.reservations = [];
        let reservation1 = new Reservation({
            id: 1,
            name: "Noriu pažaist",
            start: new Date(),
            end: new Date(),
            personCnt: 4,
            price: 10.5,
            status: "patvirtinta",
            request: "Šalto gėrimo",
            room: "Krepšinio aikštelė 1"
        });
        
        let reservation2 = new Reservation({
            id: 2,
            name: "Tingiu žaist",
            start: new Date(),
            end: new Date(),
            personCnt: 2,
            price: 20,
            status: "patvirtinta",
            request: "Gerų emocijų",
            room: "Teniso aikštelė 1"
        });

        let reservation3 = new Reservation({
            id: 3,
            name: "",
            start: new Date(),
            end: new Date(),
            personCnt: 4,
            price: 20,
            status: "patvirtinta",
            request: "",
            room: "Teniso aikštelė 3"
        });

        this.reservations.push(reservation1);
        this.reservations.push(reservation2);
        this.reservations.push(reservation3);
        backendAxios.get<ReservationClean[]>("/reservations").then((response) =>{
            response.data.forEach( (data) =>{
                let reservation = new Reservation({
                    id: data.id,
                    name: data.name,
                    start: data.start,
                    end: new Date(data.end),
                    personCnt: new Date(data.personCount),
                    price: 20,
                    status: data.statusId,
                    request: data.request,
                    room: "Temp"
                });
                this.reservations.push(reservation)
                console.log(reservation)
            });
        });
        this.endLoading();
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

        let reservation = new ReservationCreate({
            name: state["name"],
            start: new Date(state["date"]),
            end: new Date(state["date"]),
            personCount: Number(state["personCnt"]),
            price: 10,
            request: state["request"],
            statusId: 1,
            userId: Number(state["user"])
        })
        //reservation.name = "abc"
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