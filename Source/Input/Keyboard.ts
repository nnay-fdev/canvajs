import { KeyCode } from './KeyCode.ts'

export class KeyBoard {
    public TargetWindow: Window;

    private _heldKeys    : Set<string> = new Set();
    private _prevHeldKeys: Set<string> = new Set();


    public get HeldKeys(): Set<string> { return this._heldKeys; }

    public constructor(win: Window) {
        this.TargetWindow = win;

        win.addEventListener('keydown', (e: KeyboardEvent) => this._heldKeys.add   (e.code));
        win.addEventListener('keyup'  , (e: KeyboardEvent) => this._heldKeys.delete(e.code));
    }

    public Update(): void {
        this._prevHeldKeys = this._heldKeys;
    }

    IsHeld(key: string): boolean {
        return this._heldKeys.has(key)
    }

    IsDown(key: string): boolean {
    return this._heldKeys.has(key) && !this._prevHeldKeys.has(key)
    }

    IsUp  (key: string): boolean {
        return !this._heldKeys.has(key) && this._prevHeldKeys.has(key)
    }
}