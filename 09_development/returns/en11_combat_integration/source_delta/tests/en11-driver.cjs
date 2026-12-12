require('../dist/js/en11-data.js');
for(const name of ['battle-common','reboot04-engine','battle-strength','battle-prism','battle-growth','battle-heat','battle-ember','battle-knot','battle-gravity',
 'reboot04-tactics','battle-shared-cards','relic-data','enemy-data','enemy-battle','reboot04-transaction','reboot04-rules','reboot04-relic-data',
 'reboot04-relics','reboot04-frontline','reboot04-battle','reboot04-fixture'])require('../dist/js/'+name+'.js');
const B=Reboot04Battle,D=RPG.EnemyData,T=Reboot04Transaction;
module.exports={B,D,T};
