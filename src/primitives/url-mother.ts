import { Mother } from '../mother';

interface UrlMotherOptions {
  protocol: string;
  domain: string;
  domain_prefix: string;
  path: string;
  extensions: string[];
}

export const UrlMother = {
  random(opts?: Partial<UrlMotherOptions>): string {
    return Mother.create().url(opts);
  },
};
