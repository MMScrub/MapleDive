// v0.1 Classic World selection. See SOURCES.md for scope and credits.
// Each compact record is "editorial tier + canonical name / optional aliases".
// Link by canonical name so repeated appearances never create duplicate answers.
export const entries = []
export const questions = []
const byName = new Map()
function group(kind, records, fields = {}) {
  return records.split('|').map(record => {
    const [name, ...aliases] = record.slice(1).split('~')
    if (byName.has(name)) throw new Error('Duplicate entry ' + name)
    const entry = { name, aliases, tier: Number(record[0]), kind, ...fields }
    byName.set(name, entry)
    entries.push(entry)
    return name
  })
}
function ask(id, prompt, ...lists) {
  const answers = [...new Set(lists.flat())]
  for (const name of answers) {
    if (!byName.has(name)) throw new Error(id + ': unknown ' + name)
  }
  questions.push({ id, prompt, answers })
}
const select = predicate => entries.filter(predicate).map(e => e.name)
const kind = k => select(e => e.kind === k)

// Standard field levels, not special instance variants.
const field = (minLevel, maxLevel, names) => group('monster', names, {minLevel, maxLevel})
const early = field(1, 19, '1Snail~Green Snail|1Blue Snail|3Shroom|2Red Snail|2Stump|1Slime~Green Slime|1Pig|1Orange Mushroom~Orange Mush|2Ribbon Pig|3Dark Stump|3Octopus|2Green Mushroom|3Bubbling|3Axe Stump|2Blue Mushroom|5Ghost Stump')
const middle = field(20, 29, '2Mano|3Stirge|3Jr. Necki~Junior Necki|2Horny Mushroom~Horned Mushroom|4Dark Axe Stump|3Wooden Mask|4Rocky Mask|2Zombie Mushroom|2Wild Boar|2Evil Eye|3Iron Hog|4Fairy~Fairy 2~Fairy 3~Fairy 4')
const advanced = field(30, 49, '3Ligator|2Fire Boar|3Curse Eye|3Jr. Wraith~Junior Wraith|4Jr. Boogie~Junior Boogie~Jr Boogie 1~Jr Boogie 2|3Stumpy|3Lupin|4Lorang|4Glowshroom|3Cold Eye|1Mushmom~Mush Mom|5Raffle|3Zombie Lupin|5Golden Stirge|5Aqumander|4Skeledog|2Copper Drake|5Echopus|4Tortie|4Mummydog|5Rafflesia|4Shade|2Wraith|4Clang')
const deep = field(50, 80, "2Drake|5Duskmander|4King Clang|3Croco|4Myewood|4Malady|3Zombie Mushmom~ZMM|4Rotten Mushroom|2Stone Golem|4Skeleton Soldier|3Dark Stone Golem~DSG|5Sporewood|3Red Drake|5Rotten Mushmom|4Wild Kargo|5Officer Skeleton|4Tauromacis|5Commander Skeleton|4Taurospear|2Jr. Balrog~Junior Balrog~Jr Rog")
group('monster', "1King Slime|3Darkwood|5Darkwood's Clone|3Moon Bunny")
const bosses = ['King Slime','Mano','Mushmom','Darkwood','Stumpy','King Clang','Shade','Rotten Mushmom','Zombie Mushmom','Jr. Balrog']
const weak = {
  Lightning: ['Slime','Octopus','Bubbling','Iron Hog','Lorang','Aqumander','Echopus','Clang','King Clang'],
  Fire: ['Darkwood','Stump','Dark Stump','Axe Stump','Ghost Stump','Dark Axe Stump','Ligator','Jr. Wraith','Stumpy','Cold Eye','Mushmom','Raffle','Rafflesia','Croco','Myewood','Sporewood','Rotten Mushmom'],
  Holy: ['Zombie Mushroom','Jr. Wraith','Zombie Lupin','Skeledog','Mummydog','Shade','Wraith','Malady','Zombie Mushmom','Rotten Mushroom','Skeleton Soldier','Dark Stone Golem','Sporewood','Rotten Mushmom','Officer Skeleton','Commander Skeleton','Jr. Balrog'],
  Ice: ['Fire Boar','Copper Drake','Duskmander','Red Drake','Tauromacis','Taurospear']
}
ask('victoria','Name a monster on Victoria Island, including party quests.', early, middle, advanced, deep, ['King Slime','Darkwood',"Darkwood's Clone",'Moon Bunny'])
ask('starter','Name a field monster below level 20.', early)
ask('twenties','Name a level 20–29 field monster.', middle)
ask('training','Name a level 30–49 field monster.', advanced)
ask('danger','Name a level 50+ monster.', deep, ['Darkwood',"Darkwood's Clone"])
ask('boss','Name a Classic World boss, including party bosses.', bosses)
for (const [element, names] of Object.entries(weak)) {
  ask('weak-' + element, 'Name a monster weak to ' + element + '.', names)
}

const towns = {
  Henesys: '2Rina|1Chief Stan~Stan|2Mrs. Ming Ming~Ming Ming|2Camila|2Jay|2Bruce|1Maya|3Vicious|3Doofus|4Karl|3Sam|3Luna|5Denma the Owner~Denma|4Dr. Feeble|4Natalie|5Brittany|5Ms. Tan|2Pia|4Cloy|4Mr. Lee|3Luke|3Casey|4Arthur|4Tommy|5Bianca|4Raymond|4Oak|4Flint|3Jenny|2Tory|1Athena Pierce~Athena|4Trainer Frod~Frod|3Trainer Bartos~Bartos',
  Ellinia: '3Francois|2Arwen the Fairy~Arwen|2Rowen the Fairy~Rowen|3Shane|4Mr. Park|2Betty|2Wing the Fairy~Wing|4Flora the Fairy~Flora|5Serabi the Fairy~Serabi|4Len the Fairy~Len|4Joel|4Cherry|4Rooney|3El Moth|1Grendel the Really Old~Grendel|3Lyn the Librarian~Lyn',
  Perion: '2Blackbull|1Manji|3Mr. Thunder|4Silas Irons~Silas|4Mr. Wang|2Ayan|3River|3Harry|4Arturo|3Sophia|4Mike|1Dances with Balrog~Dances with Balrogs',
  'Kerning City': '2JM From tha Streetz~JM~JM From the Streets|2Alex|1Shumi|4Mong from Kong~Mong|4Mr. Hong|2Nella|1Icarus|4Cutthroat Manny~Manny|3Don Hwang|4Dr. Faymus|5Don Giovanni|3Andre|4Chris|3Roxy|3Jack|2Jake~Jake the Subway Worker|4The Ticket Gate~Ticket Gate|4Jane Doe|4Scarlett|4Max|4Weston|3Ben|4Alston|5Whitney|1Lakelis|4Chun Ji|4Mr. Pickall|3Tulcus|1Dark Lord',
  Sleepywood: '3Chrishrama|3Sabitrama|4Mr. Oh|4Eurek the Alchemist~Eurek|4Hotel Receptionist|5Mysterious Statue|4Mr. Sweatbottom|3Mr. Wetbottom',
  'Lith Harbor': '3Mina|3Natasha|3Silver|1Olaf|2Jane|2John|2Teo|2Phil|4Pason|4Paul|3Chef|4Kirdan|4Mr. Goldstein|3Mr. Kim|4Mariel|5Inky'
}
// Multiple towns can share the same service. Keep one canonical answer per service.
group('npc','2Regular Cab~Cab~Taxi|3VIP Cab~VIP Taxi|3Maple Administrator~Maple Admin|4Community Board|4Doorbell|5Mailbox|4Woodcrafting Station|4Leatherworking Station|4Weaponcrafting Station|4Arcane Station|4Sewing Machine|3Anvil')
const services = {
  Henesys: ['Regular Cab','Maple Administrator','Community Board','Doorbell','Mailbox','Woodcrafting Station','Leatherworking Station'],
  'Kerning City': ['Regular Cab','Maple Administrator','Community Board','Doorbell','Mailbox','Weaponcrafting Station','Leatherworking Station'],
  Ellinia: ['Regular Cab','VIP Cab','Arcane Station','Woodcrafting Station','Sewing Machine'],
  Perion: ['Regular Cab','Anvil','Weaponcrafting Station'],
  Sleepywood: ['Regular Cab','VIP Cab','Arcane Station'],
  'Lith Harbor': ['VIP Cab','Maple Administrator']
}
for (const [town, records] of Object.entries(towns)) {
  group('npc', records, {town})
  if (['Sleepywood','Lith Harbor'].includes(town)) continue
  ask('npc-' + town.split(' ')[0], 'Name an NPC in the ' + town + ' area, including interiors.', select(e => e.town === town), services[town])
}
const otherShops = group('npc','4Valen|3Mobile Store~24 Hr Mobile Store~24 Hour Mobile Store|4Luma|5Nyroth|5Sylka|4Torin')
ask('merchant','Name a Victoria Island area shopkeeper.', otherShops, ['Mina','Natasha','Silver','Doofus','Flint','Karl','Luna','Oak','Raymond','Sam','El Moth','Flora the Fairy','Len the Fairy','Serabi the Fairy','Arturo','Harry','River','Ben','Cutthroat Manny','Don Hwang','Dr. Faymus','Max','Tulcus','Weston','Mr. Sweatbottom'])
ask('npc-sleepy','Name an NPC in Sleepywood or Lith Harbor.',services.Sleepywood,services['Lith Harbor'], select(e => ['Sleepywood','Lith Harbor'].includes(e.town)))
const maps = group('map','1Henesys~Hene|1Ellinia|1Perion|1Kerning City~Kerning|2Sleepywood|2Lith Harbor|3Florina Beach|2Amherst|2Southperry|3Mushroom Town|4Forgotten Hollow')
const route = group('map','1Ant Tunnel I~Ant Tunnel 1|2Ant Tunnel II~Ant Tunnel 2|3Ant Tunnel III~Ant Tunnel 3|3Ant Tunnel IV~Ant Tunnel 4|4Dark Cave|5Dangerous Steam|4Deep Ant Tunnel I~Deep Ant Tunnel 1|4Deep Ant Tunnel II~Deep Ant Tunnel 2|3Ant Tunnel Park')
ask('town','Name a town on Maple Island, Victoria Island or its nearby beach.',maps)
ask('route','Name a map between Sleepywood and Ant Tunnel Park, excluding the endpoints.', route.slice(0, -1))

const jobs = group('job', '2Fighter|4Page|2Spearman|2Hunter|4Crossbowman~Xbowman|1Assassin~Sin|2Bandit~Dit|1Cleric|1Wizard (Ice/Lightning)~IL~IL Wizard~Ice Lightning~Ice Lightning Wizard~Ice Wizard|3Wizard (Fire/Poison)~FP~FP Wizard~Fire Poison~Fire Poison Wizard~Fire Wizard')
ask('job','Name a second job available at level 30.', jobs)
const skills = {
  Warrior: [
    '4Improved HP Recovery|3Max HP Increase|5Precise Strikes|2Iron Body|1Power Strike|1Slash Blast',
    '2Sword Mastery|3Axe Mastery|4Final Attack: Sword|4Final Attack: Axe|2Sword Booster|3Axe Booster|1Rage|2Rush|4Blunt Weapon Mastery~BW Mastery|5Final Attack: Blunt Weapon|4Blunt Weapon Booster~BW Booster|3Threaten|2Spear Mastery|3Polearm Mastery|4Final Attack: Spear|4Final Attack: Polearm|3Spear Booster|3Polearm Booster|3Iron Will'
  ],
  Magician: [
    '4Improved MP Recovery|3Max MP Increase|1Magic Guard~MG|3Magic Armor~Magic Armour|2Energy Bolt|1Magic Claw',
    '3MP Eater|2Meditation~Medi|1Teleport~Tele|4Slow|2Fire Arrow|4Poison Breath|2Cold Beam|1Thunder Bolt~TB|1Heal|4Invincible|2Bless|3Holy Arrow'
  ],
  Bowman: [
    '2Critical Shot|4The Eye of Amazon~Eye of Amazon|2Focus|4Power Knockback~PKB|2Arrow Blow|1Double Shot',
    "2Bow Mastery|5Amazon's Judgement~Amazon's Judgment|3Final Attack: Bow|2Bow Booster|2Soul Arrow: Bow|1Arrow Bomb|3Crossbow Mastery|4Final Attack: Crossbow|3Crossbow Booster|4Soul Arrow: Crossbow|3Iron Arrow"
  ],
  Thief: [
    '3Nimble Body|3Keen Eyes|4Disorder|1Dark Sight|2Double Stab|1Lucky Seven~Lucky 7',
    '2Claw Mastery|2Critical Throw|5Critical Recovery|2Claw Booster|1Haste|3Drain|3Dagger Mastery|5Nimble Recovery|3Dagger Booster|3Steal|2Savage Blow'
  ]
}
for (const [branch, sets] of Object.entries(skills)) {
  sets.forEach((records, i) => group('skill', records, {branch, job: i + 1}))
  ask('skills-' + branch, 'Name a first or second job skill in the ' + branch + ' branch.', select(e => e.branch === branch))
}
ask('first-skill','Name a first job skill from any class.', select(e => e.job === 1))
ask('second-skill','Name a second job skill from any class.', select(e => e.job === 2))

const quests = group('quest', "3Stirge Phobia|4First Greeting with Jake, the Town Resident~First Greeting with Jake|3The Reason Behind the Mushroom Studies|2I Need to Find My Daughter 1~I Need to Find My Daughter|4I Need to Find My Daughter 2|4Make a Match Cards Set|2Mrs. Ming Ming's First Worry|3Mrs. Ming Ming's Second Worry|3Estelle's Request|4Estelle's Special Sauce|2Pia and the Blue Mushroom|2Luke the Security Guy|1The Old Snail|3Hero of the Story|2Snail Hunt|4What I Learned About Snails|3I Need Help on My Homework!|2How to Enjoy Mushrooms|4How to Enjoy Mushrooms Even More|4Axes in the North Forest|5Kindling for the Stewpot|4A Stew With a Kick|4Hot Off the Field|5The Filing Error|4Chief Stan's Signature|3Don Hwang's Request|2Shumi's Request|3Andre's Request|1I'm Bored 1~I'm Bored|3I'm Bored 2|2Alex's Request|3Talking to Stan|2Mother's Gold Watch|2Proof of Companionship|4Dr. Faymus's Request|3The Stump Horror Story|1Fixing Blackbull's House|2Searching for Fossils|4Delivering a Box of Fossils|4Research on Plant Fossils|4Research on Animal Fossils|4Transporting Drake's Skull|5Progress on Fossil Research|3Planting Trees|4The Smell Below")
ask('quest','Name a Victoria Island quest with a minimum level under 30.', quests)

const lowMagic = group('weapon', "3Beginner's Wooden Wand|1Wooden Wand|3Hardwood Wand|3Metal Wand|2Ice Wand|1Wooden Staff|3Emerald Staff|3Sapphire Staff|4Old Wooden Staff|2Wizard Staff")
const highMagic = group('weapon','2Mithril Wand|2Wizard Wand|2Fairy Wand|1Cromi~Cromi Wand|4Evil Tale|4Angel Wings|3Arc Staff|4Thorns|3Evil Wings')
const thiefWeapons = group('weapon','2Reef Claw|4Halfmoon Zamadar|3Gephart|2Korean Fan|5Bazlud|3Plastic Bottle|3Sai|5Sworn Brother Dagger|4Adamantium Guards|3Mithril Guards|3Steel Guards|3Bronze Guardian|3Dark Guardian|3Silver Guardian|4Adamantium Avarice|4Blood Avarice|3Dark Avarice|4Steel Avarice|4Blood Slain|3Dark Slain|4Sapphire Slain|4Steel Slain|4Blood Gigantic|5Bronze Gigantic|4Dark Gigantic|5Sapphire Gigantic|3Black Scarab|4Blue Scarab|4Brown Scarab|4Green Scarab|4Cass|3Shinkita|5Honorbound|4Deadly Fin|5Serpent’s Coil|4Golden River|3Kandine')
const warriorWeapons = group('weapon',"2Gladius|3Fireman's Axe|3War Hammer|3Blue Axe|4Mithril Maul|3Scimitar|3Forked Spear|4Mithril Pole Arm")
ask('magic-weapon','Name a wand or staff.', lowMagic, highMagic)
ask('weapon','Name a level 30+ wand, staff, claw or dagger.', highMagic, thiefWeapons)
const moreWeapons = group('weapon','3Ryden|4Eagle Crow|4Lollipop|4Newspaper Sword|5Aluminum Baseball Bat')
ask('weapon30','Name a level 30 weapon from any class.', moreWeapons, warriorWeapons, ['Cass'], ['Mithril Wand','Reef Claw','Adamantium Guards','Mithril Guards','Steel Guards'])

const stock = group('use','1Apple|2Egg|3Pet Food|2Orange|1Red Potion~Red Pot|2Meat|2Lemon|1Orange Potion~Orange Pot|1Blue Potion~Blue Pot|1White Potion~White Pot|2Return Scroll - Nearest Town~Nearest Town Scroll|3Return Scroll to Lith Harbor~Lith Harbor Scroll|3Speed Potion|3Subi Throwing Stars~Subi|2Warrior Potion|5Sky-blue Wooden Chair|3Arrows for Bows~Bow Arrows~Arrow for Bow|4Arrows for Crossbows~Crossbow Arrows~Arrow for Crossbow')
ask('mina',"Name a USE item in Mina’s Lith Harbor launch stock.",stock)
group('use','5Lemona|5Shoes Speed Scroll: Intermediate~Scroll for Shoes for Speed 60%~Shoes Speed 60%~Shoes Speed Scroll 60%~Shoe Speed Scroll~Shoes Speed Scroll~Scroll for Shoes Speed~Shoes for Speed 60%')
group('weapon','4Fork on a Stick|3Sword')
group('armor','4White Undershirt')
group('etc',"4Diamond Ore|4Amethyst Ore|5Omok Table|5Very Dry Branch|2Orange Mushroom Cap|3Bronze Ore|1Snail Shell|4Garnet Ore|2Tree Branch|4Emerald Ore|1Squishy Liquid|2Slime Bubble|4Orihalcon Ore|4Sapphire Ore|5Omok Piece: Slime~Slime Omok Piece|2Pig's Head|3Stiff Feather|2Leather|4Animal Fur Bundle|3Gold Ore|4Topaz Ore|2Pig's Ribbon|4Mithril Ore")
const arrows = ['Arrows for Bows','Arrows for Crossbows']
export const drops = {
  Snail: [...arrows,'White Undershirt','Sword','Snail Shell','Red Potion','Bronze Ore','Garnet Ore'],
  Stump: [...arrows,'Omok Table','Wooden Staff','Very Dry Branch','Tree Branch','Red Potion','Bronze Ore','Emerald Ore','Wooden Wand'],
  'Orange Mushroom': [...arrows,'Diamond Ore','Orange Mushroom Cap','Red Potion','Bronze Ore'],
  Slime: [...arrows,'Fork on a Stick','Squishy Liquid','Slime Bubble','Red Potion','Orihalcon Ore','Sapphire Ore','Lemona','Omok Piece: Slime'],
  Pig: [...arrows,'Shoes Speed Scroll: Intermediate',"Pig's Head",'Stiff Feather','Leather','Red Potion','Animal Fur Bundle','Gold Ore','Topaz Ore'],
  'Ribbon Pig': [...arrows,'Amethyst Ore','Lemon',"Pig's Ribbon",'Stiff Feather','Leather','Animal Fur Bundle','Mithril Ore',"Pig's Head"]
}
ask('drops-pig','Name a reported drop from Pig or Ribbon Pig.',drops.Pig,drops['Ribbon Pig'])
// Classic community-confirmed upgrade scrolls only. Keep grades distinct.
group('use',[
 '3Topwear HP Scroll: Intermediate~Topwear HP 60%~Topwear HP Scroll~Scroll for Topwear for HP 60%',
 '4Overall Armor DEF Scroll: Intermediate~Overall DEF 60%~Overall Armor DEF Scroll~Scroll for Overall Armor for DEF 60%',
 '2Gloves Magic Attack Scroll: Intermediate~Gloves Magic Attack 60%~Scroll for Gloves for Magic Attack 60%~Gloves MA 60%~GMA 60%~Gloves for Magic Attack 60%~Gloves Magic Attack Scroll 60%',
 '5Gloves Magic Attack Scroll: Greater~Gloves Magic Attack 10%~Scroll for Gloves for Magic Attack 10%~Gloves MA 10%~GMA 10%~Gloves for Magic Attack 10%~Gloves Magic Attack Scroll 10%',
 '4Claw Attack Scroll: Greater~Claw Attack 10%~Claw ATT 10%~Claw Attack Scroll~Scroll for Claw for ATT 10%',
 '5Pet Equip Speed Scroll: Intermediate~Pet Speed 60%~Pet Equip Speed Scroll~Scroll for Pet Equip for Speed 60%'
].join('|'))
group('etc','2Iron Ore|1Blue Snail Shell|1Red Snail Shell|3Silver Ore|4Opal Ore')
group('gear','5Razor|4Blue One-lined T-Shirt|5Leather Purse')
drops['Blue Snail']=[...arrows,'Iron Ore','Blue Snail Shell','Red Potion','Amethyst Ore','Topwear HP Scroll: Intermediate','Razor','Blue One-lined T-Shirt']
drops['Red Snail']=[...arrows,'Red Snail Shell','Silver Ore','Red Potion','Opal Ore','Overall Armor DEF Scroll: Intermediate','Leather Purse']
ask('drops-early','Name a reported drop from Slime, Stump, Snail, Blue Snail or Red Snail.',drops.Slime,drops.Snail,drops.Stump,drops['Blue Snail'],drops['Red Snail'])
ask('etc','Name an ETC drop from Pig, Ribbon Pig, Orange Mushroom, Slime, Stump or Snail.', [drops.Snail,drops.Stump,drops['Orange Mushroom'],drops.Slime,drops.Pig,drops['Ribbon Pig']].flat().filter(n=>byName.get(n).kind==='etc'))

// Direct required ingredients only. Keep inaccessible recipes out of play.
group('material','3Mithril Ingot|2Topaz|4Piece of Ice|2Screw~Screws|1Processed Wood|2Iron Ingot|3Blue Mushroom Cap|4Aquamarine|3Sapphire|3Diamond|5Fairy Wing~Fairy Wings')
export const recipes={
  'Wooden Wand':['Processed Wood'],
  'Hardwood Wand':['Processed Wood','Orange Mushroom Cap'],
  'Metal Wand':['Iron Ingot','Blue Mushroom Cap','Screw'],
  'Ice Wand':['Mithril Ingot','Piece of Ice','Screw'],
  'Mithril Wand':['Mithril Ingot','Aquamarine','Screw'],
  'Wizard Wand':['Mithril Ingot','Topaz','Screw'],
  'Fairy Wand':['Topaz','Sapphire','Diamond','Fairy Wing','Screw']
}
ask('materials-ore','Name an ore dropped by Snail, Slime or Pig.',[...drops.Snail,...drops.Slime,...drops.Pig].filter(item=>item.endsWith(' Ore')))
group('npc','2Cloto')
group('reward',"3Companion's Magic Box|2Squishy Shoes")
export const partyQuests = [{
  name:'First Time Together', location:'Kerning City', quest:'Proof of Companionship',
  npcs:['Lakelis','Cloto','Nella'], monsters:['Ligator','Curse Eye','Jr. Necki','King Slime','Slime'],
  rewards:["Companion's Magic Box"], reportedDrops:['Squishy Shoes']
}]
const kpq = partyQuests[0]
ask('kpq','Name a Kerning PQ NPC, monster or reported reward, including the entrance.',kpq.npcs,kpq.monsters,kpq.rewards,kpq.reportedDrops)

// Expansion 1. Independently checked Classic World facts and scope in SOURCES.md.
// Keep the original pool available for dated challenges and saved progress.
export const originalCount=questions.length
const encounters={
  undead:['Zombie Mushroom','Jr. Wraith','Zombie Lupin','Skeledog','Mummydog','Wraith','Shade','Zombie Mushmom','Rotten Mushroom','Skeleton Soldier','Sporewood','Rotten Mushmom','Officer Skeleton','Commander Skeleton'],
  ice:['Ligator','King Slime','Cold Eye','Raffle','Aqumander','Rafflesia','Drake','Croco','Malady','Commander Skeleton'],
  fire:['Fire Boar','King Slime','Copper Drake','Drake','Malady','Dark Stone Golem','Red Drake'],
  lightning:['Fairy','King Slime','Stumpy','Darkwood','Myewood','Tauromacis','Taurospear'],
  poison:['Curse Eye','Jr. Boogie','Rafflesia','Shade','Duskmander','Stone Golem','Rotten Mushroom','Dark Stone Golem','Sporewood','Rotten Mushmom','Green Mushroom','Commander Skeleton','Jr. Balrog'],
  projectile:['Stumpy','Lupin','Zombie Lupin','Tortie','Myewood','Sporewood','Red Drake','Jr. Balrog'],
  magic:['Tortie','Red Drake','Rotten Mushmom','Tauromacis','Taurospear','Jr. Balrog'],
  jump:['King Slime','Stumpy','Mushmom','King Clang','Darkwood','Zombie Mushmom','Rotten Mushmom']
}
ask('field-undead','Name an undead monster. A weakness to Holy alone doesn’t count.',encounters.undead)
ask('field-ice','Your Cold Beam hits for less. Name a monster that resists Ice.',encounters.ice)
ask('field-fire','Name a monster that resists the Fire element of Fire Arrow.',encounters.fire)
ask('field-lightning','Thunder Bolt is a bad matchup here. Name a monster resistant to Lightning.',encounters.lightning)
ask('field-poison','Name a monster that resists Poison or is immune to it.',encounters.poison)
ask('field-projectile','Dodge that shot! Name a monster with the Projectile attack tag.',encounters.projectile)
ask('field-magic','Name a monster with the Magic attack tag.',encounters.magic)
ask('boss-jump','Watch your footing! Name a boss with the Jump tag.',encounters.jump)
ask('field-test','Name a monster you could fight in a second job advancement test.',
  ['Evil Eye','Zombie Mushroom','Curse Eye','Horny Mushroom','Cold Eye','Blue Mushroom','Fire Boar','Lupin'])
ask('field-hollow','Name a monster with a Forgotten Hollow PQ variant, including invulnerable ones.',
  ['Glowshroom','Golden Stirge','Aqumander','Rafflesia','Duskmander','Myewood','Rotten Mushroom','Sporewood'])
ask('route-subway','Name a monster in Kerning City’s subway on Line 1 or Line 2.',
  ['Bubbling','Stirge','Jr. Wraith','Wraith','Jr. Necki'])
const beach=group('map','5A Look-Out Shed Around the Beach~Lookout Shed Around the Beach|3Clang and Lorang|2Hot Sand|3Lorang and Clang|4Lorang Lorang')
ask('route-florina','Name a map on Florina Road, including the beach town.',beach,['Florina Beach'])
const passage=group('map','3Another Sanctuary|2Bygone Days|2Decayed Tunnel I~Decayed Tunnel 1|3Decayed Tunnel II~Decayed Tunnel 2|4Decayed Tunnel III~Decayed Tunnel 3|4Dilapidated Tomb|5Lingering Regret|2Perilous Descent I~Perilous Descent 1|3Perilous Descent II~Perilous Descent 2|4Perilous Descent III~Perilous Descent 3|5Precipice of Darkness|3Rotting Shaft I~Rotting Shaft 1|4Rotting Shaft II~Rotting Shaft 2')
ask('route-passage','Name a Deep Passage map, including its town.',passage)

const wizardCore=['Teleport','MP Eater','Slow','Meditation']
const secondJobs={
  'Ice/Lightning Wizard':[...wizardCore,'Cold Beam','Thunder Bolt'],
  'Fire/Poison Wizard':[...wizardCore,'Fire Arrow','Poison Breath'],
  Cleric:['Teleport','MP Eater','Heal','Invincible','Bless','Holy Arrow'],
  Assassin:['Claw Mastery','Critical Throw','Claw Booster','Critical Recovery','Drain','Haste'],
  Bandit:['Dagger Mastery','Dagger Booster','Nimble Recovery','Haste','Steal','Savage Blow']
}
for(const [job,names] of Object.entries(secondJobs)){
  const key=job.split(' ')[0].replace('/','-')
  ask('skills-job-'+key,'Name a skill on the '+job+' second job skill tab.',names)
}

const snacks=group('use','1Fried Chicken|2Hot Dog|1Pizza|2Hamburger|4Hot Dog Supreme|3Unagi|3Salad|2Pure Water|4Cake')
ask('stock-snacks','You’re hungry in Ant Tunnel Park. Name a food or drink sold by the 24 Hr Mobile Store.',snacks)
const mobile=[...snacks,...arrows,'Subi Throwing Stars','Return Scroll - Nearest Town']
const sauna=[...arrows,'Subi Throwing Stars','Return Scroll - Nearest Town','Unagi','Pure Water','Red Potion','Orange Potion','White Potion','Blue Potion','Apple','Meat','Orange','Lemon','Egg','Return Scroll to Sleepywood']
ask('stock-shared','What can you buy at both the Sleepywood sauna and the Ant Tunnel Park mobile store?',mobile.filter(name=>sauna.includes(name)))
ask('materials-wand','Name a required ingredient used to craft a wand at crafting levels 2–8.',Object.values(recipes).flat())

ask('drops-scroll','Name an upgrade scroll dropped by Pig, Blue Snail, Red Snail, Dark Stump, Bubbling or Raffle.',
 [...drops.Pig,...drops['Blue Snail'],...drops['Red Snail']].filter(name=>name.includes(' Scroll:')),
 ['Gloves Magic Attack Scroll: Greater','Gloves Magic Attack Scroll: Intermediate','Claw Attack Scroll: Greater','Pet Equip Speed Scroll: Intermediate'])
