export class Vector2 {
    public get sqrMagnitude(): number { return (this.x * this.x) + (this.y * this.y); }
    public get magnitude   (): number { return Math.sqrt(this.sqrMagnitude); }
    public get toNormalized(): Vector2 {
        let mag: number = this.magnitude;

        return new Vector2(this.x / mag, this.y / mag);
    }

    constructor(public x: number, public y: number) {}

    public toString(): string {
        return `Vector2(${this.x}, ${this.y})`;
    }

    public clampMagnitude(maxLength: number): Vector2 {
        if (maxLength <= 0) return new Vector2(0, 0);

        let sqrMag: number = this.sqrMagnitude;
        if (sqrMag > maxLength * maxLength) {
            const scale: number = maxLength / Math.sqrt(sqrMag);

            return new Vector2(this.x * scale, this.y * scale);
        }

        return new Vector2(this.x, this.y);
    }


    public static readonly zero : Vector2 = new Vector2( 0,  0);
    public static readonly one  : Vector2 = new Vector2( 1,  1);

    public static readonly up   : Vector2 = new Vector2( 0,  1);
    public static readonly down : Vector2 = new Vector2( 0, -1);
    public static readonly left : Vector2 = new Vector2(-1,  0);
    public static readonly right: Vector2 = new Vector2( 1,  0);
}