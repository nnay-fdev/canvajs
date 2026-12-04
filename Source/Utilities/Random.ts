import { MathF } from "./MathF.ts";

export class Random {
    public static get Value(): number { return Math.random(); }

    /*
    It could be hard to understand how I calculate that so

    let's take min as 20 and max as 100
    Random.Value is random between 0 and 1 but let's take it as 0.5

    0.5 * (100 - 20) + 20
    = 0.5 * 80 + 20
    = 40 + 20
    = 60
    */
    public static Range  (min: number = Number.MIN_VALUE, max: number = Number.MAX_VALUE): number {
        let minimum: number = MathF.Min(min, max);
        let maximum: number = MathF.Max(min, max);

        return this.Value * (maximum - minimum) + minimum;
    }
    public static RandInt(min: number = Number.MIN_VALUE, max: number = Number.MAX_VALUE): number {
        return MathF.Round(this.Range(min, max));
    }
}