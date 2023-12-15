import { observable } from 'mobx';



import { BaseItem } from './BaseItem';

interface IReservation {
    id: number;
    name: string;
    start: Date;
    end: Date;
    personCount: number;
    price: number;
    statusId: number;
    request: string;
    roomId: number;
    userId: number;
}

class Reservation extends BaseItem implements IReservation {
    @observable public id: number;
    @observable public name: string;
    @observable public start: Date;
    @observable public end: Date;
    @observable public personCount: number;
    @observable public price: number;
    @observable public statusId: number;
    @observable public request: string;
    @observable public roomId : number;
    @observable public userId : number;
    

    public constructor(data: any) {
        super();
        this.id = data.id;
        this.name = data.name;
        this.start = new Date(data.start);
        this.end = new Date(data.end);
        this.personCount = data.personCount;
        this.price = data.price;
        this.statusId = data.statusId;
        this.request = data.request;
        this.roomId = data.roomId;
        this.userId = data.userId;
    }
}

export { Reservation };
export default Reservation;