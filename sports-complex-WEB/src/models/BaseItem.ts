import { action, observable } from 'mobx';

interface IBaseItem {
    loading: boolean;
    startLoading(): void;
    endLoading(): void;
}

export class BaseItem implements IBaseItem {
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

export default BaseItem;
export type { IBaseItem };
