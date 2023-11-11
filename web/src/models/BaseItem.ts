import { action, observable } from "mobx";


export class BaseItem {
    @observable public loading: boolean = false;

    @action
    public startLoading(): void {
        this.loading = true;
    }

    @action
    public endLoading(): void {
        this.loading = false;
    }
}