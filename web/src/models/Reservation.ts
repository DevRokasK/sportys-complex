import { observable } from "mobx";
import { BaseItem } from "./BaseItem";
import { overlayDrawerClassNames } from "@fluentui/react-components";

interface IReservation {
    id: number;
    name: string;
    start: Date;
    end: Date;
    personCnt: number;
    price: number;
    status: string;
    request: string;
    room: string;
}

class Reservation extends BaseItem implements IReservation {
    @observable public id: number;
    @observable public name: string;
    @observable public start: Date;
    @observable public end: Date;
    @observable public personCnt: number;
    @observable public price: number;
    @observable public status: string;
    @observable public request: string;
    @observable public room : string;
    

    public constructor(data: any) {
        super();
        this.id = data.id;
        this.name = data.name;
        this.start = data.start;
        this.end = data.end;
        this.personCnt = data.personCnt;
        this.price = data.price;
        this.status = data.status;
        this.request = data.request;
        this.room = data.room;
    }
}

export { Reservation };
export default Reservation;