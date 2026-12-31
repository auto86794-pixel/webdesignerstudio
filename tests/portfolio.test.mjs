import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { filterProjects,projects } from '../lib/portfolio.mjs';
test('exactly three approved real references',()=>assert.deepEqual(projects.map(p=>p.name),['TravelVia','AutoDealerCRM','TortaAI']));
test('all covers are packaged locally and verified URLs are HTTPS',()=>{for(const p of projects){assert.ok(existsSync('public'+p.image));assert.equal(new URL(p.url).protocol,'https:');}});
test('website filter returns TravelVia and TortaAI',()=>assert.deepEqual(filterProjects('website').map(p=>p.id),['travelvia','tortaai']));
test('webapp filter returns AutoDealerCRM',()=>assert.deepEqual(filterProjects('app').map(p=>p.id),['autodealercrm']));
test('all filter returns all three',()=>assert.equal(filterProjects('all').length,3));
