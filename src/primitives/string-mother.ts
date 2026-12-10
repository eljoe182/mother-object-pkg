import { Mother } from '../mother';

interface StringMotherOptions {
  length: number;
  casing: 'upper' | 'lower';
  alpha: boolean;
  numeric: boolean;
  symbols: boolean;
}

export const StringMother = {
  random(opts?: Partial<StringMotherOptions>): string {
    return Mother.create().string(opts);
  },
};
