import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import {
  MAX_TIMEZONES,
  createPresetSnapshot,
  createSearchEntry,
  getGroupableCities,
  matchesPreset,
  normalizeConfig,
  placeCity,
  restoreConfig,
  searchEntries,
} from '../core.js';

const cities = JSON.parse(await readFile(new URL('../data/cities.json', import.meta.url), 'utf8'));
const PARIS = { city: 'Paris', country: 'FR', tz: 'Europe/Paris' };
const TOKYO = { city: 'Tokyo', country: 'JP', tz: 'Asia/Tokyo' };
const inParis = city => ({ city, country: 'FR', tz: 'Europe/Paris' });

function makeConfig(places, presetNames = []) {
  const zones = places.reduce((all, place) => placeCity(all, place).zones, []);
  const config = normalizeConfig({ schemaVersion: 2, home: places[0], zones, onboardingComplete: true });
  config.presets = presetNames.map(name => ({ id: name, name, ...createPresetSnapshot(config) }));
  return normalizeConfig(config);
}

test('cities join their timezone within the limits', () => {
  const { zones } = makeConfig([PARIS]);
  assert.equal(placeCity(zones, PARIS).status, 'duplicate');
  assert.equal(placeCity(zones, TOKYO).zones.length, 2);
  assert.deepEqual(placeCity(zones, inParis('Lyon'), { home: true }).zones[0].cities.map(city => city.city), ['Lyon', 'Paris']);
  assert.equal(zones[0].cities.length, 1, 'the original zones are not changed');

  const full = makeConfig([PARIS, inParis('Lyon'), inParis('Nice')]).zones;
  const refused = placeCity(full, inParis('Marseille'), { home: true });
  assert.equal(refused.status, 'cityLimit', 'a new home never drops a grouped city');
  assert.equal(refused.zones, full);

  const others = [...new Set(cities.map(city => city.tz))].filter(tz => tz !== TOKYO.tz).slice(0, MAX_TIMEZONES);
  const wall = makeConfig(others.map(tz => cities.find(city => city.tz === tz))).zones;
  assert.equal(placeCity(wall, TOKYO).status, 'zoneLimit');
});

test('grouping offers every remaining city and searches only those', () => {
  const newYork = cities.find(city => city.city === 'New York');
  const { zones: [zone] } = makeConfig([newYork]);
  const offered = getGroupableCities(cities, zone);
  assert.equal(offered.length, cities.filter(city => city.tz === zone.tz).length - 1);
  assert.ok(!offered.includes(newYork));

  const entries = cities.map(city => createSearchEntry(city, { countries: city.country === 'US' ? ['United States'] : [] }));
  const allowed = entries.filter(entry => offered.includes(entry.item));
  assert.ok(searchEntries(allowed, 'united states').length > 0);

  assert.deepEqual(getGroupableCities(cities, makeConfig([PARIS, inParis('Lyon'), inParis('Nice')]).zones[0]), []);
  assert.deepEqual(getGroupableCities(cities, undefined), []);
});

test('an edited preset no longer matches the clocks on screen', () => {
  const config = makeConfig([PARIS, TOKYO], ['Work']);
  const [preset] = config.presets;
  assert.equal(matchesPreset(config, preset), true);
  assert.equal(matchesPreset({ ...config, zones: config.zones.slice(0, 1) }, preset), false);
  assert.equal(matchesPreset({ ...config, use24h: true }, preset), false);
});

test("keeping this device's clocks keeps presets from every device", () => {
  const thisDevice = makeConfig([TOKYO], ['Desk']);
  const synced = makeConfig([PARIS], ['Work', 'Trip']);
  const adopted = normalizeConfig({ ...synced, storageMode: 'sync', presets: [...synced.presets, ...thisDevice.presets] });
  const kept = restoreConfig(thisDevice, adopted);
  assert.deepEqual(kept.zones, thisDevice.zones);
  assert.deepEqual(kept.presets.map(preset => preset.name), ['Work', 'Trip', 'Desk']);
  assert.equal(kept.storageMode, 'sync');
});

test('undoing an import restores clocks and presets', () => {
  const previous = makeConfig([PARIS, TOKYO], ['Work']);
  assert.deepEqual(restoreConfig(previous, { presets: previous.presets, storageMode: 'local' }), previous);
});
