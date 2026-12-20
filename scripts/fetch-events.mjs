#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://sanjuan.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/sanjuan-events/archive/events-archive.json',
});
