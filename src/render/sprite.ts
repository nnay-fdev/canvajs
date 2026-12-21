import { Engine  } from "../sim/engine.ts";
import { Vector2 } from "../types/vector2.ts";

export class Sprite {
    public name  : string;
    public bitmap: ImageBitmap;
    public size  : Vector2;

    private constructor(name: string, bitmap: ImageBitmap) {
        this.name   = name;
        this.bitmap = bitmap;
        this.size   = new Vector2(bitmap.width, bitmap.height);
    }

    public static async loadFromImage(file: File): Promise<Sprite> {
        const bitmap: ImageBitmap = await createImageBitmap(file);
        const name  : string      = file.name.replace(/\.[^/.]+$/, '') || file.name;

        const exists: Sprite | undefined = Engine.sprites.get(name);
        if (exists) exists.dispose();

        const sprite: Sprite = new Sprite(name, bitmap);
        Engine.sprites.set(name, sprite);

        return sprite;
    }

    public dispose(): void {
        this.bitmap.close();
    }
}