import { BaseItem } from "./BaseItem";

export interface IActivity {
    id: number;
    name: string;
    recommendedPeopleNumber: number;
    description: string;
}

export class Activity extends BaseItem implements IActivity {
    @observable public id: number;
    @observable public name: string;
    @observable public recommendedPeopleNumber: number;
    @observable public description: string;

    public constructor(item: IActivity) {
        super();
        this.id = item.id;
        this.name = item.name;
        this.recommendedPeopleNumber = item.recommendedPeopleNumber;
        this.description = item.description;
    }
}