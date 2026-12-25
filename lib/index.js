import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.hex("#00c2ff")(`
╔───「 ›› Яevanhdyh - Baileys 」───⊱
│ ★ Version Baileys : 1.0.0
│ ★ Developer : Яevanhdyh ✶
│ ★ Contributing : PouCode Official
╚─────────────────────────⊱
Terimakasih yang sudah mau menggunakan baileys Яevanhdyh.
Join yuk biar ga ketinggalan info update baileys dari Яevanhdyh.
[ t.me/revanbaileys ]
`));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;