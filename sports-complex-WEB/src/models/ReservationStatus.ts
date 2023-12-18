import BaseItem from "./BaseItem";
import { observable } from 'mobx';

interface IReservation {
    id: number;
    name: string;
}

class Reservation extends BaseItem implements IReservation {
    @observable public id: number;
    @observable public name: string;

    public constructor(_id: number, _name: string) {
        super();
        this.id = _id;
        this.name = _name;
    }
}

export { Reservation };
export default Reservation;