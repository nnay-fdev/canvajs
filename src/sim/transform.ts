import { Vector2   } from "../types/vector2.ts";
import { Component } from "./component.ts";

export class Transform extends Component {
    private _position: Vector2 = Vector2.zero;
    private _scale   : Vector2 = Vector2.zero;

    public get position()  : Vector2  {
        if (!this.enabled) throw 'Transform Is Disabled';

        return this._position;
    }

    public set position(val: Vector2) {
        // discard the value if Transform (or GameObject is disabled)
        if (!this.enabled) return;

        // else set the variable
        this._position = val;
    }

    public get scale(): Vector2 | null {
        if (!this.enabled) return null;

        return this._scale;
    }

    public set scale(val: Vector2) {
        // discard the value if Transform (or GameObject is disabled)
        if (!this.enabled) return;

        // else set the variable
        this._scale = val;
    }
}