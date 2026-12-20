import { GameObject } from './gameobject.ts';

export class Component {
    private _isEnabled: boolean = true;

    public get enabled()  : boolean  { return this._isEnabled; }
    public set enabled(val: boolean) {
        if (val == this._isEnabled) return;

        this._isEnabled = val;

        if (val) this.onEnable();
        else     this.onDisable();
    }

    public constructor(public attachedGameObject: GameObject) {  }

    // Base Functions
    public onEnable (): void {  }
    public onDisable(): void {  }
    public onInit   (): void {  }
    public update   (): void {  }
}