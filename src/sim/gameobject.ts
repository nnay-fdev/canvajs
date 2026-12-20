import { Component } from './component.ts';
import { Transform } from "./transform.ts";

export class GameObject {
    private _components: Component[] = [];

    public constructor(private _transform: Transform) {}

    public get transform(): Transform    { return this._transform;          }
    public set transform(val: Transform) { throw 'Cannot Change Transform'; }

    public addComponent<T extends Component>(ctor: new (m_obj: GameObject) => T): T {
        let comp: T = new ctor(this);
        comp.onInit();

        this._components.push(comp);

        return comp;
    }

    public getComponent<T extends Component>(ctor: new (m_obj: GameObject) => T): T | null {
        for (const component of this._components)
            if (component instanceof ctor) return component;

        return null;
    }
}