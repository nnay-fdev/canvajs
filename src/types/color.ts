export class ColorRGB {
    public constructor(public r: number, public g: number, public b: number, public a: number = 255) {}

    public toHex(includeAlpha: boolean = true): string {
        return `#` +
            this.r.toString(16) +
            this.g.toString(16) +
            this.b.toString(16) +
            includeAlpha ? this.a.toString(16) : '';
    }

    public toString(): string { return this.toHex(); }
}