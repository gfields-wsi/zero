import {mkdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
mkdirSync('artifacts',{recursive:true});
const r=spawnSync(process.execPath,['--test','tests/*.test.mjs'],{stdio:'inherit'});process.exit(r.status??1);
