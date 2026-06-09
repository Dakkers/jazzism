import { getChordAlteredExtensions } from "./getChordAlteredExtensions.ts";
import { getChordExtensions } from "./getChordExtensions.ts";
import { getChordQuality } from "./getChordQuality.ts";
import { standardizeRoot } from "./standardizeRoot.ts";
import { standardizeChord } from "./standardizeChord.ts";

export class Chord {
  #chord: string;
  #root: string;

  constructor(public readonly chord: string) {
    this.#chord = standardizeChord(chord.trim());
    this.#root = standardizeRoot(this.#chord);
  }

  public get quality(): string {
    return getChordQuality(this.#chord);
  }

  public get extensions(): string[] {
    return getChordExtensions(this.#chord);
  }

  public get alteredExtensions(): string[] {
    return getChordAlteredExtensions(this.#chord);
  }

  toString(): string {
    return this.#chord;
  }
}
