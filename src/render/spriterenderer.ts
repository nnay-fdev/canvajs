import { Sprite    } from './sprite';
import { Engine    } from '../sim/engine.ts';
import { Component } from '../sim/component.ts';
import { Vector2   } from '../types/vector2.ts';
import { Camera    } from '../sim/camera.ts';

export class SpriteRenderer extends Component {
    // loaded sprite or sprite name
    public  sprite : Sprite | string = '';
    public  ctx    : CanvasRenderingContext2D | null = null;
    private _sprite: Sprite | null = null;

    public override update(): void {
        if (!this.ctx    ) return;
        if (!this._sprite) return;

        this._getSprite();

        let scale: Vector2 | null = this.transform.scale;
        if (scale == null) return;

        let pos: Vector2 = Camera.main.toWorldPosition(this.transform.position);

        this.ctx.drawImage(this._sprite.bitmap, pos.x, pos.y, this._sprite.size.x * scale.x, this._sprite.size.y * scale.y);
    }

    private _getSprite(): void {
        if (this.sprite instanceof Sprite) this._sprite = this.sprite;
        if (typeof this.sprite === 'string') {
            let sprite: Sprite | undefined = Engine.sprites.get(this.sprite);

            if (sprite) this._sprite = sprite;
        }
    }
}