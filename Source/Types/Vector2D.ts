import { MathF } from '../Utilities/MathF.ts'

export class Vector2D {
    public X: number;
    public Y: number;

    public get Magnitude() { return MathF.Hypot(this.X, this.Y); }

    public static readonly Zero: Vector2D;
    public static readonly One : Vector2D;

    public static readonly Up   : Vector2D = new Vector2D(+0, +1);
    public static readonly Down : Vector2D = new Vector2D(+0, -1);
    public static readonly Right: Vector2D = new Vector2D(+1, +0);
    public static readonly Left : Vector2D = new Vector2D(-1, +0);


    public constructor(x: number, y: number) {
        this.X = x;
        this.Y = y;
    }

    public toString(): string {
        return `Vector2D(${this.X}, ${this.Y})`;
    }

    public static Lerp(a: Vector2D, b: Vector2D, t: number): Vector2D {
        return new Vector2D(MathF.Lerp(a.X, b.X, t), MathF.Lerp(a.Y, b.Y, t));
    }

    public get ToNormalized(): Vector2D {
        if (this.Magnitude === 0) return this;

        return new Vector2D(this.X, this.Y).Divide(this.Magnitude);
    }

    public Add     (val: Vector2D | number): Vector2D {
        if (val instanceof Vector2D)
            return new Vector2D(this.X + val.X, this.Y + val.Y);

        if (typeof val === 'number')
            return new Vector2D(this.X + val, this.Y + val);

        return Vector2D.Zero;
    }
    public Subtract(val: Vector2D | number): Vector2D {
        if (val instanceof Vector2D)
            return new Vector2D(this.X - val.X, this.Y - val.Y);

        if (typeof val === 'number')
            return new Vector2D(this.X - val, this.Y - val);

        return Vector2D.Zero;
    }
    public Multiply(val: Vector2D | number): Vector2D {
        if (val instanceof Vector2D)
            return new Vector2D(this.X * val.X, this.Y * val.Y);

        if (typeof val === 'number')
            return new Vector2D(this.X * val, this.Y * val);

        return Vector2D.Zero;
    }
    public Divide  (val: Vector2D | number): Vector2D {
        if (val instanceof Vector2D)
            return new Vector2D(this.X / val.X, this.Y / val.Y);

        if (typeof val === 'number')
            return new Vector2D(this.X / val, this.Y / val);

        return Vector2D.Zero;
    }
}