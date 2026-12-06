import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const files=readdirSync('tests/core').filter(name=>name.endsWith('.test.mjs')).map(name=>`tests/core/${name}`);
const result=spawnSync(process.execPath,['--test',...files],{stdio:'inherit'});process.exit(result.status??1);
