import { makeObservable, observable } from "mobx";
import { BaseItem } from "../models/BaseItem";
import { RootStore } from "./RootStore";
import { Review } from "../models/Review";

export class UserStore extends BaseItem {
    public rootStore: RootStore;

    public constructor(rootStore: RootStore) {
        super();
        //makeObservable(this);
        this.rootStore = rootStore;
    }
}