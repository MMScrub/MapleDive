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
ask('victoria','Name a Victoria Island monster, including creatures from past party quest events.', early, middle, advanced, deep, ['King Slime','Darkwood',"Darkwood's Clone",'Moon Bunny'])
ask('starter','Name a field monster below level 20.', early)
ask('twenties','Name a level 20–29 field monster.', middle)
ask('training','Name a level 30–49 field monster.', advanced)
ask('danger','Name a level 50+ monster. Darkwood’s summoned clone counts.', deep, ['Darkwood',"Darkwood's Clone"])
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
quests.push(...group('quest',"2Olaf's First Training|3Olaf's Second Training|4Phil's Call|3Teo's Weird Hobby|5Teo's Even Weirder Hobby"))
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
ask('mina',"Name an item Mina sells in Lith Harbor at launch.",stock)
group('use','5Lemona|5Shoes Speed Scroll: Intermediate~Scroll for Shoes for Speed 60%~Shoes Speed 60%~Shoes Speed Scroll 60%~Shoes for Speed 60%')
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
 '4Overall Armor DEF Scroll: Intermediate~Overall DEF 60%~Overall Armor DEF 60%~Scroll for Overall Armor for DEF 60%',
 '2Gloves Magic Attack Scroll: Intermediate~Gloves Magic Attack 60%~Scroll for Gloves for Magic Attack 60%~Gloves MA 60%~GMA 60%~Gloves for Magic Attack 60%~Gloves Magic Attack Scroll 60%',
 '5Gloves Magic Attack Scroll: Greater~Gloves Magic Attack 10%~Scroll for Gloves for Magic Attack 10%~Gloves MA 10%~GMA 10%~Gloves for Magic Attack 10%~Gloves Magic Attack Scroll 10%',
 '4Claw Attack Scroll: Greater~Claw Attack 10%~Claw ATT 10%~Claw Attack Scroll 10%~Scroll for Claw for ATT 10%',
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
ask('field-projectile','Name a monster that uses projectile attacks.',encounters.projectile)
ask('field-magic','Name a monster that uses magic attacks.',encounters.magic)
ask('boss-jump','Name a boss that can jump.',encounters.jump)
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

// Broad Classic World challenges. Keep the dated deck and old vote indices stable.
export const previousCount=questions.length
const numerals=['','I','II','III','IV','V','VI','VII','VIII','IX']
function challenge(id,prompt,kind,records){
  const names=records.split('|').map(raw=>{
    if(!/^[1-5]/.test(raw))return raw
    const name=raw.slice(1).split('~')[0]
    // Share the grade and old-style spellings across the two scroll dealers.
    if(name.endsWith(' Scroll: Lesser')){
      const base=name.split(' Scroll:')[0]
      raw+='~'+base+' 100%~Lesser '+base+' Scroll'
      const weapon=base.match(/^(.+?) (Magic Attack|Attack)$/)
      if(weapon){
        const [,type,stat]=weapon
        raw+='~Scroll for '+type+' for '+stat+' 100%~'+type+' 100%'
        raw+='~'+type+(stat==='Attack'?' ATT':' MA')+' 100%'
      }
    }
    const suffix=name.split(' ').at(-1)
    if(kind==='map'&&numerals.includes(suffix)){
      const stem=name.slice(0,-suffix.length)
      raw+='~'+stem+numerals.indexOf(suffix)
    }
    return group(kind,raw)[0]
  })
  ask(id,prompt,names)
}

challenge('gear-bow',"Name a bow in the Classic equipment list. Crossbows have their own category.",'gear',
  "3Beginner's War Bow|1War Bow|2Composite Bow|2Hunter's Bow|3Battle Bow|Ryden|4Red Viper|3Vaulter 2000|5Magical Destruction Bow|1Olympus|3Asianic Bow|4Blue Hinkel|4Golden Hinkel|4Red Hinkel")

challenge('gear-crossbow',"You picked Crossbowman. Name a crossbow.",'gear',
  "1Crossbow|2Battle Crossbow|3Balanche|3Mountain Crossbow|Eagle Crow|4Heckler|5Silver Crow|3Rower|5Golden Crow|4Gross Jaeger")

challenge('gear-stars',"Your Assassin needs a refill. Name a type of throwing star, including unusual projectiles.",'use',
  "3Hwabi Throwing Stars~Hwabi|2Icicle|1Ilbi Throwing Stars~Ilbi|3Kumbi Throwing Stars~Kumbi|3Mokbi Throwing Stars~Mokbi|2Snowball|1Steely Throwing Knives~Steely|Subi Throwing Stars|2Tobi Throwing Stars~Tobi|4Wolbi Throwing Stars~Wolbi|5Wooden Top")

challenge('gear-dagger',"Name a dagger.",'gear',
  "Razor|2Fruit Knife|5Beginner's Triangular Zamadar|2Triangular Zamadar|3Field Dagger|4Triple-Tipped Zamadar|4Coconut Knife|4Stinger|3Iron Dagger|3Forked Dagger|Cass|Reef Claw|Halfmoon Zamadar|Gephart|Korean Fan|Bazlud|Plastic Bottle|Sai|Shinkita|Honorbound|Sworn Brother Dagger|Deadly Fin|Serpent’s Coil|Golden River|Kandine")

challenge('gear-claw',"Name a claw for throwing stars. Include its color or metal when it has one.",'gear',
  "3Beginner's Garnier|1Garnier|2Gold Titans|3Mithril Titans|5Steel Titans|4Adamantium Igor|4Bronze Igor|3Steel Igor|2Meba|Adamantium Guards|Mithril Guards|Steel Guards|Bronze Guardian|Dark Guardian|Silver Guardian|Adamantium Avarice|Blood Avarice|Dark Avarice|Steel Avarice|Blood Slain|Dark Slain|Sapphire Slain|Steel Slain|Blood Gigantic|Bronze Gigantic|Dark Gigantic|Sapphire Gigantic|Black Scarab|Blue Scarab|Brown Scarab|Green Scarab")

challenge('gear-spear',"What could you use with Spear Mastery? Name a spear.",'gear',
  "1Spear|Fork on a Stick|2Fish Spear|Forked Spear|3Nakamaki|3Zeco|3Bamboo Spear|5Heavenpiercer|4Serpent’s Tongue|2Holy Spear|4Redemption")

challenge('gear-polearm',"Name a level 10–70 polearm. Snowboards and mops count.",'gear',
  "1Pole Arm|2Aqua Snowboard|4Iron Ball|3Studded Polearm|2Silver Snowboard|4Janitor's Mop|Mithril Pole Arm|3Axe Pole Arm|3Crescent Polearm|4Ascetic Path|5Indigo Mop|3White Mop|4Yellow Mop|2The Nine Dragons|5Skylar|4The Gold Dragon")

challenge('gear-axe',"Name a one-handed or two-handed axe requiring level 10–70.",'gear',
  "2Double Axe|2Battle Axe|3Scythe|3Mithril Axe|Fireman's Axe|5Dankke|4Blue Counter|4Green Paint Brush|4Kaiser|3Buck|5Black Paint Brush|4Hawkhead|5Mikhail|2Metal Axe|2Iron Axe|3Pickaxe|2Two-Handed Axe|Blue Axe|4Niam|4Sabretooth|3Bardiche|5The Rising|4The Shining|3Chrono")

challenge('gear-blunt',"Name a one-handed or two-handed blunt weapon requiring level 10–70.",'gear',
  "3Steel Pipe|Leather Purse|1Mace|3Red Brick|2Hammer|4Square Shovel|4Hard Briefcase|3Iron Mace|5Pointed Shovel|4Fusion Mace|2Pig Illustrated|2Plunger|Lollipop|War Hammer|4Blue Flowery Tube|3Heavy Hammer|5Jacker|5Purple Tube|4Iron Truncheon|5Red Flowery Tube|4Black Tube|3Knuckle Mace|2Frying Pan|3Emergency Rescue Tube|4Tamus|5Colorful Tube|4The Judgement~The Judgment|3Wooden Mallet|3Heavy Mace|4Square Hammer|4Monkey Wrench|Mithril Maul|4Sledgehammer|5Titan|3Spiked Mace|4Golden Mole|5The Blessing|5Gigantic Sledge")

challenge('gear-one-sword',"Name a level 10–70 one-handed sword.",'gear',
  "3Beginner's Long Sword|1Long Sword|5Pumpkin Basket|2Sabre|3Saw|2Machete|3Viking Sword|4Eloon|2Sky Blue Umbrella|Gladius|Newspaper Sword|4Cutlus|1Red Whip|3Traus|3Yellow Umbrella|2Bamboo Sword|4Beige Umbrella|2Hero's Gladius|5Jeweled Katar|4Green Umbrella|3Neocora|5Light Purple Umbrella|2Red Katana")

challenge('gear-two-sword',"Name a two-handed sword.",'gear',
  "1Wooden Sword|3Wooden Baseball Bat|2Two-Handed Sword|2Broadsword|Aluminum Baseball Bat|Scimitar|3Lionheart|4Zard|3Blade of Harmony|5Lion's Fang|4Sparta|2Doombringer")

challenge('gear-shield',"What goes in the shield slot? Wristguards count.",'gear',
  "1Stolen Fence|1Pan Lid|2Wooden Buckler|2Steel Shield|3Mithril Buckler|5Jurgen Wristguard|2Mystic Shield|4Nimble Wristguard|4Seclusion Wristguard|3Red Triangular Shield|2Manhole Cover|4Red Cross Shield|3Battle Shield|1Esther Shield|4Adamantium Tower Shield|4Mithril Tower Shield|3Steel Tower Shield|2Skull Shield|5Adamantium Legend Shield|4Silver Legend Shield|5Wooden Legend Shield|4Gold Ancient Shield|4Silver Ancient Shield|4Steel Ancient Shield")

challenge('gear-cape',"Name a cape. Include the color if it has one.",'gear',
  "1Old Raggedy Cape|2Black Justice Cape|3Blue Justice Cape|2Red Justice Cape|3White Justice Cape|2Blue Icarus Cape|3Green Icarus Cape|3Yellow Icarus Cape|4Black Napoleon|3Blue Napoleon|4Green Napoleon|3Red Napoleon|4White Napoleon|3Black Magic Cape|3Blue Magic Cape|4Red Magic Cape|4White Magic Cape|4Black Gaia Cape|5Blue Gaia Cape|5Red Gaia Cape|5White Gaia Cape")

challenge('gear-earring',"Name an item that goes in the earring slot.",'gear',
  "2Amethyst Earrings|1Single Earring|3Weighted Earrings|4Yellow Square|4Gold Earrings|2Leaf Earrings|4Red Cross Earrings|5Faded Maple Leaf Earrings|3Emerald Earrings|2Lightning Earrings|2Star Earrings|4Cat's Eye|3Sapphire Earrings|1Blue Moon|4Firefly Earrings|5Pansy Earrings|3Red-Hearted Earrings|4Skull Earrings|4Crystal Flower Earrings|5Holy Cross Earrings|4Henesys Earrings|3Kerning City Earrings|4Pink-Flowered Earrings|5Gold Drop Earrings|5Metal Silver Earrings")

challenge('gear-lv10',"Name a weapon that requires exactly level 10.",'gear',
  "Beginner's War Bow|War Bow|Crossbow|Beginner's Garnier|Garnier|Beginner's Triangular Zamadar|Triangular Zamadar|Spear|Pole Arm|Wooden Staff|Beginner's Wooden Wand|Wooden Wand|Double Axe|Steel Pipe|Beginner's Long Sword|Long Sword|Pumpkin Basket|Metal Axe|Wooden Mallet|Wooden Sword")

challenge('gear-lv50',"Name a weapon that requires exactly level 50.",'gear',
  "Olympus|Rower|Blood Slain|Dark Slain|Sapphire Slain|Steel Slain|Plastic Bottle|Sai|Shinkita|Serpent’s Tongue|The Nine Dragons|Cromi|Buck|Black Tube|Knuckle Mace|Jeweled Katar|The Rising|Golden Mole|Lion's Fang")

challenge('gear-lv70',"Name a weapon that requires exactly level 70.",'gear',
  "Blue Hinkel|Golden Hinkel|Red Hinkel|Gross Jaeger|Black Scarab|Blue Scarab|Brown Scarab|Green Scarab|Golden River|Kandine|Redemption|The Gold Dragon|Angel Wings|Mikhail|Colorful Tube|The Judgement|Red Katana|Chrono|Gigantic Sledge|Doombringer")

challenge('stock-karl',"What can you buy from Karl in Henesys?",'gear',
  "War Bow|Composite Bow|Hunter's Bow|Battle Bow|Crossbow|Battle Crossbow|Balanche|Mountain Crossbow|Sword|Leather Purse|Red Brick|Hard Briefcase|Plunger")

challenge('stock-flora',"Name a weapon Flora the Fairy sells in Ellinia.",'gear',
  "Wooden Wand|Hardwood Wand|Metal Wand|Ice Wand|Sapphire Staff|Wooden Staff|Emerald Staff|Old Wooden Staff|Wizard Staff|Mace|Iron Mace|Fusion Mace|Sky Blue Umbrella")

challenge('stock-river',"Name a weapon or shield River sells in Perion.",'gear',
  "Long Sword|Sabre|Viking Sword|Machete|Eloon|Field Dagger|Coconut Knife|Iron Dagger|Battle Axe|Mithril Axe|Mace|Iron Mace|Fusion Mace|Wooden Sword|Two-Handed Sword|Broadsword|Metal Axe|Iron Axe|Two-Handed Axe|Wooden Mallet|Heavy Mace|Square Hammer|Spear|Fork on a Stick|Pole Arm|Iron Ball|Studded Polearm|Wooden Buckler|Mithril Buckler|Steel Shield|Red Triangular Shield")

challenge('stock-manny',"Name a weapon Cutthroat Manny sells in Kerning City.",'gear',
  "Long Sword|Square Shovel|Triangular Zamadar|Field Dagger|Triple-Tipped Zamadar|Pointed Shovel|Coconut Knife|Stinger|Iron Dagger|Forked Dagger|Wooden Sword|Metal Axe|Wooden Mallet|Spear|Fork on a Stick|Pole Arm|Garnier|Steel Titans|Steel Igor|Meba")

challenge('stock-valen',"What does Valen sell on Florina Beach?",'use',
  "Red Potion|Orange Potion|White Potion|Blue Potion|Apple|Egg|Fried Chicken|Meat|Hot Dog|Pizza|Hamburger|Hot Dog Supreme|Unagi|2Ice Cream Pop|Orange|Lemon|Salad|Pure Water|2Red Bean Sundae|Cake|5Watermelon|Pet Food|Arrows for Bows|Arrows for Crossbows|Subi Throwing Stars")

challenge('stock-luma',"Name an item Luma sells in the Cave Fairy Store.",'use',
  "Red Potion|Orange Potion|White Potion|Blue Potion|Lemon|Unagi|3Orange Juice|4Grape Juice|Return Scroll - Nearest Town|5Return Scroll to Forgotten Hollow~Forgotten Hollow Scroll|Arrows for Bows|Arrows for Crossbows|Subi Throwing Stars")

challenge('stock-tulcus',"You found Tulcus on Warning Street. Which Lesser scroll could you buy?",'use',
  "1Hat Accuracy Scroll: Lesser|2Hat HP Scroll: Lesser|3Hat MP Scroll: Lesser|3Topwear DEF Scroll: Lesser|3Overall Armor DEF Scroll: Lesser|5Bottomwear DEF Scroll: Lesser|4Shoes Evasion Scroll: Lesser|2Shield DEF Scroll: Lesser|4Cape Weapon Def. Scroll: Lesser|5Cape Magic Def. Scroll: Lesser|4Cape Accuracy Scroll: Lesser")

challenge('stock-moth',"Name a Lesser scroll sold by El Moth.",'use',
  "1One-Handed Sword Attack Scroll: Lesser|3One-Handed Axe Attack Scroll: Lesser|5One-Handed Blunt Weapon Attack Scroll: Lesser|2Dagger Attack Scroll: Lesser|1Wand Magic Attack Scroll: Lesser|1Staff Magic Attack Scroll: Lesser|3Two-handed Sword Attack Scroll: Lesser|4Two-handed Axe Attack Scroll: Lesser|5Two-handed Blunt Weapon Attack Scroll: Lesser|3Spear Attack Scroll: Lesser|2Polearm Attack Scroll: Lesser|3Bow Attack Scroll: Lesser|3Crossbow Attack Scroll: Lesser|1Claw Attack Scroll: Lesser")

challenge('route-island',"Name a map on Maple Island. Shops count.",'map',
  "3A Split Road|4East Entrance to Mushroom Town|Mushroom Town|4Mushroom Town - West Entrance|4Mushroom Town Townstreet|2Snail Hunting Ground I|2Snail Hunting Ground II|2Snail Hunting Ground III|Southperry|5Southperry Armor Store|Amherst|4Amherst Department Store|4Amherst Townstreet|4Amherst Weapon Store|4Dangerous Forest|5Hunting Ground Middle of the Forest I|5Hunting Ground Middle of the Forest II|4In a Small Forest|2Mushroom Garden|4Snail Field of Flowers|4Snail Garden|3The Field East of Amherst|3The Field West of Amherst|5Tomato Field")

challenge('route-warning',"Name a map in Warning Street.",'map',
  "3Dangerous Croko I|4Dangerous Croko II|2Deep Valley I|3Deep Valley II|4Deep Valley III|2Henesys Dungeon Entrance|2Perion Dungeon Entrance|2The Burnt Land I|3The Burnt Land II|3The Burnt Land III|3The Burnt Land IV|4The Burnt Land V|5The Road to the Dungeon|3The Swamp of Despair I|4The Swamp of Despair II|5The Swamp of Despair III")

challenge('route-shallow',"Name a Shallow Passage map. Towns count, PQ instances don’t.",'map',
  "3Cave Fairy Sanctuary|3Cave Fairy Store|4Forbidden Entrance|3Forgotten Dungeon Tunnel|2Forgotten Entrance I|3Forgotten Entrance II|4Forgotten Entrance III|Forgotten Hollow|2Primeval Forest I|3Primeval Forest II|4Primeval Forest III|5The End of Fleeting Light|5The Faded Canopy|4The Faded Threshold")

challenge('route-dungeon',"Name a map in the Dungeon region. The hotel counts.",'map',
  "3Another Entrance|4Another Path|Ant Tunnel I|Ant Tunnel II|Ant Tunnel III|Ant Tunnel IV|Ant Tunnel Park|2Damp Forest|4Damp Tree-Forest|Dangerous Steam|Dark Cave|Deep Ant Tunnel I|Deep Ant Tunnel II|3Deep Forest|1Drake Hunting Ground|2Drake's Meal Table|5Hunting Ground in the Deep Forest I|4Hunting Ground in the Deep Forest II|3Regular Sauna|2Sanctuary Entrance I|3Sanctuary Entrance II|3Sanctuary Entrance III|4Sanctuary Entrance IV|2Sleepy Dungeon I|3Sleepy Dungeon II|3Sleepy Dungeon III|3Sleepy Dungeon IV|3Sleepy Dungeon V|Sleepywood|2Sleepywood Hotel|4Swampy Land in a Deep Forest|2The Cave of Evil Eye I|3The Cave of Evil Eye II|3The Cave of Evil Eye III|2The Cave of Evil Eye IV|1The Cursed Sanctuary|4The Grave of Mushmom|5The Tunnel That Lost Light I|5The Tunnel That Lost Light II|4VIP Sauna|3Wild Kargo's Area")

challenge('route-hene',"Name a Victoria Island map with Henesys in its name.",'map',
  "4A Hill West of Henesys|4Forest West of Henesys|Henesys|3Henesys Department Store|3Henesys Hair Salon|1Henesys Hunting Ground I~HHG1|2Henesys Hunting Ground II~HHG2|3Henesys Hunting Ground III~HHG3|2Henesys Market|1Henesys Park|4Henesys Plastic Surgery|5Henesys Skin-Care|4Henesys Town Hall|5Henesys Townstreet|3Henesys Weapon Store|4The Forest East of Henesys|3The Hill East of Henesys|5The Rain-Forest East of Henesys|Henesys Dungeon Entrance")

challenge('route-forest',"Lost in the woods! Name a Victoria Road map containing the word “Forest” or “Tree”.",'map',
  "3Dungeon, Southern Forest I|3Dungeon, Southern Forest II|3Dungeon, Southern Forest III|3Dungeon, Southern Forest IV|Forest West of Henesys|5Kerning City Middle Forest I|5Kerning City Middle Forest II|5Kerning City Middle Forest III|4L Forest I|4L Forest II|4L Forest III|3Monkey Forest II|The Forest East of Henesys|2The Forest North of Ellinia|1The Forest of Wisdom|2The Forest South of Ellinia|The Rain-Forest East of Henesys|3The Tree That Grew I|4The Tree That Grew II|4The Tree That Grew III|5The Tree Tunnel At the Forest Up North|3Tree Dungeon, Forest Up North I|3Tree Dungeon, Forest Up North II|3Tree Dungeon, Forest Up North III|3Tree Dungeon, Forest Up North IV|4Tree Dungeon, Forest Up North IX|3Tree Dungeon, Forest Up North V|3Tree Dungeon, Forest Up North VI|3Tree Dungeon, Forest Up North VII|4Tree Dungeon, Forest Up North VIII|5Tree Dungeon, Monkey Forest I")

challenge('route-indoors',"Name a Victoria Road map with Store, Shop or Pharmacy in its name.",'map',
  "3Ellinia Department Store|2Ellinia Weapon Store|Henesys Department Store|Henesys Weapon Store|3Kerning City Pharmacy|4Kerning City Repair Shop|5Kerning City Self-Defence Item Store~Kerning City Self Defense Item Store|3Lith Harbor Armor Shop|4Lith Harbor Department Store|5Lith Harbor Weapon Shop|3Perion Department Store|2Perion Weapon Store")

challenge('route-rock',"Name a Victoria Road map with Rocky, Excavation or Remains in its name.",'map',
  "2East Rocky Mountain I|2East Rocky Mountain II|2East Rocky Mountain III|2East Rocky Mountain IV|2East Rocky Mountain V|2East Rocky Mountain VI|2East Rocky Mountain VII|5Excavation Site Camp|3Excavation Site I|3Excavation Site II|3Excavation Site III|5Remains Cliff|4Remains Tomb I|4Remains Tomb II|4Remains Tomb III|4Remains Tomb IV|3Rocky Road I|3Rocky Road II|3Rocky Road III|2West Rocky Mountain I|2West Rocky Mountain II|2West Rocky Mountain III|2West Rocky Mountain IV")

challenge('npc-island',"Name an NPC on Maple Island, including the shops.",'npc',
  "2Biggs|3Heena|2Lucas|3Nina|4Peter|2Pio|3Rain|1Roger|Sam|2Sen|2Sera|3Todd|4Lucy|4Pan|4Sid|1Shanks|5Bari|3Robin|5Yoona")

challenge('npc-services',"Name a cab or storage NPC in Victoria’s six main towns. Henesys Park counts.",'npc',
  "Regular Cab|VIP Cab|Mr. Hong|Mr. Kim|Mr. Lee|Mr. Oh|Mr. Park|Mr. Wang")

challenge('npc-instructors',"Time for a job change. Name a first job master or a second job test instructor on Victoria Island.",'npc',
  "Athena Pierce|Dances with Balrog|Grendel the Really Old|Dark Lord|3Bowman Job Instructor|4Magician Job Instructor|5Thief Job Instructor|3Warrior Job Instructor")

challenge('npc-beach',"Name an NPC in Florina Beach or Lith Harbor. Shopkeepers count.",'npc',
  "2Beth|4KC|4Rael|3Riel|4Roel|5Pison|Valen|VIP Cab|Maple Administrator|Mina|Natasha|Silver|Olaf|Jane|John|Teo|Phil|Pason|Paul|Chef|Kirdan|Mr. Goldstein|Mr. Kim|Mariel|Inky")

challenge('hunt-one-hit',"Your attack deals exactly 250 damage. Name a full-health field monster it can one-shot.",'monster',
  "Snail|Blue Snail|Shroom|Red Snail|Stump|Slime|Pig|Orange Mushroom|Ribbon Pig|Dark Stump|Octopus|Green Mushroom")

challenge('hunt-tank',"Name a field monster or boss with more than 5,000 base HP. Normal forms only.",'monster',
  "Mano|King Slime|Stumpy|Mushmom|Shade|King Clang|Darkwood|Zombie Mushmom|Stone Golem|Dark Stone Golem|Red Drake|Rotten Mushmom|Wild Kargo|Officer Skeleton|Tauromacis|Commander Skeleton|Taurospear|Jr. Balrog")

challenge('hunt-xp',"Name a non-boss field monster worth at least 150 base EXP.",'monster',
  "Myewood|Malady|Stone Golem|Rotten Mushroom|Skeleton Soldier|Dark Stone Golem|Sporewood|Red Drake|Wild Kargo|Officer Skeleton|Tauromacis|Commander Skeleton|Taurospear")

challenge('hunt-range',"Name a monster whose normal form spawns on at least 15 maps.",'monster',
  "Snail|Blue Snail|Shroom|Red Snail|Stump|Slime|Pig|Orange Mushroom|Ribbon Pig|Dark Stump|Green Mushroom|Axe Stump|Blue Mushroom|Jr. Necki|Horny Mushroom|Dark Axe Stump|Zombie Mushroom|Curse Eye|Lupin")

challenge('hunt-dodge',"Your attacks keep missing. Name a monster or boss with 35+ Avoidability in its normal form.",'monster',
  "Shade|King Clang|Zombie Mushmom|Red Drake|Rotten Mushmom|Wild Kargo|Officer Skeleton|Tauromacis|Commander Skeleton|Taurospear|Jr. Balrog")

challenge('hunt-def',"Name a non-boss with more physical than magic defense.",'monster',
  "Stump|Slime|Dark Stump|Bubbling|Axe Stump|Jr. Necki|Horny Mushroom|Dark Axe Stump|Rocky Mask|Wild Boar|Iron Hog|Ligator|Fire Boar|Curse Eye|Jr. Wraith|Glowshroom|Raffle|Aqumander|Tortie|Rafflesia|Wraith|Croco|Myewood|Stone Golem|Rotten Mushroom|Sporewood|Wild Kargo|Tauromacis")

challenge('hunt-magic',"Name a non-boss with more magic than physical defense.",'monster',
  "Red Snail|Octopus|Green Mushroom|Stirge|Wooden Mask|Zombie Mushroom|Evil Eye|Fairy|Lupin|Cold Eye|Zombie Lupin|Echopus|Duskmander|Malady|Dark Stone Golem|Taurospear")

challenge('build-small',"Name a first job skill with a max rank of 15. Ignore prerequisites.",'skill',
  "Precise Strikes|Improved HP Recovery|Max HP Increase|Improved MP Recovery|Magic Guard|Max MP Increase|Critical Shot|The Eye of Amazon|Power Knockback|Keen Eyes|Nimble Body")

challenge('build-big',"Which second job skill takes 30 SP to max from zero?",'skill',
  "Rage|Final Attack: Sword|Final Attack: Axe|Final Attack: Blunt Weapon|Threaten|Final Attack: Polearm|Iron Will|Final Attack: Spear|Arrow Bomb|Final Attack: Bow|Iron Arrow|Final Attack: Crossbow|Cold Beam|Thunder Bolt|Fire Arrow|Poison Breath|Holy Arrow|Heal|Critical Throw|Drain|Savage Blow|Steal")

challenge('build-shared',"Two different jobs, same skill. Name a skill on at least two second job tabs.",'skill',
  "Sword Mastery|Rush|Sword Booster|Final Attack: Sword|Amazon's Judgement|Meditation|Teleport|MP Eater|Slow|Haste")

challenge('build-weapons',"Name a second job Mastery or Booster skill. Specify the weapon.",'skill',
  "Sword Mastery|Axe Mastery|Sword Booster|Axe Booster|Blunt Weapon Mastery|Blunt Weapon Booster|Polearm Mastery|Spear Mastery|Spear Booster|Polearm Booster|Bow Mastery|Bow Booster|Crossbow Mastery|Crossbow Booster|Claw Mastery|Claw Booster|Dagger Mastery|Dagger Booster")

challenge('build-fighter',"Name a skill on the Warrior or Fighter tab.",'skill',
  "Power Strike|Slash Blast|Precise Strikes|Improved HP Recovery|Max HP Increase|Iron Body|Sword Mastery|Rage|Rush|Axe Mastery|Sword Booster|Final Attack: Sword|Axe Booster|Final Attack: Axe")

challenge('build-spear',"Name a skill a Spearman can spend SP on, including the first job tab.",'skill',
  "Power Strike|Slash Blast|Precise Strikes|Improved HP Recovery|Max HP Increase|Iron Body|Polearm Mastery|Final Attack: Polearm|Rush|Iron Will|Spear Mastery|Spear Booster|Polearm Booster|Final Attack: Spear")

challenge('build-hunter',"Name a skill on the Bowman or Hunter tab.",'skill',
  "Arrow Blow|Critical Shot|The Eye of Amazon|Power Knockback|Focus|Double Shot|Bow Mastery|Arrow Bomb|Final Attack: Bow|Amazon's Judgement|Bow Booster|Soul Arrow: Bow")


// Classic field trips and second job builds. Each list keeps canonical IDs.

challenge('gear-30-hat',"Name a hat that requires exactly level 30.",'gear',
  "2Black Jester|3Blue Guise|3Blue Hawkeye|2Blue Jester|4Bronze Pride|4Brown Guise|3Brown Hawkeye|4Brown Jester|2Cap of Memories|4Dark Guise|3Dark Hawkeye|5Golden Pride|4Green Guise|4Green Hawkeye|4Green Jester|5Jousting Helmet|3Pink Jester|3Red Guise|3Red Hawkeye|4Steel Pride")

challenge('gear-30-gloves',"Name a pair of gloves that requires exactly level 30.",'gear',
  "2Black Lutia|2Black Marker|3Blue Lutia|3Bronze Missel|4Brown Marker|3Gold Sylvia|4Green Marker|5Orihalcon Missel|3Red Lutia|3Silver Sylvia|4Steel Missel|4Steel Sylvia")

challenge('gear-30-shoes',"Name level 30 footwear from any class.",'gear',
  "2Black Hunter Boots|2Black Magic Shoes|4Blood Battle Grieves|2Blue Hunter Boots|2Blue Magic Shoes|3Bronze Chain Boots|4Brown Hunter Boots|5Emerald Battle Grieves|3Gold Chain Boots|3Green Hunter Boots|4Iron Chain Boots|3Mithril Battle Grieves|3Red Hunter Boots|2Red Magic Shoes|4Silver Battle Grieves|4Silver Chain Boots|2White Magic Shoes")

challenge('gear-30-overall',"One piece instead of a top and bottom. Name a level 30 overall.",'gear',
  "2Black Dragon Robe|2Black Wizard Robe|4Blue Engrit|1Blue Sauna Robe|2Blue Wizard Robe|4Dark Engrit|3Green Wizard Robe|4Red Engrit|3Red Sauna Robe|2White Wizard Robe|5Yellow Engrit")

challenge('gear-midnight',"Going for a dark look? Name any level 50 equipment starting with Black or Dark.",'gear',
  "5Dark Shouldermail Pants|Black Napoleon|Dark Slain|4Dark Penance|4Dark Willow|2Black Maro|5Dark Golden Circlet|Black Tube|3Dark Calaf|3Dark Calas|4Dark Shouldermail")

challenge('gear-starter-hands',"Name a pair of gloves requiring level 10–25.",'gear',
  "2Juno|1Work Gloves|3Basic Archer Gloves|3Black Duo|2Blue Duo|3Brown Duo|Lemona|4Steel Fingerless Gloves|2Black Cat Gloves|3Blue Diros|3Blue Morrican|4Bronze Mischief|5Dark Mischief|3Green Diros|3Green Morrican|4Mithril Mischief|4Purple Morrican|3Red Diros|4Blood Mesana|3Blue Savata|4Bronze Wolfskin|4Dark Mesana|4Dark Savata|3Dark Wolfskin|4Mithril Wolfskin|5Ocean Mesana|4Red Savata|2White Fingerless Gloves")

challenge('stock-pan',"What can you buy from Pan in Southperry?",'gear',
  "White Undershirt|3Grey T-Shirt~Gray T-Shirt|2Undershirt|4White Tube Top|3Yellow T-Shirt|3Green T-Shirt|3Red Striped Top|4Blue Jean Shorts~Blue Jeans Shorts|5Brown Cotton Shorts|3Red Miniskirt|4Indigo Miniskirt|2Leather Sandals|1Red Rubber Boots")

challenge('stock-natasha',"What can you buy from Natasha in Lith Harbor Armor Shop?",'gear',
  "3Brown Skullcap|2Red Headband|2Black Headband|3Green Headband|2Yellow Headband|2Blue Headband|3Black Swimming Cap|3Blue Swimming Cap|3Red Swimming Cap|2White Bandana|3Metal Gear|Blue One-lined T-Shirt|4Orange Sporty T-Shirt|3Pink Starry Shirt|5Red-Striped T-Shirt|3Jean Capris|4Grey Thick Sweat Pants~Gray Thick Sweat Pants|Red Rubber Boots|4Yellow Rubber Boots|3Blue Rubber Boots|Leather Sandals|4Bronze Aroa Boots|4Brown Aroa Boots|4Green Aroa Boots|5Blue Ankle-strap Sandals|5Red Ankle-strap Sandals|4Brown Ankle-strap Sandals")

challenge('stock-silver',"What can you buy from Silver in Lith Harbor Weapon Shop?",'gear',
  "Stolen Fence|Wooden Buckler|Sword|Long Sword|2Hand Axe|Double Axe|5Wooden Club|Steel Pipe|Fruit Knife")

challenge('stock-staples',"Name an item sold by all four grocers — Luna, Len the Fairy, Arturo and Dr. Faymus.",'use',
  "Red Potion|Orange Potion|White Potion|Blue Potion|Speed Potion|Apple|Meat|Orange|Lemon|Pet Food|4Black Dye|3White Dye|3Red Dye|5Yellow Dye|4Blue Dye|Return Scroll - Nearest Town|Arrows for Bows|Arrows for Crossbows|Subi Throwing Stars|Egg")

challenge('stock-specialty',"Name a potion or scroll sold by some, but not all, of Luna, Len the Fairy, Arturo and Dr. Faymus.",'use',
  "3Sniper Potion|2Dexterity Potion|4Return Scroll to Henesys~Henesys Scroll|2Magic Potion|5Return Scroll to Ellinia~Ellinia Scroll|Warrior Potion|4Return Scroll to Perion~Perion Scroll|4Return Scroll to Kerning City~Kerning City Scroll")

challenge('stock-beach',"What does Valen sell on Florina Beach that the Ant Tunnel mobile store doesn’t?",'use',
  "Red Potion|Orange Potion|White Potion|Blue Potion|Apple|Egg|Meat|Ice Cream Pop|Orange|Lemon|Red Bean Sundae|Watermelon|Pet Food")

challenge('npc-park',"Taking a break in Henesys Park or Market? Name an NPC or crafting station in either map.",'npc',
  "Casey|Cloy|Jenny|Pia|Vicious|Mr. Lee|Leatherworking Station|Woodcrafting Station|Doofus")

challenge('npc-passages',"Name an NPC or interactive object in Shallow Passage or Deep Passage, outside the PQ.",'npc',
  "4Daniel the Scholar~Daniel|4Jaime the Explorer~Jaime|2Moss Firefly|3Myen|4Myra|2Zelya|Luma|Torin|5Cave Fairy's Storage~Cave Fairy Storage|4Bluebell Bud|5Fully Bloomed Bluebell|Nyroth|Sylka")

challenge('npc-makeover',"Name someone at a Henesys or Kerning beauty shop, or inside Niora Hospital.",'npc',
  "Dr. Feeble|Jane Doe|Natalie|Andre|Brittany|Denma the Owner|Don Giovanni|Ms. Tan")

challenge('npc-counter',"Name an NPC inside a Victoria Road map with Store or Shop in its name.",'npc',
  "Sophia|Arturo|Chris|Cutthroat Manny|Don Hwang|Flora the Fairy|Harry|Karl|Len the Fairy|Luna|Mina|Natasha|River|Sam|Serabi the Fairy|Silver")

challenge('build-path-page',"Name a first or second job skill available to a Page.",'skill',
  "Power Strike|Slash Blast|Precise Strikes|Improved HP Recovery|Max HP Increase|Iron Body|Blunt Weapon Mastery|Final Attack: Blunt Weapon|Rush|Threaten|Blunt Weapon Booster|Sword Mastery|Final Attack: Sword|Sword Booster")

challenge('build-path-crossbowman',"Name a first or second job skill available to a Crossbowman.",'skill',
  "Arrow Blow|Critical Shot|The Eye of Amazon|Power Knockback|Focus|Double Shot|Crossbow Mastery|Iron Arrow|Final Attack: Crossbow|Crossbow Booster|Soul Arrow: Crossbow|Amazon's Judgement")

challenge('build-path-cleric',"Name a first or second job skill available to a Cleric.",'skill',
  "Magic Claw|Improved MP Recovery|Magic Guard|Magic Armor|Max MP Increase|Energy Bolt|Holy Arrow|Teleport|Heal|Bless|Invincible|MP Eater")

challenge('build-path-bandit',"Name a first or second job skill available to a Bandit.",'skill',
  "Lucky Seven|Keen Eyes|Nimble Body|Disorder|Dark Sight|Double Stab|Dagger Mastery|Savage Blow|Haste|Steal|Nimble Recovery|Dagger Booster")

challenge('build-path-assassin',"Name a first or second job skill available to an Assassin.",'skill',
  "Lucky Seven|Keen Eyes|Nimble Body|Disorder|Dark Sight|Double Stab|Claw Mastery|Critical Throw|Haste|Critical Recovery|Claw Booster|Drain")

challenge('build-path-wizard',"Name a first or second job skill available to a Wizard of either element path.",'skill',
  "Magic Claw|Improved MP Recovery|Magic Guard|Magic Armor|Max MP Increase|Energy Bolt|Cold Beam|Meditation|Teleport|Thunder Bolt|MP Eater|Slow|Fire Arrow|Poison Breath")

challenge('hunt-mixed',"Name a monster weak to one element and resistant to another. Immunity alone doesn’t count.",'monster',
  "Fairy|Ligator|Fire Boar|Stumpy|Cold Eye|Raffle|Aqumander|Copper Drake|Rafflesia|Shade|Duskmander|Darkwood|Croco|Myewood|Malady|Rotten Mushroom|Dark Stone Golem|Sporewood|Red Drake|Rotten Mushmom|Tauromacis|Commander Skeleton|Taurospear")

challenge('hunt-ranged',"Name a monster that uses magic or projectile attacks.",'monster',
  "Stumpy|Lupin|Zombie Lupin|Tortie|Myewood|Sporewood|Red Drake|Rotten Mushmom|Tauromacis|Taurospear|Jr. Balrog")
// Provisional editorial picks for new lists without an existing top-tier answer.
// Community scoring takes precedence as soon as the sample is large enough.
for(const [id,name] of Object.entries({
  'npc-park':'Leatherworking Station','build-path-cleric':'Invincible',
  'build-path-wizard':'Slow','stock-flora':'Fusion Mace','stock-river':'Square Hammer',
  'npc-services':'Mr. Lee','hunt-one-hit':'Shroom',
  'hunt-range':'Dark Axe Stump','build-weapons':'Blunt Weapon Booster'
})){
  const q=questions.find(q=>q.id===id)
  if(!q.answers.includes(name))throw new Error('Invalid deep pick: '+id)
  q.deepPick=name
}

// Broader prompts reuse reviewed Classic lists. Read the original facts even
// when a related question has already been widened. Keep deck slots stable,
// but separate votes for questions with different eligibility rules.
const facts=new Map(questions.map(q=>[q.id,q]))
const names=id=>facts.get(id).answers
// For a narrow topic without enough verified answers, replace the entire
// slot. Keep the previous prompt for review of already played Daily rounds.
function replaceSlot(id,newId,prompt,list,deepPick){
  const legacy=facts.get(id)
  const answers=[...new Set(list)]
  if(answers.length<10||answers.some(n=>!byName.has(n))||(deepPick&&!answers.includes(deepPick)))
    throw new Error('Invalid answers in '+newId)
  questions[questions.indexOf(legacy)]={id:newId,prompt,answers,legacy,deepPick}
}
function widen(id,prompt,...extra){
  replaceSlot(id,id+'-wide',prompt,[...names(id),...extra.flat()],facts.get(id).deepPick)
}
const matching=(type,pattern)=>select(e=>e.kind===type&&pattern.test(e.name))
widen('weak-Ice','Name a monster weak to Ice or Lightning.',names('weak-Lightning'))
widen('weak-Lightning','Name a monster weak to Fire or Lightning.',names('weak-Fire'))
widen('field-fire','Name a monster that resists Fire or Ice.',encounters.ice)
widen('field-lightning','Name a monster that resists Lightning or Ice.',encounters.ice)
widen('field-projectile','Name a monster with a ranged attack. Magic and projectiles count.',encounters.magic)
replaceSlot('hunt-ranged','hunt-name-s','Name a monster whose name starts with S.',matching('monster',/^S/))
replaceSlot('field-magic','field-elemental','Name a monster with an elemental weakness.',Object.values(weak).flat())
replaceSlot('boss-jump','hunt-resistant','Name a monster that resists at least one element. Immunity counts.',
  [...encounters.ice,...encounters.fire,...encounters.lightning,...encounters.poison])
replaceSlot('field-test','field-before-30','Name a field monster below level 30.',[...early,...middle])
replaceSlot('field-hollow','field-30-up','Name a level 30 or higher monster.',[...advanced,...names('danger')])
replaceSlot('route-subway','hunt-one-word','Name a monster with a one-word name.',matching('monster',/^[A-Za-z]+$/))
widen('route','Name a stop on the walk from Sleepywood to Ant Tunnel Park. Both ends count.',route,'Sleepywood')
replaceSlot('route-florina','route-tunnels','Name a map with “Tunnel” in its name. Leave out job tests.',matching('map',/Tunnel/))
widen('route-passage','Name a map in the Passage region. Both Shallow and Deep Passage count. Exclude PQ instances.',names('route-shallow'))
const inTown=town=>[...services[town],...select(e=>e.town===town)]
replaceSlot('npc-passages','npc-sleepywood','Name an NPC in Sleepywood. The hotel and sauna count.',inTown('Sleepywood'))
replaceSlot('npc-sleepy','npc-lith','Name an NPC in Lith Harbor, including shops.',inTown('Lith Harbor'))
replaceSlot('npc-services','npc-mister','Name an NPC whose name starts with “Mr.”',matching('npc',/^Mr\./),'Mr. Pickall')
replaceSlot('npc-instructors','route-second','Name a map ending in the Roman numeral II. Typing 2 works too.',matching('map',/ II$/))
replaceSlot('npc-park','npc-four','Name an NPC with a four-letter name.',matching('npc',/^[A-Za-z]{4}$/))
replaceSlot('npc-makeover','npc-traders','Name a shopkeeper in one of Victoria’s six main towns.',
  names('merchant').filter(n=>['npc-Henesys','npc-Kerning','npc-Ellinia','npc-Perion','npc-sleepy'].some(id=>names(id).includes(n))))
for(const path of ['Ice-Lightning','Fire-Poison']){
  widen('skills-job-'+path,'Name a first or second job skill '+(path==='Ice-Lightning'?'an Ice/Lightning':'a Fire/Poison')+' Wizard can use.',
    select(e=>e.branch==='Magician'&&e.job===1))
}
widen('skills-job-Cleric','Name a second job skill from the Magician branch.',select(e=>e.branch==='Magician'&&e.job===2))
widen('skills-job-Assassin','Name a second job skill from the Thief branch.',secondJobs.Bandit)
replaceSlot('skills-job-Bandit','skills-bowman-second','Name a second job skill from the Bowman branch.',
  select(e=>e.branch==='Bowman'&&e.job===2))
widen('materials-ore','Name an ore dropped by Snail, Blue Snail, Red Snail, Slime, Stump, Pig or Ribbon Pig.',
  [...names('drops-early'),...names('drops-pig')].filter(n=>n.endsWith(' Ore')))
// Classic Companion's Magic Box. Reuse canonical items across shops and drops.
group('material','4Black Crystal Ore|3Adamantium Ore|4Aquamarine Ore')
group('use','2Elixir|4Black Sack|4Black Sack: Mano~Mano Sack|5Black Sack: Stumpy~Stumpy Sack')
group('gear','3Brown Bamboo Hat|4Green Bamboo Hat|3Blue Bamboo Hat')
group('reward','5Lakelis Statue')
byName.get('Blue Potion').aliases.push('Blue Potion (Alt)')
byName.get("Companion's Magic Box").aliases.push('KPQ Box','Kerning PQ Box','Companion Magic Box')
const boxScrolls=[]
function boxScroll(slot,stat,grade='Greater'){
  const pct=grade==='Greater'?'10%':'60%'
  const base=slot+' '+stat
  const name=base+' Scroll: '+grade
  const aliases=[base+' '+pct,base+' Scroll '+pct,grade+' '+base+' Scroll','Scroll for '+slot+' for '+stat+' '+pct]
  // Only attach ungraded shorthand where it identifies a single scroll.
  if(!byName.has(base+' Scroll: Lesser')&&!byName.has(base+' Scroll: Intermediate')){
    aliases.push(base,base+' Scroll','Scroll for '+slot+' for '+stat)
    if(slot==='Overall Armor')aliases.push('Overall '+stat,'Overall '+stat+' Scroll','Overall '+stat+' '+pct,'OA '+stat,'OA '+stat+' '+pct)
  }
  if(slot==='Overall Armor'&&stat==='DEF')aliases.push('Overall DEF 10%')
  group('use',(stat==='INT'&&slot==='Overall Armor'?'2':'4')+name+'~'+aliases.join('~'))
  boxScrolls.push(name)
}
for(const stat of ['INT','DEX','LUK','STR','DEF'])boxScroll('Overall Armor',stat)
for(const slot of ['Bottomwear','Topwear'])boxScroll(slot,'DEF')
boxScroll('Hat','Accuracy')
boxScroll('Shoes','Speed')
boxScroll('Cape','DEX')
for(const stat of ['INT','DEX','LUK','STR'])boxScroll('Earring',stat,'Intermediate')
kpq.boxContents=[
  ...['Black Crystal','Iron','Garnet','Gold','Topaz','Adamantium','Aquamarine','Bronze','Sapphire',
    'Mithril','Orihalcon','Diamond','Amethyst','Silver','Emerald','Opal'].map(n=>n+' Ore'),
  'Screw','Red Potion','Pure Water','Unagi','White Potion','Elixir','Blue Potion','Orange Potion','Speed Potion',
  'Black Sack','Black Sack: Mano','Black Sack: Stumpy','Emerald Earrings','Brown Bamboo Hat','Sapphire Earrings',
  'Green Bamboo Hat','Red Cross Earrings','Gold Earrings','Yellow Square','Blue Bamboo Hat','Star Earrings',
  'Lakelis Statue',...boxScrolls
]
widen('kpq','Name a Kerning PQ NPC, monster or reward. Entrance NPCs and Companion’s Magic Box contents count.',kpq.boxContents)
widen('drops-scroll','Name an upgrade scroll from Tulcus, El Moth, the KPQ box, Blue Snail, Red Snail, Pig, Dark Stump, Bubbling or Raffle.',
  names('stock-tulcus'),names('stock-moth'),boxScrolls)
if(!byName.has('Return Scroll to Sleepywood'))group('use','4Return Scroll to Sleepywood')
widen('stock-shared','What can you buy at the 24 Hr Mobile Store in Ant Tunnel Park?',mobile)
replaceSlot('stock-snacks','stock-sauna','What can you buy at the Sleepywood sauna?',sauna)
widen('stock-silver','Name a piece of equipment you can buy in Lith Harbor. Silver and Natasha both count.',names('stock-natasha'))
widen('stock-specialty','Name an item sold by at least one of the four grocers — Luna, Len the Fairy, Arturo or Dr. Faymus.',names('stock-staples'))

// A top pick is specific to its prompt. It doesn't promote the same item
// in every other question, or change the answer lists of archived rounds.
for(const [id,name] of Object.entries({
  'kpq-wide':'Lakelis Statue',twenties:'Fairy','npc-Perion':'Silas Irons',town:'Forgotten Hollow',job:'Page',
  'skills-Magician':'Magic Armor','magic-weapon':'Thorns',
  'materials-ore-wide':'Opal Ore','skills-job-Ice-Lightning-wide':'Slow',
  'skills-job-Fire-Poison-wide':'Max MP Increase','skills-job-Cleric-wide':'Invincible',
  'stock-sauna':'Return Scroll to Sleepywood','stock-shared-wide':'Salad'
})){
  const q=questions.find(q=>q.id===id)
  if(!q?.answers.includes(name))throw new Error('Invalid top answer: '+id)
  q.deepPick=name
}

// Classic World expansion. Keep old questions intact for saved dives.
// A different answer set always gets a fresh ID for the frequency model.
const priorPool=new Map(questions.map(q=>[q.id,q]))
const pool=id=>priorPool.get(id).answers
const splitNames=str=>str.split('|')
function revise(id,newId,prompt,...sets){
  const old=priorPool.get(id)
  if(!old||questions.indexOf(old)<0)throw Error('Missing question '+id)
  ask(newId,prompt,...sets)
  const next=questions.pop()
  next.previous=old
  next.legacy=old.legacy||old
  questions[questions.indexOf(old)]=next
}
// Field stats refer to regular spawn forms, never test mobs or copies.
revise('boss','boss-hp','You hit for 3,499. Name a full-health monster that survives. Bosses count, clones don’t.',
  pool('hunt-tank'),['Myewood','Rotten Mushroom','Skeleton Soldier','Sporewood'])
revise('field-ice','field-temperature','Name a monster weak or resistant to Fire or Ice. No clones.',
  weak.Fire,weak.Ice,encounters.ice,encounters.fire)
revise('field-projectile-wide','field-mana','Name a monster or boss with at least 100 base MP. No clones.',
  splitNames('Fairy|King Slime|Jr. Boogie|Stumpy|Lupin|Mushmom|Copper Drake|Tortie|Shade|Drake|King Clang|Darkwood|Myewood|Zombie Mushmom|Stone Golem|Dark Stone Golem|Sporewood|Red Drake|Rotten Mushmom|Wild Kargo|Tauromacis|Taurospear|Jr. Balrog'))
revise('hunt-dodge','hunt-miss','MISS again! Name a monster or boss with at least 30 Avoidability in its normal form.',
  pool('hunt-dodge'),splitNames('Wraith|Clang|Duskmander|Croco|Malady|Stone Golem|Rotten Mushroom|Skeleton Soldier|Dark Stone Golem|Sporewood'))
revise('hunt-name-s','hunt-s-word','Name a huntable monster with a word starting with S.',
  matching('monster',/(?:^| )S/))
ask('hunt-families','Four families are throwing a reunion. Name a huntable Snail, Stump, Slime or Mushroom family member. Bosses count.',
  matching('monster',/snail|stump|shroom|mushmom|^mano$|slime/i))
ask('hunt-damage','Name a monster with 1,000–3,000 base HP.',
  splitNames('Curse Eye|Jr. Boogie|Lupin|Lorang|Glowshroom|Cold Eye|Raffle|Zombie Lupin|Golden Stirge|Aqumander|Skeledog|Copper Drake|Echopus|Tortie|Rafflesia|Mummydog|Wraith|Clang|Drake|Duskmander|Malady'))

// Town maps and the shortest on-foot route, excluding detours.
revise('town','town-shopping','Name a town on Maple or Victoria Island, or a map there ending in Store, Shop or Pharmacy. Florina Beach counts.',
  pool('town'),pool('route-indoors'),['Southperry Armor Store','Amherst Department Store','Amherst Weapon Store','Cave Fairy Store'])
revise('route-wide','route-balrog','Off to see Jr. Balrog! Name a stop on the shortest walk from Sleepywood to The Cursed Sanctuary. Both ends count.',
  pool('route-wide'),pool('route-dungeon').filter(n=>/^(The Cave of Evil Eye |Drake Hunting Ground|The Tunnel That Lost Light |Another |Sanctuary Entrance |The Cursed Sanctuary)/.test(n)))
group('npc','3Mai|4Mar the Fairy|3Maria')
revise('npc-mister','npc-letter-m','Name an NPC on Maple or Victoria Island starting with M. Titles and interactive objects count.',
  pool('npc-mister'),splitNames('Magician Job Instructor|Mai|Manji|Maple Administrator|Mar the Fairy|Maria|Mariel|Maya|Mong from Kong|Moss Firefly|Mrs. Ming Ming|Myen|Myra|Mina|Mailbox|Mysterious Statue|Max|Mike|Ms. Tan'))
group('npc','4Worn Notice Board~Notice Board')
revise('npc-sleepywood','npc-underground','Name an NPC or interactive object in Sleepywood, Ant Tunnel Park or Forgotten Hollow. Interiors count.',
  pool('npc-sleepywood').filter(n=>n!=='VIP Cab'),['Mobile Store','Worn Notice Board'],splitNames("Bluebell Bud|Fully Bloomed Bluebell|Myen|Cave Fairy's Storage|Woodcrafting Station|Zelya|Nyroth|Luma|Torin"))
group('map',"3Monkey Swamp III~Monkey Swamp 3|4Golem's Temple III~Golem's Temple 3|3Thicket Around the Beach III~Thicket Around the Beach 3")
ask('route-third','Name a Maple or Victoria Island map ending in III. Typing 3 works too.',
  matching('map',/ III$/))
const animalMaps=splitNames("East Entrance to Mushroom Town|Mushroom Town|Mushroom Town - West Entrance|Mushroom Town Townstreet|Snail Hunting Ground I|Snail Hunting Ground II|Snail Hunting Ground III|Mushroom Garden|Snail Field of Flowers|Snail Garden|Land of Wild Boar|Monkey Forest I|Monkey Swamp I|Monkey Swamp II|Monkey Swamp III|Pig Park|Pig Park II|The Blue Mushroom Forest|The Land of Wild Boar II|The Pig Beach|The Resting Spot, Pig Park|Tree Dungeon, Monkey Forest II|Utah's Pig Farm|Monkey Forest II|Tree Dungeon, Monkey Forest I|Yellow Mushroom House")
function addPlaces(list){
  for(const name of list){
    if(byName.has(name))continue
    const number=numerals.indexOf(name.split(' ').at(-1))
    const alias=number>0?'~'+name.replace(/ [IVX]+$/,' '+number):''
    group('map','3'+name+alias)
  }
}
addPlaces(animalMaps)
ask('route-safari','Photo safari! Name a Maple or Victoria Island map with Pig, Boar, Snail, Mushroom or Monkey in its name.',animalMaps)

// Advancement, class tabs and the actions on the skill pages.
const firstJobs=group('job','1Warrior|1Magician~Mage|1Bowman~Archer|1Thief~Rogue')
revise('job','job-advancement','Name a first or second job, or a job advancement instructor.',
  jobs,firstJobs,splitNames('Athena Pierce|Dances with Balrog|Grendel the Really Old|Dark Lord|Bowman Job Instructor|Magician Job Instructor|Thief Job Instructor|Warrior Job Instructor'))
revise('skills-job-Assassin-wide','skills-thief-bowman','Name a second job skill from the Thief or Bowman branch.',
  pool('skills-job-Assassin-wide'),pool('skills-bowman-second'))
revise('skills-bowman-second','skills-final-attack','Name a second job skill from the Warrior or Bowman branch.',
  pool('skills-bowman-second'),select(e=>e.branch==='Warrior'&&e.job===2))
const masteries=pool('build-weapons').filter(n=>n.endsWith(' Mastery'))
revise('build-small','build-passive','Name a passive first or second job skill.',
  pool('build-small').filter(n=>!['Magic Guard','Power Knockback'].includes(n)),masteries,
  splitNames("MP Eater|Amazon's Judgement|Critical Throw|Critical Recovery|Nimble Recovery"))
revise('build-shared','build-weapon-type','Name a weapon-specific Mastery, Booster, Final Attack or Soul Arrow skill. Include the weapon.',
  pool('build-weapons'),matching('skill',/^(Final Attack|Soul Arrow):/))
ask('build-buff','Name a first or second job buff. Toggles count, attacks and healing don’t.',
  pool('build-weapons').filter(n=>n.endsWith(' Booster')),splitNames('Iron Body|Rage|Iron Will|Magic Guard|Magic Armor|Meditation|Invincible|Bless|Focus|Soul Arrow: Bow|Soul Arrow: Crossbow|Dark Sight|Haste'))
ask('build-hit','Name a first or second job skill that hits an enemy or fires a projectile. Hits that debuff count. Leave out healing and buffs.',
  splitNames('Power Strike|Slash Blast|Rush|Energy Bolt|Magic Claw|Cold Beam|Thunder Bolt|Fire Arrow|Poison Breath|Holy Arrow|Arrow Blow|Double Shot|Power Knockback|Arrow Bomb|Iron Arrow|Double Stab|Disorder|Lucky Seven|Drain|Steal|Savage Blow'),
  matching('skill',/^Final Attack:/))

// Equipment brackets use required character level, not crafting level.
revise('gear-crossbow','gear-archery','Name a bow or crossbow.',
  pool('gear-bow'),pool('gear-crossbow'))
revise('gear-stars','gear-assassin-kit','Name a claw or throwing star you could equip by level 30.',
  pool('gear-stars'),pool('gear-claw').slice(0,12))
revise('gear-spear','gear-spearman','Name a spear or polearm requiring level 10–70.',
  pool('gear-spear'),pool('gear-polearm'))
const earlyOveralls=group('gear','3Beige Plain Robe|2Blue Plain Robe|3Green Plain Robe|4Steel Fitted Mail|2Blue Kendo Robe|3Red Kendo Robe|4White Kendo Robe|3Blue Doros Robe|4Brown Doroness Robe|4Brown Doros Robe|4Purple Doroness Robe|5Red Doroness Robe|3White Doros Robe|4Yellow Doros Robe')
revise('gear-30-overall','gear-early-overall','Name an overall that requires level 30 or lower.',
  pool('gear-30-overall'),earlyOveralls)
const darkGear=group('gear','4Dark Orientican Pants|4Dark Scorpio Pants|3Dark Clench|3Dark Garner|2Dark Manute|4Black Polyfeather Hat|3Dark Identity|4Dark Seraphis|4Dark Anakamoon|5Dark Anakarune|3Dark Moss Boots|4Dark Orientican|3Dark Scorpio')
revise('gear-midnight','gear-midnight-look','Name level 50–60 equipment starting with Black or Dark.',
  pool('gear-midnight'),darkGear,['Black Magic Cape','Black Paint Brush','Dark Gigantic'])
ask('gear-sword-rack','Name a one-handed or two-handed sword requiring level 10–35.',
  pool('gear-one-sword').slice(0,13),pool('gear-two-sword').slice(0,7))
ask('gear-accessories','Name a cape or earrings with a level requirement of 45 or lower.',
  pool('gear-cape').slice(0,5),pool('gear-earring').slice(0,16))
const weapons=['bow','crossbow','claw','dagger','spear','polearm','axe','blunt','one-sword','two-sword'].flatMap(k=>pool('gear-'+k)).concat(pool('magic-weapon'))
ask('gear-paint','Name a level 15–70 weapon starting with Red, Blue, Green, Yellow, Black or White.',
  weapons.filter(n=>/^(Red|Blue|Green|Yellow|Black|White) /.test(n)))

// All citizenship tiers count. Arrows use the per-unit shop price.
revise('stock-tulcus','stock-lesser','Name a Lesser scroll sold by Tulcus or El Moth.',
  pool('stock-tulcus'),pool('stock-moth'))
group('use','4Bronze Arrows for Bows~Bronze Arrow for Bow|5Bronze Arrows for Crossbows~Bronze Arrow for Crossbow')
ask('stock-budget','Down to your last 100 mesos! Name something an NPC sells for 100 or less. Single arrows and all citizenship ranks count.',
  pool('stock-pan'),splitNames('Red Potion|Apple|Egg|Orange|Pet Food|Sword|Hand Axe|Wooden Club|Meat|Arrows for Bows|Arrows for Crossbows|Yellow Rubber Boots|Blue Rubber Boots|Bronze Arrows for Bows|Bronze Arrows for Crossbows|Fried Chicken'))
ask('stock-island','Name something sold by a shop on Maple Island.',
  pool('stock-pan'),splitNames('Red Potion|Orange Potion|Apple|Egg|Orange|Pet Food|Sword|Hand Axe|Wooden Club|Razor'))
ask('stock-furniture','Name a furnishing Oak sells in Henesys Town Hall. All citizenship ranks count.',
  group('furniture',"1Worn Wooden Chest|2Oak Window|3Cherry Lattice Window|2Cherry Bookshelf|1Oak Bench|2Potted Sunflower|4Steel Milk Can|5Wooden Scrub Brush|4Rope-Wrapped Jug|4Corked Storage Jar|4Assorted Pottery Set|2Oak Barrel|4Wheat Sheaves|3Tomato Tree|3Strawberry Patch|3Tall Sunflower|3Little Sunflower|3Small Garden Plot|3Cherry Bench|2Yellow Butterfly|4Straw Training Dummy|2Henesys Table|4Henesys Resident's Chair|3Henesys Flag|5Portrait of Helena"))

// Additional corrections from the cross-check. The old ID always retains its
// original order so an aggregate cannot be applied to the wrong answer.
const correct=(id,extra,prompt=priorPool.get(id).prompt)=>revise(id,id+'-classic',prompt,pool(id),extra)
group('npc','3Anne|3Utah|4Jon the Justicar~Jon|4Sabrina the Scribe~Sabrina')
correct('npc-Henesys',['Anne','Utah'])
correct('npc-Ellinia',['Jon the Justicar','Sabrina the Scribe'])
correct('npc-island',['Mai','Maria'])
correct('npc-four',['Anne','Utah'],'Name a permanent NPC on Maple or Victoria Island with a four-letter name.')
for(const id of ['npc-lith','npc-beach']){
  revise(id,id+'-classic',priorPool.get(id).prompt,pool(id).filter(n=>n!=='Maple Administrator'))
}
const extraStops=splitNames("Dangerous Valley II|Monkey Swamp II|Pig Park II|The Forest of Evil II|The Land of Wild Boar II|The Murky Swamp II|Tree Dungeon, Monkey Forest II|Golem's Temple II|Thicket Around the Beach II")
addPlaces(extraStops)
correct('route-second',extraStops,'Name a Maple or Victoria Island map ending in II. Typing 2 works too.')
correct('field-elemental',['Fairy'],'Name a monster with an elemental weakness. Normal forms only.')
revise('field-30-up','field-level-30','Name a level 30+ monster or boss. Leave out clones, events and test versions.',
  pool('field-30-up').filter(n=>n!=="Darkwood's Clone"),['King Slime'])
drops['Red Snail'].push('Leather Sandals')
// Limit active loot questions to independently corroborated Classic records.
// Preserve earlier reports in saved rounds while awaiting fuller drop tables.
const pendingLoot=['Lemona','Omok Piece: Slime','Wooden Wand','Leather Purse']
revise('drops-early','drops-early-classic',priorPool.get('drops-early').prompt,
  pool('drops-early').filter(n=>!pendingLoot.includes(n)),['Leather Sandals'])
revise('drops-pig','drops-pig-classic',priorPool.get('drops-pig').prompt,
  pool('drops-pig').filter(n=>!arrows.includes(n)))
revise('etc','etc-classic',priorPool.get('etc').prompt,
  pool('etc').filter(n=>n!=='Omok Piece: Slime'))
