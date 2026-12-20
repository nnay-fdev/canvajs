import { Component } from "./component.ts";
import { Vector2   } from "../types/vector2.ts";

export class Camera extends Component {
    public width  : number = 0;
    public height : number = 0;

    public canvas?    : HTMLCanvasElement;
    public static main: Camera;

    public override onInit(): void {
        if (Camera.main === null) Camera.main = this;
    }

    public override update(): void {
        if (!this.enabled)       return;
        if (this.canvas == null) return;

        this.canvas.width  = this.width;
        this.canvas.height = this.height;
    }


    public toWorldPosition(vec: Vector2): Vector2 {
        if (this.attachedGameObject.transform === null) return Vector2.zero;

        let pos: Vector2 = this.attachedGameObject.transform.position;
        return new Vector2(
            pos.x + (this.width  / 2) + vec.x,
            pos.y - (this.height / 2) - vec.y,
        );
    }
}