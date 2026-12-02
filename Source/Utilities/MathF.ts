export class MathF {
    public static readonly PI: number = 3.141592653589793;

    public static Abs    (num: number): number {
        if (num < 0) return num * -1;

        return num;
    }

    public static Sign   (num: number): number {
        if (num < 0) return -1;

        return 1;
    }

    public static Min    (num0: number, num1: number): number { return num0 > num1 ? num1 : num0; }
    public static Max    (num0: number, num1: number): number { return num0 > num1 ? num0 : num1; }

    public static Clamp  (num: number, min_: number, max_: number): number {
        let min: number = this.Min(min_, max_);
        let max: number = this.Max(min_, max_);

        if (num < min) return min;
        if (num > max) return max;

        return num;
    }
    public static Clamp01(num: number)                                     {
        return this.Clamp(num, 0, 1);
    }

    public static Floor  (num: number): number {
        if (num % 1 === 0) return num;

        return num - (num % 1);
    }
    public static Ceil   (num: number): number {
        if (num % 1 === 0) return num;

        /*
        for example:
        if you have 5.6 here:
          5.6 + (1 - 0.6)
        = 5.6 + 0.4
        = 6

        and 5.6's ceiling is 6
        */
        return num + (1 - num % 1);
    }
    public static Round  (num: number): number {
        if (num % 1 >= 0.5) return this.Ceil(num);

        return this.Floor(num);
    }

    public static Pow    (num: number, power: number): number      {
        return num ** power;
    }
    public static Square (num: number)               : number      {
        return this.Pow(num, 2);
    }
    public static Sqrt   (num: number)               : number      {
        return Math.sqrt(num);
    }

    public static Lerp   (a: number, b: number, t: number): number {
        return (1 - t) * a + t * b;
    }

    public static Hypot  (...nums: number[])         : number      {
        return Math.hypot(...nums);
    }
}