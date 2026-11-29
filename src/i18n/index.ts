import type { Locale } from "./config";
import { de } from "./dictionaries/de";
import { en } from "./dictionaries/en";
import { tr } from "./dictionaries/tr";

const DICTS = { de, en, tr };

export function getDict(locale: Locale) {
  return DICTS[locale];
}

export type { Dict, Example, Block, BlockType } from "./dictionaries/de";
