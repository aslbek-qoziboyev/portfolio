/**
 * Application version following the x.y.z.a versioning standard:
 * - x (fix): Bug fixes count
 * - y (feat): Features count
 * - z (mm): Release month (12 = December)
 * - a (yy): Release year (26 = 2026)
 */
export const APP_VERSION = '4.1.12.26';

export const VERSION_META = {
  version: APP_VERSION,
  tag: `v${APP_VERSION}`,
  releaseDate: '2026-12-11',
} as const;
