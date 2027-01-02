const originalCount=35;
const questions=[
 {
  "id": "victoria",
  "answers": [
   "Snail",
   "Blue Snail",
   "Shroom",
   "Red Snail",
   "Stump",
   "Slime",
   "Pig",
   "Orange Mushroom",
   "Ribbon Pig",
   "Dark Stump",
   "Octopus",
   "Green Mushroom",
   "Bubbling",
   "Axe Stump",
   "Blue Mushroom",
   "Ghost Stump",
   "Mano",
   "Stirge",
   "Jr. Necki",
   "Horny Mushroom",
   "Dark Axe Stump",
   "Wooden Mask",
   "Rocky Mask",
   "Zombie Mushroom",
   "Wild Boar",
   "Evil Eye",
   "Iron Hog",
   "Fairy",
   "Ligator",
   "Fire Boar",
   "Curse Eye",
   "Jr. Wraith",
   "Jr. Boogie",
   "Stumpy",
   "Lupin",
   "Lorang",
   "Glowshroom",
   "Cold Eye",
   "Mushmom",
   "Raffle",
   "Zombie Lupin",
   "Golden Stirge",
   "Aqumander",
   "Skeledog",
   "Copper Drake",
   "Echopus",
   "Tortie",
   "Mummydog",
   "Rafflesia",
   "Shade",
   "Wraith",
   "Clang",
   "Drake",
   "Duskmander",
   "King Clang",
   "Croco",
   "Myewood",
   "Malady",
   "Zombie Mushmom",
   "Rotten Mushroom",
   "Stone Golem",
   "Skeleton Soldier",
   "Dark Stone Golem",
   "Sporewood",
   "Red Drake",
   "Rotten Mushmom",
   "Wild Kargo",
   "Officer Skeleton",
   "Tauromacis",
   "Commander Skeleton",
   "Taurospear",
   "Jr. Balrog",
   "King Slime",
   "Darkwood",
   "Darkwood's Clone",
   "Moon Bunny"
  ]
 },
 {
  "id": "starter",
  "answers": [
   "Snail",
   "Blue Snail",
   "Shroom",
   "Red Snail",
   "Stump",
   "Slime",
   "Pig",
   "Orange Mushroom",
   "Ribbon Pig",
   "Dark Stump",
   "Octopus",
   "Green Mushroom",
   "Bubbling",
   "Axe Stump",
   "Blue Mushroom",
   "Ghost Stump"
  ]
 },
 {
  "id": "twenties",
  "answers": [
   "Mano",
   "Stirge",
   "Jr. Necki",
   "Horny Mushroom",
   "Dark Axe Stump",
   "Wooden Mask",
   "Rocky Mask",
   "Zombie Mushroom",
   "Wild Boar",
   "Evil Eye",
   "Iron Hog",
   "Fairy"
  ]
 },
 {
  "id": "training",
  "answers": [
   "Ligator",
   "Fire Boar",
   "Curse Eye",
   "Jr. Wraith",
   "Jr. Boogie",
   "Stumpy",
   "Lupin",
   "Lorang",
   "Glowshroom",
   "Cold Eye",
   "Mushmom",
   "Raffle",
   "Zombie Lupin",
   "Golden Stirge",
   "Aqumander",
   "Skeledog",
   "Copper Drake",
   "Echopus",
   "Tortie",
   "Mummydog",
   "Rafflesia",
   "Shade",
   "Wraith",
   "Clang"
  ]
 },
 {
  "id": "danger",
  "answers": [
   "Drake",
   "Duskmander",
   "King Clang",
   "Croco",
   "Myewood",
   "Malady",
   "Zombie Mushmom",
   "Rotten Mushroom",
   "Stone Golem",
   "Skeleton Soldier",
   "Dark Stone Golem",
   "Sporewood",
   "Red Drake",
   "Rotten Mushmom",
   "Wild Kargo",
   "Officer Skeleton",
   "Tauromacis",
   "Commander Skeleton",
   "Taurospear",
   "Jr. Balrog",
   "Darkwood",
   "Darkwood's Clone"
  ]
 },
 {
  "id": "boss",
  "answers": [
   "King Slime",
   "Mano",
   "Mushmom",
   "Darkwood",
   "Stumpy",
   "King Clang",
   "Shade",
   "Rotten Mushmom",
   "Zombie Mushmom",
   "Jr. Balrog"
  ]
 },
 {
  "id": "weak-Lightning-wide",
  "answers": [
   "Slime",
   "Octopus",
   "Bubbling",
   "Iron Hog",
   "Lorang",
   "Aqumander",
   "Echopus",
   "Clang",
   "King Clang",
   "Darkwood",
   "Stump",
   "Dark Stump",
   "Axe Stump",
   "Ghost Stump",
   "Dark Axe Stump",
   "Ligator",
   "Jr. Wraith",
   "Stumpy",
   "Cold Eye",
   "Mushmom",
   "Raffle",
   "Rafflesia",
   "Croco",
   "Myewood",
   "Sporewood",
   "Rotten Mushmom"
  ],
  "legacy": {
   "id": "weak-Lightning"
  }
 },
 {
  "id": "weak-Fire",
  "answers": [
   "Darkwood",
   "Stump",
   "Dark Stump",
   "Axe Stump",
   "Ghost Stump",
   "Dark Axe Stump",
   "Ligator",
   "Jr. Wraith",
   "Stumpy",
   "Cold Eye",
   "Mushmom",
   "Raffle",
   "Rafflesia",
   "Croco",
   "Myewood",
   "Sporewood",
   "Rotten Mushmom"
  ]
 },
 {
  "id": "weak-Holy",
  "answers": [
   "Zombie Mushroom",
   "Jr. Wraith",
   "Zombie Lupin",
   "Skeledog",
   "Mummydog",
   "Shade",
   "Wraith",
   "Malady",
   "Zombie Mushmom",
   "Rotten Mushroom",
   "Skeleton Soldier",
   "Dark Stone Golem",
   "Sporewood",
   "Rotten Mushmom",
   "Officer Skeleton",
   "Commander Skeleton",
   "Jr. Balrog"
  ]
 },
 {
  "id": "weak-Ice-wide",
  "answers": [
   "Fire Boar",
   "Copper Drake",
   "Duskmander",
   "Red Drake",
   "Tauromacis",
   "Taurospear",
   "Slime",
   "Octopus",
   "Bubbling",
   "Iron Hog",
   "Lorang",
   "Aqumander",
   "Echopus",
   "Clang",
   "King Clang"
  ],
  "legacy": {
   "id": "weak-Ice"
  }
 },
 {
  "id": "npc-Henesys",
  "answers": [
   "Rina",
   "Chief Stan",
   "Mrs. Ming Ming",
   "Camila",
   "Jay",
   "Bruce",
   "Maya",
   "Vicious",
   "Doofus",
   "Karl",
   "Sam",
   "Luna",
   "Denma the Owner",
   "Dr. Feeble",
   "Natalie",
   "Brittany",
   "Ms. Tan",
   "Pia",
   "Cloy",
   "Mr. Lee",
   "Luke",
   "Casey",
   "Arthur",
   "Tommy",
   "Bianca",
   "Raymond",
   "Oak",
   "Flint",
   "Jenny",
   "Tory",
   "Athena Pierce",
   "Trainer Frod",
   "Trainer Bartos",
   "Regular Cab",
   "Maple Administrator",
   "Community Board",
   "Doorbell",
   "Mailbox",
   "Woodcrafting Station",
   "Leatherworking Station"
  ]
 },
 {
  "id": "npc-Ellinia",
  "answers": [
   "Francois",
   "Arwen the Fairy",
   "Rowen the Fairy",
   "Shane",
   "Mr. Park",
   "Betty",
   "Wing the Fairy",
   "Flora the Fairy",
   "Serabi the Fairy",
   "Len the Fairy",
   "Joel",
   "Cherry",
   "Rooney",
   "El Moth",
   "Grendel the Really Old",
   "Lyn the Librarian",
   "Regular Cab",
   "VIP Cab",
   "Arcane Station",
   "Woodcrafting Station",
   "Sewing Machine"
  ]
 },
 {
  "id": "npc-Perion",
  "answers": [
   "Blackbull",
   "Manji",
   "Mr. Thunder",
   "Silas Irons",
   "Mr. Wang",
   "Ayan",
   "River",
   "Harry",
   "Arturo",
   "Sophia",
   "Mike",
   "Dances with Balrog",
   "Regular Cab",
   "Anvil",
   "Weaponcrafting Station"
  ]
 },
 {
  "id": "npc-Kerning",
  "answers": [
   "JM From tha Streetz",
   "Alex",
   "Shumi",
   "Mong from Kong",
   "Mr. Hong",
   "Nella",
   "Icarus",
   "Cutthroat Manny",
   "Don Hwang",
   "Dr. Faymus",
   "Don Giovanni",
   "Andre",
   "Chris",
   "Roxy",
   "Jack",
   "Jake",
   "The Ticket Gate",
   "Jane Doe",
   "Scarlett",
   "Max",
   "Weston",
   "Ben",
   "Alston",
   "Whitney",
   "Lakelis",
   "Chun Ji",
   "Mr. Pickall",
   "Tulcus",
   "Dark Lord",
   "Regular Cab",
   "Maple Administrator",
   "Community Board",
   "Doorbell",
   "Mailbox",
   "Weaponcrafting Station",
   "Leatherworking Station"
  ]
 },
 {
  "id": "merchant",
  "answers": [
   "Valen",
   "Mobile Store",
   "Luma",
   "Nyroth",
   "Sylka",
   "Torin",
   "Mina",
   "Natasha",
   "Silver",
   "Doofus",
   "Flint",
   "Karl",
   "Luna",
   "Oak",
   "Raymond",
   "Sam",
   "El Moth",
   "Flora the Fairy",
   "Len the Fairy",
   "Serabi the Fairy",
   "Arturo",
   "Harry",
   "River",
   "Ben",
   "Cutthroat Manny",
   "Don Hwang",
   "Dr. Faymus",
   "Max",
   "Tulcus",
   "Weston",
   "Mr. Sweatbottom"
  ]
 },
 {
  "id": "npc-lith",
  "answers": [
   "VIP Cab",
   "Maple Administrator",
   "Mina",
   "Natasha",
   "Silver",
   "Olaf",
   "Jane",
   "John",
   "Teo",
   "Phil",
   "Pason",
   "Paul",
   "Chef",
   "Kirdan",
   "Mr. Goldstein",
   "Mr. Kim",
   "Mariel",
   "Inky"
  ],
  "legacy": {
   "id": "npc-sleepy"
  }
 },
 {
  "id": "town",
  "answers": [
   "Henesys",
   "Ellinia",
   "Perion",
   "Kerning City",
   "Sleepywood",
   "Lith Harbor",
   "Florina Beach",
   "Amherst",
   "Southperry",
   "Mushroom Town",
   "Forgotten Hollow"
  ]
 },
 {
  "id": "route-wide",
  "answers": [
   "Ant Tunnel I",
   "Ant Tunnel II",
   "Ant Tunnel III",
   "Ant Tunnel IV",
   "Dark Cave",
   "Dangerous Steam",
   "Deep Ant Tunnel I",
   "Deep Ant Tunnel II",
   "Ant Tunnel Park",
   "Sleepywood"
  ],
  "legacy": {
   "id": "route"
  }
 },
 {
  "id": "job",
  "answers": [
   "Fighter",
   "Page",
   "Spearman",
   "Hunter",
   "Crossbowman",
   "Assassin",
   "Bandit",
   "Cleric",
   "Wizard (Ice/Lightning)",
   "Wizard (Fire/Poison)"
  ]
 },
 {
  "id": "skills-Warrior",
  "answers": [
   "Improved HP Recovery",
   "Max HP Increase",
   "Precise Strikes",
   "Iron Body",
   "Power Strike",
   "Slash Blast",
   "Sword Mastery",
   "Axe Mastery",
   "Final Attack: Sword",
   "Final Attack: Axe",
   "Sword Booster",
   "Axe Booster",
   "Rage",
   "Rush",
   "Blunt Weapon Mastery",
   "Final Attack: Blunt Weapon",
   "Blunt Weapon Booster",
   "Threaten",
   "Spear Mastery",
   "Polearm Mastery",
   "Final Attack: Spear",
   "Final Attack: Polearm",
   "Spear Booster",
   "Polearm Booster",
   "Iron Will"
  ]
 },
 {
  "id": "skills-Magician",
  "answers": [
   "Improved MP Recovery",
   "Max MP Increase",
   "Magic Guard",
   "Magic Armor",
   "Energy Bolt",
   "Magic Claw",
   "MP Eater",
   "Meditation",
   "Teleport",
   "Slow",
   "Fire Arrow",
   "Poison Breath",
   "Cold Beam",
   "Thunder Bolt",
   "Heal",
   "Invincible",
   "Bless",
   "Holy Arrow"
  ]
 },
 {
  "id": "skills-Bowman",
  "answers": [
   "Critical Shot",
   "The Eye of Amazon",
   "Focus",
   "Power Knockback",
   "Arrow Blow",
   "Double Shot",
   "Bow Mastery",
   "Amazon's Judgement",
   "Final Attack: Bow",
   "Bow Booster",
   "Soul Arrow: Bow",
   "Arrow Bomb",
   "Crossbow Mastery",
   "Final Attack: Crossbow",
   "Crossbow Booster",
   "Soul Arrow: Crossbow",
   "Iron Arrow"
  ]
 },
 {
  "id": "skills-Thief",
  "answers": [
   "Nimble Body",
   "Keen Eyes",
   "Disorder",
   "Dark Sight",
   "Double Stab",
   "Lucky Seven",
   "Claw Mastery",
   "Critical Throw",
   "Critical Recovery",
   "Claw Booster",
   "Haste",
   "Drain",
   "Dagger Mastery",
   "Nimble Recovery",
   "Dagger Booster",
   "Steal",
   "Savage Blow"
  ]
 },
 {
  "id": "first-skill",
  "answers": [
   "Improved HP Recovery",
   "Max HP Increase",
   "Precise Strikes",
   "Iron Body",
   "Power Strike",
   "Slash Blast",
   "Improved MP Recovery",
   "Max MP Increase",
   "Magic Guard",
   "Magic Armor",
   "Energy Bolt",
   "Magic Claw",
   "Critical Shot",
   "The Eye of Amazon",
   "Focus",
   "Power Knockback",
   "Arrow Blow",
   "Double Shot",
   "Nimble Body",
   "Keen Eyes",
   "Disorder",
   "Dark Sight",
   "Double Stab",
   "Lucky Seven"
  ]
 },
 {
  "id": "second-skill",
  "answers": [
   "Sword Mastery",
   "Axe Mastery",
   "Final Attack: Sword",
   "Final Attack: Axe",
   "Sword Booster",
   "Axe Booster",
   "Rage",
   "Rush",
   "Blunt Weapon Mastery",
   "Final Attack: Blunt Weapon",
   "Blunt Weapon Booster",
   "Threaten",
   "Spear Mastery",
   "Polearm Mastery",
   "Final Attack: Spear",
   "Final Attack: Polearm",
   "Spear Booster",
   "Polearm Booster",
   "Iron Will",
   "MP Eater",
   "Meditation",
   "Teleport",
   "Slow",
   "Fire Arrow",
   "Poison Breath",
   "Cold Beam",
   "Thunder Bolt",
   "Heal",
   "Invincible",
   "Bless",
   "Holy Arrow",
   "Bow Mastery",
   "Amazon's Judgement",
   "Final Attack: Bow",
   "Bow Booster",
   "Soul Arrow: Bow",
   "Arrow Bomb",
   "Crossbow Mastery",
   "Final Attack: Crossbow",
   "Crossbow Booster",
   "Soul Arrow: Crossbow",
   "Iron Arrow",
   "Claw Mastery",
   "Critical Throw",
   "Critical Recovery",
   "Claw Booster",
   "Haste",
   "Drain",
   "Dagger Mastery",
   "Nimble Recovery",
   "Dagger Booster",
   "Steal",
   "Savage Blow"
  ]
 },
 {
  "id": "quest",
  "answers": [
   "Stirge Phobia",
   "First Greeting with Jake, the Town Resident",
   "The Reason Behind the Mushroom Studies",
   "I Need to Find My Daughter 1",
   "I Need to Find My Daughter 2",
   "Make a Match Cards Set",
   "Mrs. Ming Ming's First Worry",
   "Mrs. Ming Ming's Second Worry",
   "Estelle's Request",
   "Estelle's Special Sauce",
   "Pia and the Blue Mushroom",
   "Luke the Security Guy",
   "The Old Snail",
   "Hero of the Story",
   "Snail Hunt",
   "What I Learned About Snails",
   "I Need Help on My Homework!",
   "How to Enjoy Mushrooms",
   "How to Enjoy Mushrooms Even More",
   "Axes in the North Forest",
   "Kindling for the Stewpot",
   "A Stew With a Kick",
   "Hot Off the Field",
   "The Filing Error",
   "Chief Stan's Signature",
   "Don Hwang's Request",
   "Shumi's Request",
   "Andre's Request",
   "I'm Bored 1",
   "I'm Bored 2",
   "Alex's Request",
   "Talking to Stan",
   "Mother's Gold Watch",
   "Proof of Companionship",
   "Dr. Faymus's Request",
   "The Stump Horror Story",
   "Fixing Blackbull's House",
   "Searching for Fossils",
   "Delivering a Box of Fossils",
   "Research on Plant Fossils",
   "Research on Animal Fossils",
   "Transporting Drake's Skull",
   "Progress on Fossil Research",
   "Planting Trees",
   "The Smell Below",
   "Olaf's First Training",
   "Olaf's Second Training",
   "Phil's Call",
   "Teo's Weird Hobby",
   "Teo's Even Weirder Hobby"
  ]
 },
 {
  "id": "magic-weapon",
  "answers": [
   "Beginner's Wooden Wand",
   "Wooden Wand",
   "Hardwood Wand",
   "Metal Wand",
   "Ice Wand",
   "Wooden Staff",
   "Emerald Staff",
   "Sapphire Staff",
   "Old Wooden Staff",
   "Wizard Staff",
   "Mithril Wand",
   "Wizard Wand",
   "Fairy Wand",
   "Cromi",
   "Evil Tale",
   "Angel Wings",
   "Arc Staff",
   "Thorns",
   "Evil Wings"
  ]
 },
 {
  "id": "weapon",
  "answers": [
   "Mithril Wand",
   "Wizard Wand",
   "Fairy Wand",
   "Cromi",
   "Evil Tale",
   "Angel Wings",
   "Arc Staff",
   "Thorns",
   "Evil Wings",
   "Reef Claw",
   "Halfmoon Zamadar",
   "Gephart",
   "Korean Fan",
   "Bazlud",
   "Plastic Bottle",
   "Sai",
   "Sworn Brother Dagger",
   "Adamantium Guards",
   "Mithril Guards",
   "Steel Guards",
   "Bronze Guardian",
   "Dark Guardian",
   "Silver Guardian",
   "Adamantium Avarice",
   "Blood Avarice",
   "Dark Avarice",
   "Steel Avarice",
   "Blood Slain",
   "Dark Slain",
   "Sapphire Slain",
   "Steel Slain",
   "Blood Gigantic",
   "Bronze Gigantic",
   "Dark Gigantic",
   "Sapphire Gigantic",
   "Black Scarab",
   "Blue Scarab",
   "Brown Scarab",
   "Green Scarab",
   "Cass",
   "Shinkita",
   "Honorbound",
   "Deadly Fin",
   "Serpent’s Coil",
   "Golden River",
   "Kandine"
  ]
 },
 {
  "id": "weapon30",
  "answers": [
   "Ryden",
   "Eagle Crow",
   "Lollipop",
   "Newspaper Sword",
   "Aluminum Baseball Bat",
   "Gladius",
   "Fireman's Axe",
   "War Hammer",
   "Blue Axe",
   "Mithril Maul",
   "Scimitar",
   "Forked Spear",
   "Mithril Pole Arm",
   "Cass",
   "Mithril Wand",
   "Reef Claw",
   "Adamantium Guards",
   "Mithril Guards",
   "Steel Guards"
  ]
 },
 {
  "id": "mina",
  "answers": [
   "Apple",
   "Egg",
   "Pet Food",
   "Orange",
   "Red Potion",
   "Meat",
   "Lemon",
   "Orange Potion",
   "Blue Potion",
   "White Potion",
   "Return Scroll - Nearest Town",
   "Return Scroll to Lith Harbor",
   "Speed Potion",
   "Subi Throwing Stars",
   "Warrior Potion",
   "Sky-blue Wooden Chair",
   "Arrows for Bows",
   "Arrows for Crossbows"
  ]
 },
 {
  "id": "drops-pig",
  "answers": [
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Shoes Speed Scroll: Intermediate",
   "Pig's Head",
   "Stiff Feather",
   "Leather",
   "Red Potion",
   "Animal Fur Bundle",
   "Gold Ore",
   "Topaz Ore",
   "Amethyst Ore",
   "Lemon",
   "Pig's Ribbon",
   "Mithril Ore"
  ]
 },
 {
  "id": "drops-early",
  "answers": [
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Fork on a Stick",
   "Squishy Liquid",
   "Slime Bubble",
   "Red Potion",
   "Orihalcon Ore",
   "Sapphire Ore",
   "Lemona",
   "Omok Piece: Slime",
   "White Undershirt",
   "Sword",
   "Snail Shell",
   "Bronze Ore",
   "Garnet Ore",
   "Omok Table",
   "Wooden Staff",
   "Very Dry Branch",
   "Tree Branch",
   "Emerald Ore",
   "Wooden Wand",
   "Iron Ore",
   "Blue Snail Shell",
   "Amethyst Ore",
   "Topwear HP Scroll: Intermediate",
   "Razor",
   "Blue One-lined T-Shirt",
   "Red Snail Shell",
   "Silver Ore",
   "Opal Ore",
   "Overall Armor DEF Scroll: Intermediate",
   "Leather Purse"
  ]
 },
 {
  "id": "etc",
  "answers": [
   "Snail Shell",
   "Bronze Ore",
   "Garnet Ore",
   "Omok Table",
   "Very Dry Branch",
   "Tree Branch",
   "Emerald Ore",
   "Diamond Ore",
   "Orange Mushroom Cap",
   "Squishy Liquid",
   "Slime Bubble",
   "Orihalcon Ore",
   "Sapphire Ore",
   "Omok Piece: Slime",
   "Pig's Head",
   "Stiff Feather",
   "Leather",
   "Animal Fur Bundle",
   "Gold Ore",
   "Topaz Ore",
   "Amethyst Ore",
   "Pig's Ribbon",
   "Mithril Ore"
  ]
 },
 {
  "id": "materials-ore-wide",
  "answers": [
   "Bronze Ore",
   "Garnet Ore",
   "Orihalcon Ore",
   "Sapphire Ore",
   "Gold Ore",
   "Topaz Ore",
   "Emerald Ore",
   "Iron Ore",
   "Amethyst Ore",
   "Silver Ore",
   "Opal Ore",
   "Mithril Ore"
  ],
  "legacy": {
   "id": "materials-ore"
  }
 },
 {
  "id": "kpq-wide",
  "answers": [
   "Lakelis",
   "Cloto",
   "Nella",
   "Ligator",
   "Curse Eye",
   "Jr. Necki",
   "King Slime",
   "Slime",
   "Companion's Magic Box",
   "Squishy Shoes",
   "Black Crystal Ore",
   "Iron Ore",
   "Garnet Ore",
   "Gold Ore",
   "Topaz Ore",
   "Adamantium Ore",
   "Aquamarine Ore",
   "Bronze Ore",
   "Sapphire Ore",
   "Mithril Ore",
   "Orihalcon Ore",
   "Diamond Ore",
   "Amethyst Ore",
   "Silver Ore",
   "Emerald Ore",
   "Opal Ore",
   "Screw",
   "Red Potion",
   "Pure Water",
   "Unagi",
   "White Potion",
   "Elixir",
   "Blue Potion",
   "Orange Potion",
   "Speed Potion",
   "Black Sack",
   "Black Sack: Mano",
   "Black Sack: Stumpy",
   "Emerald Earrings",
   "Brown Bamboo Hat",
   "Sapphire Earrings",
   "Green Bamboo Hat",
   "Red Cross Earrings",
   "Gold Earrings",
   "Yellow Square",
   "Blue Bamboo Hat",
   "Star Earrings",
   "Lakelis Statue",
   "Overall Armor INT Scroll: Greater",
   "Overall Armor DEX Scroll: Greater",
   "Overall Armor LUK Scroll: Greater",
   "Overall Armor STR Scroll: Greater",
   "Overall Armor DEF Scroll: Greater",
   "Bottomwear DEF Scroll: Greater",
   "Topwear DEF Scroll: Greater",
   "Hat Accuracy Scroll: Greater",
   "Shoes Speed Scroll: Greater",
   "Cape DEX Scroll: Greater",
   "Earring INT Scroll: Intermediate",
   "Earring DEX Scroll: Intermediate",
   "Earring LUK Scroll: Intermediate",
   "Earring STR Scroll: Intermediate"
  ],
  "legacy": {
   "id": "kpq"
  }
 },
 {
  "id": "field-undead",
  "answers": [
   "Zombie Mushroom",
   "Jr. Wraith",
   "Zombie Lupin",
   "Skeledog",
   "Mummydog",
   "Wraith",
   "Shade",
   "Zombie Mushmom",
   "Rotten Mushroom",
   "Skeleton Soldier",
   "Sporewood",
   "Rotten Mushmom",
   "Officer Skeleton",
   "Commander Skeleton"
  ]
 },
 {
  "id": "field-ice",
  "answers": [
   "Ligator",
   "King Slime",
   "Cold Eye",
   "Raffle",
   "Aqumander",
   "Rafflesia",
   "Drake",
   "Croco",
   "Malady",
   "Commander Skeleton"
  ]
 },
 {
  "id": "field-fire-wide",
  "answers": [
   "Fire Boar",
   "King Slime",
   "Copper Drake",
   "Drake",
   "Malady",
   "Dark Stone Golem",
   "Red Drake",
   "Ligator",
   "Cold Eye",
   "Raffle",
   "Aqumander",
   "Rafflesia",
   "Croco",
   "Commander Skeleton"
  ],
  "legacy": {
   "id": "field-fire"
  }
 },
 {
  "id": "field-lightning-wide",
  "answers": [
   "Fairy",
   "King Slime",
   "Stumpy",
   "Darkwood",
   "Myewood",
   "Tauromacis",
   "Taurospear",
   "Ligator",
   "Cold Eye",
   "Raffle",
   "Aqumander",
   "Rafflesia",
   "Drake",
   "Croco",
   "Malady",
   "Commander Skeleton"
  ],
  "legacy": {
   "id": "field-lightning"
  }
 },
 {
  "id": "field-poison",
  "answers": [
   "Curse Eye",
   "Jr. Boogie",
   "Rafflesia",
   "Shade",
   "Duskmander",
   "Stone Golem",
   "Rotten Mushroom",
   "Dark Stone Golem",
   "Sporewood",
   "Rotten Mushmom",
   "Green Mushroom",
   "Commander Skeleton",
   "Jr. Balrog"
  ]
 },
 {
  "id": "field-projectile-wide",
  "answers": [
   "Stumpy",
   "Lupin",
   "Zombie Lupin",
   "Tortie",
   "Myewood",
   "Sporewood",
   "Red Drake",
   "Jr. Balrog",
   "Rotten Mushmom",
   "Tauromacis",
   "Taurospear"
  ],
  "legacy": {
   "id": "field-projectile"
  }
 },
 {
  "id": "field-elemental",
  "answers": [
   "Slime",
   "Octopus",
   "Bubbling",
   "Iron Hog",
   "Lorang",
   "Aqumander",
   "Echopus",
   "Clang",
   "King Clang",
   "Darkwood",
   "Stump",
   "Dark Stump",
   "Axe Stump",
   "Ghost Stump",
   "Dark Axe Stump",
   "Ligator",
   "Jr. Wraith",
   "Stumpy",
   "Cold Eye",
   "Mushmom",
   "Raffle",
   "Rafflesia",
   "Croco",
   "Myewood",
   "Sporewood",
   "Rotten Mushmom",
   "Zombie Mushroom",
   "Zombie Lupin",
   "Skeledog",
   "Mummydog",
   "Shade",
   "Wraith",
   "Malady",
   "Zombie Mushmom",
   "Rotten Mushroom",
   "Skeleton Soldier",
   "Dark Stone Golem",
   "Officer Skeleton",
   "Commander Skeleton",
   "Jr. Balrog",
   "Fire Boar",
   "Copper Drake",
   "Duskmander",
   "Red Drake",
   "Tauromacis",
   "Taurospear"
  ],
  "legacy": {
   "id": "field-magic"
  }
 },
 {
  "id": "hunt-resistant",
  "answers": [
   "Ligator",
   "King Slime",
   "Cold Eye",
   "Raffle",
   "Aqumander",
   "Rafflesia",
   "Drake",
   "Croco",
   "Malady",
   "Commander Skeleton",
   "Fire Boar",
   "Copper Drake",
   "Dark Stone Golem",
   "Red Drake",
   "Fairy",
   "Stumpy",
   "Darkwood",
   "Myewood",
   "Tauromacis",
   "Taurospear",
   "Curse Eye",
   "Jr. Boogie",
   "Shade",
   "Duskmander",
   "Stone Golem",
   "Rotten Mushroom",
   "Sporewood",
   "Rotten Mushmom",
   "Green Mushroom",
   "Jr. Balrog"
  ],
  "legacy": {
   "id": "boss-jump"
  }
 },
 {
  "id": "field-before-30",
  "answers": [
   "Snail",
   "Blue Snail",
   "Shroom",
   "Red Snail",
   "Stump",
   "Slime",
   "Pig",
   "Orange Mushroom",
   "Ribbon Pig",
   "Dark Stump",
   "Octopus",
   "Green Mushroom",
   "Bubbling",
   "Axe Stump",
   "Blue Mushroom",
   "Ghost Stump",
   "Mano",
   "Stirge",
   "Jr. Necki",
   "Horny Mushroom",
   "Dark Axe Stump",
   "Wooden Mask",
   "Rocky Mask",
   "Zombie Mushroom",
   "Wild Boar",
   "Evil Eye",
   "Iron Hog",
   "Fairy"
  ],
  "legacy": {
   "id": "field-test"
  }
 },
 {
  "id": "field-30-up",
  "answers": [
   "Ligator",
   "Fire Boar",
   "Curse Eye",
   "Jr. Wraith",
   "Jr. Boogie",
   "Stumpy",
   "Lupin",
   "Lorang",
   "Glowshroom",
   "Cold Eye",
   "Mushmom",
   "Raffle",
   "Zombie Lupin",
   "Golden Stirge",
   "Aqumander",
   "Skeledog",
   "Copper Drake",
   "Echopus",
   "Tortie",
   "Mummydog",
   "Rafflesia",
   "Shade",
   "Wraith",
   "Clang",
   "Drake",
   "Duskmander",
   "King Clang",
   "Croco",
   "Myewood",
   "Malady",
   "Zombie Mushmom",
   "Rotten Mushroom",
   "Stone Golem",
   "Skeleton Soldier",
   "Dark Stone Golem",
   "Sporewood",
   "Red Drake",
   "Rotten Mushmom",
   "Wild Kargo",
   "Officer Skeleton",
   "Tauromacis",
   "Commander Skeleton",
   "Taurospear",
   "Jr. Balrog",
   "Darkwood",
   "Darkwood's Clone"
  ],
  "legacy": {
   "id": "field-hollow"
  }
 },
 {
  "id": "hunt-one-word",
  "answers": [
   "Snail",
   "Shroom",
   "Stump",
   "Slime",
   "Pig",
   "Octopus",
   "Bubbling",
   "Mano",
   "Stirge",
   "Fairy",
   "Ligator",
   "Stumpy",
   "Lupin",
   "Lorang",
   "Glowshroom",
   "Mushmom",
   "Raffle",
   "Aqumander",
   "Skeledog",
   "Echopus",
   "Tortie",
   "Mummydog",
   "Rafflesia",
   "Shade",
   "Wraith",
   "Clang",
   "Drake",
   "Duskmander",
   "Croco",
   "Myewood",
   "Malady",
   "Sporewood",
   "Tauromacis",
   "Taurospear",
   "Darkwood"
  ],
  "legacy": {
   "id": "route-subway"
  }
 },
 {
  "id": "route-tunnels",
  "answers": [
   "Ant Tunnel I",
   "Ant Tunnel II",
   "Ant Tunnel III",
   "Ant Tunnel IV",
   "Deep Ant Tunnel I",
   "Deep Ant Tunnel II",
   "Ant Tunnel Park",
   "Decayed Tunnel I",
   "Decayed Tunnel II",
   "Decayed Tunnel III",
   "Forgotten Dungeon Tunnel",
   "The Tunnel That Lost Light I",
   "The Tunnel That Lost Light II",
   "The Tree Tunnel At the Forest Up North"
  ],
  "legacy": {
   "id": "route-florina"
  }
 },
 {
  "id": "route-passage-wide",
  "answers": [
   "Another Sanctuary",
   "Bygone Days",
   "Decayed Tunnel I",
   "Decayed Tunnel II",
   "Decayed Tunnel III",
   "Dilapidated Tomb",
   "Lingering Regret",
   "Perilous Descent I",
   "Perilous Descent II",
   "Perilous Descent III",
   "Precipice of Darkness",
   "Rotting Shaft I",
   "Rotting Shaft II",
   "Cave Fairy Sanctuary",
   "Cave Fairy Store",
   "Forbidden Entrance",
   "Forgotten Dungeon Tunnel",
   "Forgotten Entrance I",
   "Forgotten Entrance II",
   "Forgotten Entrance III",
   "Forgotten Hollow",
   "Primeval Forest I",
   "Primeval Forest II",
   "Primeval Forest III",
   "The End of Fleeting Light",
   "The Faded Canopy",
   "The Faded Threshold"
  ],
  "legacy": {
   "id": "route-passage"
  }
 },
 {
  "id": "skills-job-Ice-Lightning-wide",
  "answers": [
   "Teleport",
   "MP Eater",
   "Slow",
   "Meditation",
   "Cold Beam",
   "Thunder Bolt",
   "Improved MP Recovery",
   "Max MP Increase",
   "Magic Guard",
   "Magic Armor",
   "Energy Bolt",
   "Magic Claw"
  ],
  "legacy": {
   "id": "skills-job-Ice-Lightning"
  }
 },
 {
  "id": "skills-job-Fire-Poison-wide",
  "answers": [
   "Teleport",
   "MP Eater",
   "Slow",
   "Meditation",
   "Fire Arrow",
   "Poison Breath",
   "Improved MP Recovery",
   "Max MP Increase",
   "Magic Guard",
   "Magic Armor",
   "Energy Bolt",
   "Magic Claw"
  ],
  "legacy": {
   "id": "skills-job-Fire-Poison"
  }
 },
 {
  "id": "skills-job-Cleric-wide",
  "answers": [
   "Teleport",
   "MP Eater",
   "Heal",
   "Invincible",
   "Bless",
   "Holy Arrow",
   "Meditation",
   "Slow",
   "Fire Arrow",
   "Poison Breath",
   "Cold Beam",
   "Thunder Bolt"
  ],
  "legacy": {
   "id": "skills-job-Cleric"
  }
 },
 {
  "id": "skills-job-Assassin-wide",
  "answers": [
   "Claw Mastery",
   "Critical Throw",
   "Claw Booster",
   "Critical Recovery",
   "Drain",
   "Haste",
   "Dagger Mastery",
   "Dagger Booster",
   "Nimble Recovery",
   "Steal",
   "Savage Blow"
  ],
  "legacy": {
   "id": "skills-job-Assassin"
  }
 },
 {
  "id": "skills-bowman-second",
  "answers": [
   "Bow Mastery",
   "Amazon's Judgement",
   "Final Attack: Bow",
   "Bow Booster",
   "Soul Arrow: Bow",
   "Arrow Bomb",
   "Crossbow Mastery",
   "Final Attack: Crossbow",
   "Crossbow Booster",
   "Soul Arrow: Crossbow",
   "Iron Arrow"
  ],
  "legacy": {
   "id": "skills-job-Bandit"
  }
 },
 {
  "id": "stock-sauna",
  "answers": [
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Subi Throwing Stars",
   "Return Scroll - Nearest Town",
   "Unagi",
   "Pure Water",
   "Red Potion",
   "Orange Potion",
   "White Potion",
   "Blue Potion",
   "Apple",
   "Meat",
   "Orange",
   "Lemon",
   "Egg",
   "Return Scroll to Sleepywood"
  ],
  "legacy": {
   "id": "stock-snacks"
  }
 },
 {
  "id": "stock-shared-wide",
  "answers": [
   "Unagi",
   "Pure Water",
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Subi Throwing Stars",
   "Return Scroll - Nearest Town",
   "Fried Chicken",
   "Hot Dog",
   "Pizza",
   "Hamburger",
   "Hot Dog Supreme",
   "Salad",
   "Cake"
  ],
  "legacy": {
   "id": "stock-shared"
  }
 },
 {
  "id": "materials-wand",
  "answers": [
   "Processed Wood",
   "Orange Mushroom Cap",
   "Iron Ingot",
   "Blue Mushroom Cap",
   "Screw",
   "Mithril Ingot",
   "Piece of Ice",
   "Aquamarine",
   "Topaz",
   "Sapphire",
   "Diamond",
   "Fairy Wing"
  ]
 },
 {
  "id": "drops-scroll-wide",
  "answers": [
   "Shoes Speed Scroll: Intermediate",
   "Topwear HP Scroll: Intermediate",
   "Overall Armor DEF Scroll: Intermediate",
   "Gloves Magic Attack Scroll: Greater",
   "Gloves Magic Attack Scroll: Intermediate",
   "Claw Attack Scroll: Greater",
   "Pet Equip Speed Scroll: Intermediate",
   "Hat Accuracy Scroll: Lesser",
   "Hat HP Scroll: Lesser",
   "Hat MP Scroll: Lesser",
   "Topwear DEF Scroll: Lesser",
   "Overall Armor DEF Scroll: Lesser",
   "Bottomwear DEF Scroll: Lesser",
   "Shoes Evasion Scroll: Lesser",
   "Shield DEF Scroll: Lesser",
   "Cape Weapon Def. Scroll: Lesser",
   "Cape Magic Def. Scroll: Lesser",
   "Cape Accuracy Scroll: Lesser",
   "One-Handed Sword Attack Scroll: Lesser",
   "One-Handed Axe Attack Scroll: Lesser",
   "One-Handed Blunt Weapon Attack Scroll: Lesser",
   "Dagger Attack Scroll: Lesser",
   "Wand Magic Attack Scroll: Lesser",
   "Staff Magic Attack Scroll: Lesser",
   "Two-handed Sword Attack Scroll: Lesser",
   "Two-handed Axe Attack Scroll: Lesser",
   "Two-handed Blunt Weapon Attack Scroll: Lesser",
   "Spear Attack Scroll: Lesser",
   "Polearm Attack Scroll: Lesser",
   "Bow Attack Scroll: Lesser",
   "Crossbow Attack Scroll: Lesser",
   "Claw Attack Scroll: Lesser",
   "Overall Armor INT Scroll: Greater",
   "Overall Armor DEX Scroll: Greater",
   "Overall Armor LUK Scroll: Greater",
   "Overall Armor STR Scroll: Greater",
   "Overall Armor DEF Scroll: Greater",
   "Bottomwear DEF Scroll: Greater",
   "Topwear DEF Scroll: Greater",
   "Hat Accuracy Scroll: Greater",
   "Shoes Speed Scroll: Greater",
   "Cape DEX Scroll: Greater",
   "Earring INT Scroll: Intermediate",
   "Earring DEX Scroll: Intermediate",
   "Earring LUK Scroll: Intermediate",
   "Earring STR Scroll: Intermediate"
  ],
  "legacy": {
   "id": "drops-scroll"
  }
 },
 {
  "id": "gear-bow",
  "answers": [
   "Beginner's War Bow",
   "War Bow",
   "Composite Bow",
   "Hunter's Bow",
   "Battle Bow",
   "Ryden",
   "Red Viper",
   "Vaulter 2000",
   "Magical Destruction Bow",
   "Olympus",
   "Asianic Bow",
   "Blue Hinkel",
   "Golden Hinkel",
   "Red Hinkel"
  ]
 },
 {
  "id": "gear-crossbow",
  "answers": [
   "Crossbow",
   "Battle Crossbow",
   "Balanche",
   "Mountain Crossbow",
   "Eagle Crow",
   "Heckler",
   "Silver Crow",
   "Rower",
   "Golden Crow",
   "Gross Jaeger"
  ]
 },
 {
  "id": "gear-stars",
  "answers": [
   "Hwabi Throwing Stars",
   "Icicle",
   "Ilbi Throwing Stars",
   "Kumbi Throwing Stars",
   "Mokbi Throwing Stars",
   "Snowball",
   "Steely Throwing Knives",
   "Subi Throwing Stars",
   "Tobi Throwing Stars",
   "Wolbi Throwing Stars",
   "Wooden Top"
  ]
 },
 {
  "id": "gear-dagger",
  "answers": [
   "Razor",
   "Fruit Knife",
   "Beginner's Triangular Zamadar",
   "Triangular Zamadar",
   "Field Dagger",
   "Triple-Tipped Zamadar",
   "Coconut Knife",
   "Stinger",
   "Iron Dagger",
   "Forked Dagger",
   "Cass",
   "Reef Claw",
   "Halfmoon Zamadar",
   "Gephart",
   "Korean Fan",
   "Bazlud",
   "Plastic Bottle",
   "Sai",
   "Shinkita",
   "Honorbound",
   "Sworn Brother Dagger",
   "Deadly Fin",
   "Serpent’s Coil",
   "Golden River",
   "Kandine"
  ]
 },
 {
  "id": "gear-claw",
  "answers": [
   "Beginner's Garnier",
   "Garnier",
   "Gold Titans",
   "Mithril Titans",
   "Steel Titans",
   "Adamantium Igor",
   "Bronze Igor",
   "Steel Igor",
   "Meba",
   "Adamantium Guards",
   "Mithril Guards",
   "Steel Guards",
   "Bronze Guardian",
   "Dark Guardian",
   "Silver Guardian",
   "Adamantium Avarice",
   "Blood Avarice",
   "Dark Avarice",
   "Steel Avarice",
   "Blood Slain",
   "Dark Slain",
   "Sapphire Slain",
   "Steel Slain",
   "Blood Gigantic",
   "Bronze Gigantic",
   "Dark Gigantic",
   "Sapphire Gigantic",
   "Black Scarab",
   "Blue Scarab",
   "Brown Scarab",
   "Green Scarab"
  ]
 },
 {
  "id": "gear-spear",
  "answers": [
   "Spear",
   "Fork on a Stick",
   "Fish Spear",
   "Forked Spear",
   "Nakamaki",
   "Zeco",
   "Bamboo Spear",
   "Heavenpiercer",
   "Serpent’s Tongue",
   "Holy Spear",
   "Redemption"
  ]
 },
 {
  "id": "gear-polearm",
  "answers": [
   "Pole Arm",
   "Aqua Snowboard",
   "Iron Ball",
   "Studded Polearm",
   "Silver Snowboard",
   "Janitor's Mop",
   "Mithril Pole Arm",
   "Axe Pole Arm",
   "Crescent Polearm",
   "Ascetic Path",
   "Indigo Mop",
   "White Mop",
   "Yellow Mop",
   "The Nine Dragons",
   "Skylar",
   "The Gold Dragon"
  ]
 },
 {
  "id": "gear-axe",
  "answers": [
   "Double Axe",
   "Battle Axe",
   "Scythe",
   "Mithril Axe",
   "Fireman's Axe",
   "Dankke",
   "Blue Counter",
   "Green Paint Brush",
   "Kaiser",
   "Buck",
   "Black Paint Brush",
   "Hawkhead",
   "Mikhail",
   "Metal Axe",
   "Iron Axe",
   "Pickaxe",
   "Two-Handed Axe",
   "Blue Axe",
   "Niam",
   "Sabretooth",
   "Bardiche",
   "The Rising",
   "The Shining",
   "Chrono"
  ]
 },
 {
  "id": "gear-blunt",
  "answers": [
   "Steel Pipe",
   "Leather Purse",
   "Mace",
   "Red Brick",
   "Hammer",
   "Square Shovel",
   "Hard Briefcase",
   "Iron Mace",
   "Pointed Shovel",
   "Fusion Mace",
   "Pig Illustrated",
   "Plunger",
   "Lollipop",
   "War Hammer",
   "Blue Flowery Tube",
   "Heavy Hammer",
   "Jacker",
   "Purple Tube",
   "Iron Truncheon",
   "Red Flowery Tube",
   "Black Tube",
   "Knuckle Mace",
   "Frying Pan",
   "Emergency Rescue Tube",
   "Tamus",
   "Colorful Tube",
   "The Judgement",
   "Wooden Mallet",
   "Heavy Mace",
   "Square Hammer",
   "Monkey Wrench",
   "Mithril Maul",
   "Sledgehammer",
   "Titan",
   "Spiked Mace",
   "Golden Mole",
   "The Blessing",
   "Gigantic Sledge"
  ]
 },
 {
  "id": "gear-one-sword",
  "answers": [
   "Beginner's Long Sword",
   "Long Sword",
   "Pumpkin Basket",
   "Sabre",
   "Saw",
   "Machete",
   "Viking Sword",
   "Eloon",
   "Sky Blue Umbrella",
   "Gladius",
   "Newspaper Sword",
   "Cutlus",
   "Red Whip",
   "Traus",
   "Yellow Umbrella",
   "Bamboo Sword",
   "Beige Umbrella",
   "Hero's Gladius",
   "Jeweled Katar",
   "Green Umbrella",
   "Neocora",
   "Light Purple Umbrella",
   "Red Katana"
  ]
 },
 {
  "id": "gear-two-sword",
  "answers": [
   "Wooden Sword",
   "Wooden Baseball Bat",
   "Two-Handed Sword",
   "Broadsword",
   "Aluminum Baseball Bat",
   "Scimitar",
   "Lionheart",
   "Zard",
   "Blade of Harmony",
   "Lion's Fang",
   "Sparta",
   "Doombringer"
  ]
 },
 {
  "id": "gear-shield",
  "answers": [
   "Stolen Fence",
   "Pan Lid",
   "Wooden Buckler",
   "Steel Shield",
   "Mithril Buckler",
   "Jurgen Wristguard",
   "Mystic Shield",
   "Nimble Wristguard",
   "Seclusion Wristguard",
   "Red Triangular Shield",
   "Manhole Cover",
   "Red Cross Shield",
   "Battle Shield",
   "Esther Shield",
   "Adamantium Tower Shield",
   "Mithril Tower Shield",
   "Steel Tower Shield",
   "Skull Shield",
   "Adamantium Legend Shield",
   "Silver Legend Shield",
   "Wooden Legend Shield",
   "Gold Ancient Shield",
   "Silver Ancient Shield",
   "Steel Ancient Shield"
  ]
 },
 {
  "id": "gear-cape",
  "answers": [
   "Old Raggedy Cape",
   "Black Justice Cape",
   "Blue Justice Cape",
   "Red Justice Cape",
   "White Justice Cape",
   "Blue Icarus Cape",
   "Green Icarus Cape",
   "Yellow Icarus Cape",
   "Black Napoleon",
   "Blue Napoleon",
   "Green Napoleon",
   "Red Napoleon",
   "White Napoleon",
   "Black Magic Cape",
   "Blue Magic Cape",
   "Red Magic Cape",
   "White Magic Cape",
   "Black Gaia Cape",
   "Blue Gaia Cape",
   "Red Gaia Cape",
   "White Gaia Cape"
  ]
 },
 {
  "id": "gear-earring",
  "answers": [
   "Amethyst Earrings",
   "Single Earring",
   "Weighted Earrings",
   "Yellow Square",
   "Gold Earrings",
   "Leaf Earrings",
   "Red Cross Earrings",
   "Faded Maple Leaf Earrings",
   "Emerald Earrings",
   "Lightning Earrings",
   "Star Earrings",
   "Cat's Eye",
   "Sapphire Earrings",
   "Blue Moon",
   "Firefly Earrings",
   "Pansy Earrings",
   "Red-Hearted Earrings",
   "Skull Earrings",
   "Crystal Flower Earrings",
   "Holy Cross Earrings",
   "Henesys Earrings",
   "Kerning City Earrings",
   "Pink-Flowered Earrings",
   "Gold Drop Earrings",
   "Metal Silver Earrings"
  ]
 },
 {
  "id": "gear-lv10",
  "answers": [
   "Beginner's War Bow",
   "War Bow",
   "Crossbow",
   "Beginner's Garnier",
   "Garnier",
   "Beginner's Triangular Zamadar",
   "Triangular Zamadar",
   "Spear",
   "Pole Arm",
   "Wooden Staff",
   "Beginner's Wooden Wand",
   "Wooden Wand",
   "Double Axe",
   "Steel Pipe",
   "Beginner's Long Sword",
   "Long Sword",
   "Pumpkin Basket",
   "Metal Axe",
   "Wooden Mallet",
   "Wooden Sword"
  ]
 },
 {
  "id": "gear-lv50",
  "answers": [
   "Olympus",
   "Rower",
   "Blood Slain",
   "Dark Slain",
   "Sapphire Slain",
   "Steel Slain",
   "Plastic Bottle",
   "Sai",
   "Shinkita",
   "Serpent’s Tongue",
   "The Nine Dragons",
   "Cromi",
   "Buck",
   "Black Tube",
   "Knuckle Mace",
   "Jeweled Katar",
   "The Rising",
   "Golden Mole",
   "Lion's Fang"
  ]
 },
 {
  "id": "gear-lv70",
  "answers": [
   "Blue Hinkel",
   "Golden Hinkel",
   "Red Hinkel",
   "Gross Jaeger",
   "Black Scarab",
   "Blue Scarab",
   "Brown Scarab",
   "Green Scarab",
   "Golden River",
   "Kandine",
   "Redemption",
   "The Gold Dragon",
   "Angel Wings",
   "Mikhail",
   "Colorful Tube",
   "The Judgement",
   "Red Katana",
   "Chrono",
   "Gigantic Sledge",
   "Doombringer"
  ]
 },
 {
  "id": "stock-karl",
  "answers": [
   "War Bow",
   "Composite Bow",
   "Hunter's Bow",
   "Battle Bow",
   "Crossbow",
   "Battle Crossbow",
   "Balanche",
   "Mountain Crossbow",
   "Sword",
   "Leather Purse",
   "Red Brick",
   "Hard Briefcase",
   "Plunger"
  ]
 },
 {
  "id": "stock-flora",
  "answers": [
   "Wooden Wand",
   "Hardwood Wand",
   "Metal Wand",
   "Ice Wand",
   "Sapphire Staff",
   "Wooden Staff",
   "Emerald Staff",
   "Old Wooden Staff",
   "Wizard Staff",
   "Mace",
   "Iron Mace",
   "Fusion Mace",
   "Sky Blue Umbrella"
  ]
 },
 {
  "id": "stock-river",
  "answers": [
   "Long Sword",
   "Sabre",
   "Viking Sword",
   "Machete",
   "Eloon",
   "Field Dagger",
   "Coconut Knife",
   "Iron Dagger",
   "Battle Axe",
   "Mithril Axe",
   "Mace",
   "Iron Mace",
   "Fusion Mace",
   "Wooden Sword",
   "Two-Handed Sword",
   "Broadsword",
   "Metal Axe",
   "Iron Axe",
   "Two-Handed Axe",
   "Wooden Mallet",
   "Heavy Mace",
   "Square Hammer",
   "Spear",
   "Fork on a Stick",
   "Pole Arm",
   "Iron Ball",
   "Studded Polearm",
   "Wooden Buckler",
   "Mithril Buckler",
   "Steel Shield",
   "Red Triangular Shield"
  ]
 },
 {
  "id": "stock-manny",
  "answers": [
   "Long Sword",
   "Square Shovel",
   "Triangular Zamadar",
   "Field Dagger",
   "Triple-Tipped Zamadar",
   "Pointed Shovel",
   "Coconut Knife",
   "Stinger",
   "Iron Dagger",
   "Forked Dagger",
   "Wooden Sword",
   "Metal Axe",
   "Wooden Mallet",
   "Spear",
   "Fork on a Stick",
   "Pole Arm",
   "Garnier",
   "Steel Titans",
   "Steel Igor",
   "Meba"
  ]
 },
 {
  "id": "stock-valen",
  "answers": [
   "Red Potion",
   "Orange Potion",
   "White Potion",
   "Blue Potion",
   "Apple",
   "Egg",
   "Fried Chicken",
   "Meat",
   "Hot Dog",
   "Pizza",
   "Hamburger",
   "Hot Dog Supreme",
   "Unagi",
   "Ice Cream Pop",
   "Orange",
   "Lemon",
   "Salad",
   "Pure Water",
   "Red Bean Sundae",
   "Cake",
   "Watermelon",
   "Pet Food",
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Subi Throwing Stars"
  ]
 },
 {
  "id": "stock-luma",
  "answers": [
   "Red Potion",
   "Orange Potion",
   "White Potion",
   "Blue Potion",
   "Lemon",
   "Unagi",
   "Orange Juice",
   "Grape Juice",
   "Return Scroll - Nearest Town",
   "Return Scroll to Forgotten Hollow",
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Subi Throwing Stars"
  ]
 },
 {
  "id": "stock-tulcus",
  "answers": [
   "Hat Accuracy Scroll: Lesser",
   "Hat HP Scroll: Lesser",
   "Hat MP Scroll: Lesser",
   "Topwear DEF Scroll: Lesser",
   "Overall Armor DEF Scroll: Lesser",
   "Bottomwear DEF Scroll: Lesser",
   "Shoes Evasion Scroll: Lesser",
   "Shield DEF Scroll: Lesser",
   "Cape Weapon Def. Scroll: Lesser",
   "Cape Magic Def. Scroll: Lesser",
   "Cape Accuracy Scroll: Lesser"
  ]
 },
 {
  "id": "stock-moth",
  "answers": [
   "One-Handed Sword Attack Scroll: Lesser",
   "One-Handed Axe Attack Scroll: Lesser",
   "One-Handed Blunt Weapon Attack Scroll: Lesser",
   "Dagger Attack Scroll: Lesser",
   "Wand Magic Attack Scroll: Lesser",
   "Staff Magic Attack Scroll: Lesser",
   "Two-handed Sword Attack Scroll: Lesser",
   "Two-handed Axe Attack Scroll: Lesser",
   "Two-handed Blunt Weapon Attack Scroll: Lesser",
   "Spear Attack Scroll: Lesser",
   "Polearm Attack Scroll: Lesser",
   "Bow Attack Scroll: Lesser",
   "Crossbow Attack Scroll: Lesser",
   "Claw Attack Scroll: Lesser"
  ]
 },
 {
  "id": "route-island",
  "answers": [
   "A Split Road",
   "East Entrance to Mushroom Town",
   "Mushroom Town",
   "Mushroom Town - West Entrance",
   "Mushroom Town Townstreet",
   "Snail Hunting Ground I",
   "Snail Hunting Ground II",
   "Snail Hunting Ground III",
   "Southperry",
   "Southperry Armor Store",
   "Amherst",
   "Amherst Department Store",
   "Amherst Townstreet",
   "Amherst Weapon Store",
   "Dangerous Forest",
   "Hunting Ground Middle of the Forest I",
   "Hunting Ground Middle of the Forest II",
   "In a Small Forest",
   "Mushroom Garden",
   "Snail Field of Flowers",
   "Snail Garden",
   "The Field East of Amherst",
   "The Field West of Amherst",
   "Tomato Field"
  ]
 },
 {
  "id": "route-warning",
  "answers": [
   "Dangerous Croko I",
   "Dangerous Croko II",
   "Deep Valley I",
   "Deep Valley II",
   "Deep Valley III",
   "Henesys Dungeon Entrance",
   "Perion Dungeon Entrance",
   "The Burnt Land I",
   "The Burnt Land II",
   "The Burnt Land III",
   "The Burnt Land IV",
   "The Burnt Land V",
   "The Road to the Dungeon",
   "The Swamp of Despair I",
   "The Swamp of Despair II",
   "The Swamp of Despair III"
  ]
 },
 {
  "id": "route-shallow",
  "answers": [
   "Cave Fairy Sanctuary",
   "Cave Fairy Store",
   "Forbidden Entrance",
   "Forgotten Dungeon Tunnel",
   "Forgotten Entrance I",
   "Forgotten Entrance II",
   "Forgotten Entrance III",
   "Forgotten Hollow",
   "Primeval Forest I",
   "Primeval Forest II",
   "Primeval Forest III",
   "The End of Fleeting Light",
   "The Faded Canopy",
   "The Faded Threshold"
  ]
 },
 {
  "id": "route-dungeon",
  "answers": [
   "Another Entrance",
   "Another Path",
   "Ant Tunnel I",
   "Ant Tunnel II",
   "Ant Tunnel III",
   "Ant Tunnel IV",
   "Ant Tunnel Park",
   "Damp Forest",
   "Damp Tree-Forest",
   "Dangerous Steam",
   "Dark Cave",
   "Deep Ant Tunnel I",
   "Deep Ant Tunnel II",
   "Deep Forest",
   "Drake Hunting Ground",
   "Drake's Meal Table",
   "Hunting Ground in the Deep Forest I",
   "Hunting Ground in the Deep Forest II",
   "Regular Sauna",
   "Sanctuary Entrance I",
   "Sanctuary Entrance II",
   "Sanctuary Entrance III",
   "Sanctuary Entrance IV",
   "Sleepy Dungeon I",
   "Sleepy Dungeon II",
   "Sleepy Dungeon III",
   "Sleepy Dungeon IV",
   "Sleepy Dungeon V",
   "Sleepywood",
   "Sleepywood Hotel",
   "Swampy Land in a Deep Forest",
   "The Cave of Evil Eye I",
   "The Cave of Evil Eye II",
   "The Cave of Evil Eye III",
   "The Cave of Evil Eye IV",
   "The Cursed Sanctuary",
   "The Grave of Mushmom",
   "The Tunnel That Lost Light I",
   "The Tunnel That Lost Light II",
   "VIP Sauna",
   "Wild Kargo's Area"
  ]
 },
 {
  "id": "route-hene",
  "answers": [
   "A Hill West of Henesys",
   "Forest West of Henesys",
   "Henesys",
   "Henesys Department Store",
   "Henesys Hair Salon",
   "Henesys Hunting Ground I",
   "Henesys Hunting Ground II",
   "Henesys Hunting Ground III",
   "Henesys Market",
   "Henesys Park",
   "Henesys Plastic Surgery",
   "Henesys Skin-Care",
   "Henesys Town Hall",
   "Henesys Townstreet",
   "Henesys Weapon Store",
   "The Forest East of Henesys",
   "The Hill East of Henesys",
   "The Rain-Forest East of Henesys",
   "Henesys Dungeon Entrance"
  ]
 },
 {
  "id": "route-forest",
  "answers": [
   "Dungeon, Southern Forest I",
   "Dungeon, Southern Forest II",
   "Dungeon, Southern Forest III",
   "Dungeon, Southern Forest IV",
   "Forest West of Henesys",
   "Kerning City Middle Forest I",
   "Kerning City Middle Forest II",
   "Kerning City Middle Forest III",
   "L Forest I",
   "L Forest II",
   "L Forest III",
   "Monkey Forest II",
   "The Forest East of Henesys",
   "The Forest North of Ellinia",
   "The Forest of Wisdom",
   "The Forest South of Ellinia",
   "The Rain-Forest East of Henesys",
   "The Tree That Grew I",
   "The Tree That Grew II",
   "The Tree That Grew III",
   "The Tree Tunnel At the Forest Up North",
   "Tree Dungeon, Forest Up North I",
   "Tree Dungeon, Forest Up North II",
   "Tree Dungeon, Forest Up North III",
   "Tree Dungeon, Forest Up North IV",
   "Tree Dungeon, Forest Up North IX",
   "Tree Dungeon, Forest Up North V",
   "Tree Dungeon, Forest Up North VI",
   "Tree Dungeon, Forest Up North VII",
   "Tree Dungeon, Forest Up North VIII",
   "Tree Dungeon, Monkey Forest I"
  ]
 },
 {
  "id": "route-indoors",
  "answers": [
   "Ellinia Department Store",
   "Ellinia Weapon Store",
   "Henesys Department Store",
   "Henesys Weapon Store",
   "Kerning City Pharmacy",
   "Kerning City Repair Shop",
   "Kerning City Self-Defence Item Store",
   "Lith Harbor Armor Shop",
   "Lith Harbor Department Store",
   "Lith Harbor Weapon Shop",
   "Perion Department Store",
   "Perion Weapon Store"
  ]
 },
 {
  "id": "route-rock",
  "answers": [
   "East Rocky Mountain I",
   "East Rocky Mountain II",
   "East Rocky Mountain III",
   "East Rocky Mountain IV",
   "East Rocky Mountain V",
   "East Rocky Mountain VI",
   "East Rocky Mountain VII",
   "Excavation Site Camp",
   "Excavation Site I",
   "Excavation Site II",
   "Excavation Site III",
   "Remains Cliff",
   "Remains Tomb I",
   "Remains Tomb II",
   "Remains Tomb III",
   "Remains Tomb IV",
   "Rocky Road I",
   "Rocky Road II",
   "Rocky Road III",
   "West Rocky Mountain I",
   "West Rocky Mountain II",
   "West Rocky Mountain III",
   "West Rocky Mountain IV"
  ]
 },
 {
  "id": "npc-island",
  "answers": [
   "Biggs",
   "Heena",
   "Lucas",
   "Nina",
   "Peter",
   "Pio",
   "Rain",
   "Roger",
   "Sam",
   "Sen",
   "Sera",
   "Todd",
   "Lucy",
   "Pan",
   "Sid",
   "Shanks",
   "Bari",
   "Robin",
   "Yoona"
  ]
 },
 {
  "id": "npc-mister",
  "answers": [
   "Mr. Lee",
   "Mr. Park",
   "Mr. Thunder",
   "Mr. Wang",
   "Mr. Hong",
   "Mr. Pickall",
   "Mr. Oh",
   "Mr. Sweatbottom",
   "Mr. Wetbottom",
   "Mr. Goldstein",
   "Mr. Kim"
  ],
  "legacy": {
   "id": "npc-services"
  }
 },
 {
  "id": "route-second",
  "answers": [
   "Ant Tunnel II",
   "Deep Ant Tunnel II",
   "Decayed Tunnel II",
   "Perilous Descent II",
   "Rotting Shaft II",
   "Snail Hunting Ground II",
   "Hunting Ground Middle of the Forest II",
   "Dangerous Croko II",
   "Deep Valley II",
   "The Burnt Land II",
   "The Swamp of Despair II",
   "Forgotten Entrance II",
   "Primeval Forest II",
   "Hunting Ground in the Deep Forest II",
   "Sanctuary Entrance II",
   "Sleepy Dungeon II",
   "The Cave of Evil Eye II",
   "The Tunnel That Lost Light II",
   "Henesys Hunting Ground II",
   "Dungeon, Southern Forest II",
   "Kerning City Middle Forest II",
   "L Forest II",
   "Monkey Forest II",
   "The Tree That Grew II",
   "Tree Dungeon, Forest Up North II",
   "East Rocky Mountain II",
   "Excavation Site II",
   "Remains Tomb II",
   "Rocky Road II",
   "West Rocky Mountain II"
  ],
  "legacy": {
   "id": "npc-instructors"
  }
 },
 {
  "id": "npc-beach",
  "answers": [
   "Beth",
   "KC",
   "Rael",
   "Riel",
   "Roel",
   "Pison",
   "Valen",
   "VIP Cab",
   "Maple Administrator",
   "Mina",
   "Natasha",
   "Silver",
   "Olaf",
   "Jane",
   "John",
   "Teo",
   "Phil",
   "Pason",
   "Paul",
   "Chef",
   "Kirdan",
   "Mr. Goldstein",
   "Mr. Kim",
   "Mariel",
   "Inky"
  ]
 },
 {
  "id": "hunt-one-hit",
  "answers": [
   "Snail",
   "Blue Snail",
   "Shroom",
   "Red Snail",
   "Stump",
   "Slime",
   "Pig",
   "Orange Mushroom",
   "Ribbon Pig",
   "Dark Stump",
   "Octopus",
   "Green Mushroom"
  ]
 },
 {
  "id": "hunt-tank",
  "answers": [
   "Mano",
   "King Slime",
   "Stumpy",
   "Mushmom",
   "Shade",
   "King Clang",
   "Darkwood",
   "Zombie Mushmom",
   "Stone Golem",
   "Dark Stone Golem",
   "Red Drake",
   "Rotten Mushmom",
   "Wild Kargo",
   "Officer Skeleton",
   "Tauromacis",
   "Commander Skeleton",
   "Taurospear",
   "Jr. Balrog"
  ]
 },
 {
  "id": "hunt-xp",
  "answers": [
   "Myewood",
   "Malady",
   "Stone Golem",
   "Rotten Mushroom",
   "Skeleton Soldier",
   "Dark Stone Golem",
   "Sporewood",
   "Red Drake",
   "Wild Kargo",
   "Officer Skeleton",
   "Tauromacis",
   "Commander Skeleton",
   "Taurospear"
  ]
 },
 {
  "id": "hunt-range",
  "answers": [
   "Snail",
   "Blue Snail",
   "Shroom",
   "Red Snail",
   "Stump",
   "Slime",
   "Pig",
   "Orange Mushroom",
   "Ribbon Pig",
   "Dark Stump",
   "Green Mushroom",
   "Axe Stump",
   "Blue Mushroom",
   "Jr. Necki",
   "Horny Mushroom",
   "Dark Axe Stump",
   "Zombie Mushroom",
   "Curse Eye",
   "Lupin"
  ]
 },
 {
  "id": "hunt-dodge",
  "answers": [
   "Shade",
   "King Clang",
   "Zombie Mushmom",
   "Red Drake",
   "Rotten Mushmom",
   "Wild Kargo",
   "Officer Skeleton",
   "Tauromacis",
   "Commander Skeleton",
   "Taurospear",
   "Jr. Balrog"
  ]
 },
 {
  "id": "hunt-def",
  "answers": [
   "Stump",
   "Slime",
   "Dark Stump",
   "Bubbling",
   "Axe Stump",
   "Jr. Necki",
   "Horny Mushroom",
   "Dark Axe Stump",
   "Rocky Mask",
   "Wild Boar",
   "Iron Hog",
   "Ligator",
   "Fire Boar",
   "Curse Eye",
   "Jr. Wraith",
   "Glowshroom",
   "Raffle",
   "Aqumander",
   "Tortie",
   "Rafflesia",
   "Wraith",
   "Croco",
   "Myewood",
   "Stone Golem",
   "Rotten Mushroom",
   "Sporewood",
   "Wild Kargo",
   "Tauromacis"
  ]
 },
 {
  "id": "hunt-magic",
  "answers": [
   "Red Snail",
   "Octopus",
   "Green Mushroom",
   "Stirge",
   "Wooden Mask",
   "Zombie Mushroom",
   "Evil Eye",
   "Fairy",
   "Lupin",
   "Cold Eye",
   "Zombie Lupin",
   "Echopus",
   "Duskmander",
   "Malady",
   "Dark Stone Golem",
   "Taurospear"
  ]
 },
 {
  "id": "build-small",
  "answers": [
   "Precise Strikes",
   "Improved HP Recovery",
   "Max HP Increase",
   "Improved MP Recovery",
   "Magic Guard",
   "Max MP Increase",
   "Critical Shot",
   "The Eye of Amazon",
   "Power Knockback",
   "Keen Eyes",
   "Nimble Body"
  ]
 },
 {
  "id": "build-big",
  "answers": [
   "Rage",
   "Final Attack: Sword",
   "Final Attack: Axe",
   "Final Attack: Blunt Weapon",
   "Threaten",
   "Final Attack: Polearm",
   "Iron Will",
   "Final Attack: Spear",
   "Arrow Bomb",
   "Final Attack: Bow",
   "Iron Arrow",
   "Final Attack: Crossbow",
   "Cold Beam",
   "Thunder Bolt",
   "Fire Arrow",
   "Poison Breath",
   "Holy Arrow",
   "Heal",
   "Critical Throw",
   "Drain",
   "Savage Blow",
   "Steal"
  ]
 },
 {
  "id": "build-shared",
  "answers": [
   "Sword Mastery",
   "Rush",
   "Sword Booster",
   "Final Attack: Sword",
   "Amazon's Judgement",
   "Meditation",
   "Teleport",
   "MP Eater",
   "Slow",
   "Haste"
  ]
 },
 {
  "id": "build-weapons",
  "answers": [
   "Sword Mastery",
   "Axe Mastery",
   "Sword Booster",
   "Axe Booster",
   "Blunt Weapon Mastery",
   "Blunt Weapon Booster",
   "Polearm Mastery",
   "Spear Mastery",
   "Spear Booster",
   "Polearm Booster",
   "Bow Mastery",
   "Bow Booster",
   "Crossbow Mastery",
   "Crossbow Booster",
   "Claw Mastery",
   "Claw Booster",
   "Dagger Mastery",
   "Dagger Booster"
  ]
 },
 {
  "id": "build-fighter",
  "answers": [
   "Power Strike",
   "Slash Blast",
   "Precise Strikes",
   "Improved HP Recovery",
   "Max HP Increase",
   "Iron Body",
   "Sword Mastery",
   "Rage",
   "Rush",
   "Axe Mastery",
   "Sword Booster",
   "Final Attack: Sword",
   "Axe Booster",
   "Final Attack: Axe"
  ]
 },
 {
  "id": "build-spear",
  "answers": [
   "Power Strike",
   "Slash Blast",
   "Precise Strikes",
   "Improved HP Recovery",
   "Max HP Increase",
   "Iron Body",
   "Polearm Mastery",
   "Final Attack: Polearm",
   "Rush",
   "Iron Will",
   "Spear Mastery",
   "Spear Booster",
   "Polearm Booster",
   "Final Attack: Spear"
  ]
 },
 {
  "id": "build-hunter",
  "answers": [
   "Arrow Blow",
   "Critical Shot",
   "The Eye of Amazon",
   "Power Knockback",
   "Focus",
   "Double Shot",
   "Bow Mastery",
   "Arrow Bomb",
   "Final Attack: Bow",
   "Amazon's Judgement",
   "Bow Booster",
   "Soul Arrow: Bow"
  ]
 },
 {
  "id": "gear-30-hat",
  "answers": [
   "Black Jester",
   "Blue Guise",
   "Blue Hawkeye",
   "Blue Jester",
   "Bronze Pride",
   "Brown Guise",
   "Brown Hawkeye",
   "Brown Jester",
   "Cap of Memories",
   "Dark Guise",
   "Dark Hawkeye",
   "Golden Pride",
   "Green Guise",
   "Green Hawkeye",
   "Green Jester",
   "Jousting Helmet",
   "Pink Jester",
   "Red Guise",
   "Red Hawkeye",
   "Steel Pride"
  ]
 },
 {
  "id": "gear-30-gloves",
  "answers": [
   "Black Lutia",
   "Black Marker",
   "Blue Lutia",
   "Bronze Missel",
   "Brown Marker",
   "Gold Sylvia",
   "Green Marker",
   "Orihalcon Missel",
   "Red Lutia",
   "Silver Sylvia",
   "Steel Missel",
   "Steel Sylvia"
  ]
 },
 {
  "id": "gear-30-shoes",
  "answers": [
   "Black Hunter Boots",
   "Black Magic Shoes",
   "Blood Battle Grieves",
   "Blue Hunter Boots",
   "Blue Magic Shoes",
   "Bronze Chain Boots",
   "Brown Hunter Boots",
   "Emerald Battle Grieves",
   "Gold Chain Boots",
   "Green Hunter Boots",
   "Iron Chain Boots",
   "Mithril Battle Grieves",
   "Red Hunter Boots",
   "Red Magic Shoes",
   "Silver Battle Grieves",
   "Silver Chain Boots",
   "White Magic Shoes"
  ]
 },
 {
  "id": "gear-30-overall",
  "answers": [
   "Black Dragon Robe",
   "Black Wizard Robe",
   "Blue Engrit",
   "Blue Sauna Robe",
   "Blue Wizard Robe",
   "Dark Engrit",
   "Green Wizard Robe",
   "Red Engrit",
   "Red Sauna Robe",
   "White Wizard Robe",
   "Yellow Engrit"
  ]
 },
 {
  "id": "gear-midnight",
  "answers": [
   "Dark Shouldermail Pants",
   "Black Napoleon",
   "Dark Slain",
   "Dark Penance",
   "Dark Willow",
   "Black Maro",
   "Dark Golden Circlet",
   "Black Tube",
   "Dark Calaf",
   "Dark Calas",
   "Dark Shouldermail"
  ]
 },
 {
  "id": "gear-starter-hands",
  "answers": [
   "Juno",
   "Work Gloves",
   "Basic Archer Gloves",
   "Black Duo",
   "Blue Duo",
   "Brown Duo",
   "Lemona",
   "Steel Fingerless Gloves",
   "Black Cat Gloves",
   "Blue Diros",
   "Blue Morrican",
   "Bronze Mischief",
   "Dark Mischief",
   "Green Diros",
   "Green Morrican",
   "Mithril Mischief",
   "Purple Morrican",
   "Red Diros",
   "Blood Mesana",
   "Blue Savata",
   "Bronze Wolfskin",
   "Dark Mesana",
   "Dark Savata",
   "Dark Wolfskin",
   "Mithril Wolfskin",
   "Ocean Mesana",
   "Red Savata",
   "White Fingerless Gloves"
  ]
 },
 {
  "id": "stock-pan",
  "answers": [
   "White Undershirt",
   "Grey T-Shirt",
   "Undershirt",
   "White Tube Top",
   "Yellow T-Shirt",
   "Green T-Shirt",
   "Red Striped Top",
   "Blue Jean Shorts",
   "Brown Cotton Shorts",
   "Red Miniskirt",
   "Indigo Miniskirt",
   "Leather Sandals",
   "Red Rubber Boots"
  ]
 },
 {
  "id": "stock-natasha",
  "answers": [
   "Brown Skullcap",
   "Red Headband",
   "Black Headband",
   "Green Headband",
   "Yellow Headband",
   "Blue Headband",
   "Black Swimming Cap",
   "Blue Swimming Cap",
   "Red Swimming Cap",
   "White Bandana",
   "Metal Gear",
   "Blue One-lined T-Shirt",
   "Orange Sporty T-Shirt",
   "Pink Starry Shirt",
   "Red-Striped T-Shirt",
   "Jean Capris",
   "Grey Thick Sweat Pants",
   "Red Rubber Boots",
   "Yellow Rubber Boots",
   "Blue Rubber Boots",
   "Leather Sandals",
   "Bronze Aroa Boots",
   "Brown Aroa Boots",
   "Green Aroa Boots",
   "Blue Ankle-strap Sandals",
   "Red Ankle-strap Sandals",
   "Brown Ankle-strap Sandals"
  ]
 },
 {
  "id": "stock-silver-wide",
  "answers": [
   "Stolen Fence",
   "Wooden Buckler",
   "Sword",
   "Long Sword",
   "Hand Axe",
   "Double Axe",
   "Wooden Club",
   "Steel Pipe",
   "Fruit Knife",
   "Brown Skullcap",
   "Red Headband",
   "Black Headband",
   "Green Headband",
   "Yellow Headband",
   "Blue Headband",
   "Black Swimming Cap",
   "Blue Swimming Cap",
   "Red Swimming Cap",
   "White Bandana",
   "Metal Gear",
   "Blue One-lined T-Shirt",
   "Orange Sporty T-Shirt",
   "Pink Starry Shirt",
   "Red-Striped T-Shirt",
   "Jean Capris",
   "Grey Thick Sweat Pants",
   "Red Rubber Boots",
   "Yellow Rubber Boots",
   "Blue Rubber Boots",
   "Leather Sandals",
   "Bronze Aroa Boots",
   "Brown Aroa Boots",
   "Green Aroa Boots",
   "Blue Ankle-strap Sandals",
   "Red Ankle-strap Sandals",
   "Brown Ankle-strap Sandals"
  ],
  "legacy": {
   "id": "stock-silver"
  }
 },
 {
  "id": "stock-staples",
  "answers": [
   "Red Potion",
   "Orange Potion",
   "White Potion",
   "Blue Potion",
   "Speed Potion",
   "Apple",
   "Meat",
   "Orange",
   "Lemon",
   "Pet Food",
   "Black Dye",
   "White Dye",
   "Red Dye",
   "Yellow Dye",
   "Blue Dye",
   "Return Scroll - Nearest Town",
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Subi Throwing Stars",
   "Egg"
  ]
 },
 {
  "id": "stock-specialty-wide",
  "answers": [
   "Sniper Potion",
   "Dexterity Potion",
   "Return Scroll to Henesys",
   "Magic Potion",
   "Return Scroll to Ellinia",
   "Warrior Potion",
   "Return Scroll to Perion",
   "Return Scroll to Kerning City",
   "Red Potion",
   "Orange Potion",
   "White Potion",
   "Blue Potion",
   "Speed Potion",
   "Apple",
   "Meat",
   "Orange",
   "Lemon",
   "Pet Food",
   "Black Dye",
   "White Dye",
   "Red Dye",
   "Yellow Dye",
   "Blue Dye",
   "Return Scroll - Nearest Town",
   "Arrows for Bows",
   "Arrows for Crossbows",
   "Subi Throwing Stars",
   "Egg"
  ],
  "legacy": {
   "id": "stock-specialty"
  }
 },
 {
  "id": "stock-beach",
  "answers": [
   "Red Potion",
   "Orange Potion",
   "White Potion",
   "Blue Potion",
   "Apple",
   "Egg",
   "Meat",
   "Ice Cream Pop",
   "Orange",
   "Lemon",
   "Red Bean Sundae",
   "Watermelon",
   "Pet Food"
  ]
 },
 {
  "id": "npc-four",
  "answers": [
   "Rina",
   "Maya",
   "Karl",
   "Luna",
   "Cloy",
   "Luke",
   "Tory",
   "Joel",
   "Ayan",
   "Mike",
   "Alex",
   "Roxy",
   "Jack",
   "Jake",
   "Mina",
   "Olaf",
   "Jane",
   "John",
   "Phil",
   "Paul",
   "Chef",
   "Inky",
   "Luma",
   "Nina",
   "Rain",
   "Sera",
   "Todd",
   "Lucy",
   "Bari",
   "Beth",
   "Rael",
   "Riel",
   "Roel",
   "Myen",
   "Myra"
  ],
  "legacy": {
   "id": "npc-park"
  }
 },
 {
  "id": "npc-sleepywood",
  "answers": [
   "Regular Cab",
   "VIP Cab",
   "Arcane Station",
   "Chrishrama",
   "Sabitrama",
   "Mr. Oh",
   "Eurek the Alchemist",
   "Hotel Receptionist",
   "Mysterious Statue",
   "Mr. Sweatbottom",
   "Mr. Wetbottom"
  ],
  "legacy": {
   "id": "npc-passages"
  }
 },
 {
  "id": "npc-traders",
  "answers": [
   "Mina",
   "Natasha",
   "Silver",
   "Doofus",
   "Flint",
   "Karl",
   "Luna",
   "Oak",
   "Raymond",
   "Sam",
   "El Moth",
   "Flora the Fairy",
   "Len the Fairy",
   "Serabi the Fairy",
   "Arturo",
   "Harry",
   "River",
   "Ben",
   "Cutthroat Manny",
   "Don Hwang",
   "Dr. Faymus",
   "Max",
   "Tulcus",
   "Weston",
   "Mr. Sweatbottom"
  ],
  "legacy": {
   "id": "npc-makeover"
  }
 },
 {
  "id": "npc-counter",
  "answers": [
   "Sophia",
   "Arturo",
   "Chris",
   "Cutthroat Manny",
   "Don Hwang",
   "Flora the Fairy",
   "Harry",
   "Karl",
   "Len the Fairy",
   "Luna",
   "Mina",
   "Natasha",
   "River",
   "Sam",
   "Serabi the Fairy",
   "Silver"
  ]
 },
 {
  "id": "build-path-page",
  "answers": [
   "Power Strike",
   "Slash Blast",
   "Precise Strikes",
   "Improved HP Recovery",
   "Max HP Increase",
   "Iron Body",
   "Blunt Weapon Mastery",
   "Final Attack: Blunt Weapon",
   "Rush",
   "Threaten",
   "Blunt Weapon Booster",
   "Sword Mastery",
   "Final Attack: Sword",
   "Sword Booster"
  ]
 },
 {
  "id": "build-path-crossbowman",
  "answers": [
   "Arrow Blow",
   "Critical Shot",
   "The Eye of Amazon",
   "Power Knockback",
   "Focus",
   "Double Shot",
   "Crossbow Mastery",
   "Iron Arrow",
   "Final Attack: Crossbow",
   "Crossbow Booster",
   "Soul Arrow: Crossbow",
   "Amazon's Judgement"
  ]
 },
 {
  "id": "build-path-cleric",
  "answers": [
   "Magic Claw",
   "Improved MP Recovery",
   "Magic Guard",
   "Magic Armor",
   "Max MP Increase",
   "Energy Bolt",
   "Holy Arrow",
   "Teleport",
   "Heal",
   "Bless",
   "Invincible",
   "MP Eater"
  ]
 },
 {
  "id": "build-path-bandit",
  "answers": [
   "Lucky Seven",
   "Keen Eyes",
   "Nimble Body",
   "Disorder",
   "Dark Sight",
   "Double Stab",
   "Dagger Mastery",
   "Savage Blow",
   "Haste",
   "Steal",
   "Nimble Recovery",
   "Dagger Booster"
  ]
 },
 {
  "id": "build-path-assassin",
  "answers": [
   "Lucky Seven",
   "Keen Eyes",
   "Nimble Body",
   "Disorder",
   "Dark Sight",
   "Double Stab",
   "Claw Mastery",
   "Critical Throw",
   "Haste",
   "Critical Recovery",
   "Claw Booster",
   "Drain"
  ]
 },
 {
  "id": "build-path-wizard",
  "answers": [
   "Magic Claw",
   "Improved MP Recovery",
   "Magic Guard",
   "Magic Armor",
   "Max MP Increase",
   "Energy Bolt",
   "Cold Beam",
   "Meditation",
   "Teleport",
   "Thunder Bolt",
   "MP Eater",
   "Slow",
   "Fire Arrow",
   "Poison Breath"
  ]
 },
 {
  "id": "hunt-mixed",
  "answers": [
   "Fairy",
   "Ligator",
   "Fire Boar",
   "Stumpy",
   "Cold Eye",
   "Raffle",
   "Aqumander",
   "Copper Drake",
   "Rafflesia",
   "Shade",
   "Duskmander",
   "Darkwood",
   "Croco",
   "Myewood",
   "Malady",
   "Rotten Mushroom",
   "Dark Stone Golem",
   "Sporewood",
   "Red Drake",
   "Rotten Mushmom",
   "Tauromacis",
   "Commander Skeleton",
   "Taurospear"
  ]
 },
 {
  "id": "hunt-name-s",
  "answers": [
   "Snail",
   "Shroom",
   "Stump",
   "Slime",
   "Stirge",
   "Stumpy",
   "Skeledog",
   "Shade",
   "Stone Golem",
   "Skeleton Soldier",
   "Sporewood"
  ],
  "legacy": {
   "id": "hunt-ranged"
  }
 }
];
const previousCount=57;
const baselines={"victoria":[1,1,3,2,2,1,1,1,2,3,3,2,3,3,2,5,2,3,3,2,4,3,4,2,2,2,3,4,3,2,3,3,4,3,3,4,4,3,1,5,3,5,5,4,2,5,4,4,5,4,2,4,2,5,4,3,4,4,3,4,2,4,3,5,3,5,4,5,4,5,4,2,1,3,5,3],"starter":[1,1,3,2,2,1,1,1,2,3,3,2,3,3,2,5],"twenties":[2,3,3,2,4,3,4,2,2,2,3,5],"training":[3,2,3,3,4,3,3,4,4,3,1,5,3,5,5,4,2,5,4,4,5,4,2,4],"danger":[2,5,4,3,4,4,3,4,2,4,3,5,3,5,4,5,4,5,4,2,3,5],"boss":[1,2,1,3,3,4,4,5,3,2],"weak-Lightning-wide":[1,3,3,3,4,5,5,4,4,3,2,3,3,5,4,3,3,3,3,1,5,5,3,4,5,5],"weak-Fire":[3,2,3,3,5,4,3,3,3,3,1,5,5,3,4,5,5],"weak-Holy":[2,3,3,4,4,4,2,4,3,4,4,3,5,5,5,5,2],"weak-Ice-wide":[2,2,5,3,4,4,1,3,3,3,4,5,5,4,4],"npc-Henesys":[2,1,2,2,2,2,1,3,3,4,3,3,5,4,4,5,5,2,4,4,3,3,4,4,5,4,4,4,3,2,1,4,3,2,3,4,4,5,4,4],"npc-Ellinia":[3,2,2,3,4,2,2,4,5,4,4,4,4,3,1,3,2,3,4,4,4],"npc-Perion":[2,1,3,5,4,2,3,3,4,3,4,1,2,3,4],"npc-Kerning":[2,2,1,4,4,2,1,4,3,4,5,3,4,3,3,2,4,4,4,4,4,3,4,5,1,4,4,3,1,2,3,4,4,5,4,4],"merchant":[4,3,4,5,5,4,3,3,3,3,4,4,3,4,4,3,3,4,4,5,4,3,3,3,4,3,4,4,3,4,4],"npc-lith":[3,3,3,3,3,1,2,2,2,2,4,4,3,4,4,3,4,5],"town":[1,1,1,1,2,2,3,2,2,3,5],"route-wide":[1,2,3,3,4,5,4,4,3,2],"job":[2,5,2,2,4,1,2,1,1,3],"skills-Warrior":[4,3,5,2,1,1,2,3,4,4,2,3,1,2,4,5,4,3,2,3,4,4,3,3,3],"skills-Magician":[4,3,1,5,2,1,3,2,1,4,2,4,2,1,1,4,2,3],"skills-Bowman":[2,4,2,4,2,1,2,5,3,2,2,1,3,4,3,4,3],"skills-Thief":[3,3,4,1,2,1,2,2,5,2,1,3,3,5,3,3,2],"first-skill":[4,3,5,2,1,1,4,3,1,3,2,1,2,4,2,4,2,1,3,3,4,1,2,1],"second-skill":[2,3,4,4,2,3,1,2,4,5,4,3,2,3,4,4,3,3,3,3,2,1,4,2,4,2,1,1,4,2,3,2,5,3,2,2,1,3,4,3,4,3,2,2,5,2,1,3,3,5,3,3,2],"quest":[3,4,3,2,4,4,2,3,3,4,2,2,1,3,2,4,3,2,4,4,5,4,4,5,4,3,2,3,1,3,2,3,2,2,4,3,1,2,4,4,4,4,5,3,4,2,3,4,3,5],"magic-weapon":[3,1,3,3,2,1,3,3,4,2,2,2,2,1,4,4,3,5,3],"weapon":[2,2,2,1,4,4,3,4,3,2,4,3,2,5,3,3,5,4,3,3,3,3,3,4,4,3,4,4,3,4,4,4,5,4,5,3,4,4,4,4,3,5,4,5,4,3],"weapon30":[3,4,4,4,5,2,3,3,3,4,3,3,4,4,2,2,4,3,3],"mina":[1,2,3,2,1,2,2,1,1,1,2,3,3,3,2,5,3,4],"drops-pig":[3,4,5,2,3,2,1,4,3,4,4,2,2,4],"drops-early":[3,4,4,1,2,1,4,4,5,5,4,3,1,3,4,5,1,5,2,4,1,2,1,4,3,5,4,1,3,4,4,5],"etc":[1,3,4,5,5,2,4,4,2,1,2,4,4,5,2,3,2,4,3,4,4,2,4],"materials-ore-wide":[3,4,4,4,3,4,4,2,4,3,5,4],"kpq-wide":[1,2,2,3,3,3,1,1,3,2,4,2,4,3,4,3,4,3,4,4,4,4,4,3,4,4,2,1,2,3,1,2,1,1,3,4,4,5,3,3,3,4,4,4,4,3,2,5,2,4,4,4,4,4,4,4,4,4,4,4,4,4],"field-undead":[2,3,3,4,4,2,4,3,4,4,5,5,5,5],"field-ice":[3,1,3,5,5,5,2,3,4,5],"field-fire-wide":[2,1,2,2,4,3,3,3,3,5,5,5,3,5],"field-lightning-wide":[4,1,3,3,4,4,4,3,3,5,5,5,2,3,4,5],"field-poison":[3,4,5,4,5,2,4,3,5,5,2,5,2],"field-projectile-wide":[3,3,3,4,4,5,3,2,5,4,4],"field-elemental":[1,3,3,3,4,5,5,4,4,3,2,3,3,5,4,3,3,3,3,1,5,5,3,4,5,5,2,3,4,4,4,2,4,3,4,4,3,5,5,2,2,2,5,3,4,4],"hunt-resistant":[3,1,3,5,5,5,2,3,4,5,2,2,3,3,4,3,3,4,4,4,3,4,4,5,2,4,5,5,2,2],"field-before-30":[1,1,3,2,2,1,1,1,2,3,3,2,3,3,2,5,2,3,3,2,4,3,4,2,2,2,3,4],"field-30-up":[3,2,3,3,4,3,3,4,4,3,1,5,3,5,5,4,2,5,4,4,5,4,2,4,2,5,4,3,4,4,3,4,2,4,3,5,3,5,4,5,4,5,4,2,3,5],"hunt-one-word":[1,3,2,1,1,3,3,2,3,4,3,3,3,4,4,1,5,5,4,5,4,4,5,4,2,4,2,5,3,4,4,5,4,4,3],"route-tunnels":[1,2,3,3,4,4,3,2,3,4,3,5,5,5],"route-passage-wide":[3,2,2,3,4,4,5,2,3,4,5,3,4,3,3,4,3,2,3,4,4,2,3,4,5,5,4],"skills-job-Ice-Lightning-wide":[1,3,5,2,2,1,4,3,1,3,2,1],"skills-job-Fire-Poison-wide":[1,3,4,2,2,4,4,5,1,3,2,1],"skills-job-Cleric-wide":[1,3,1,5,2,3,2,4,2,4,2,1],"skills-job-Assassin-wide":[2,2,2,5,3,1,3,3,5,3,2],"skills-bowman-second":[2,5,3,2,2,1,3,4,3,4,3],"stock-sauna":[3,4,3,2,3,2,1,1,1,1,1,2,2,2,2,5],"stock-shared-wide":[3,2,3,4,3,2,1,2,1,2,4,5,4],"materials-wand":[1,2,2,3,2,3,4,4,2,3,3,5],"drops-scroll-wide":[5,3,4,5,2,4,5,1,2,3,3,3,5,4,2,4,5,4,1,3,5,2,1,1,3,4,5,3,2,3,3,1,2,4,4,4,4,4,4,4,4,4,4,4,4,4],"gear-bow":[3,1,2,2,3,3,4,3,5,1,3,4,4,4],"gear-crossbow":[1,2,3,3,4,4,5,3,5,4],"gear-stars":[3,2,1,3,3,2,1,3,2,4,5],"gear-dagger":[5,2,5,2,3,4,4,4,3,3,4,2,4,3,2,5,3,3,3,5,5,4,5,4,3],"gear-claw":[3,1,2,3,5,4,4,3,2,4,3,3,3,3,3,4,4,3,4,4,3,4,4,4,5,4,5,3,4,4,4],"gear-spear":[1,4,2,3,3,3,3,5,4,2,4],"gear-polearm":[1,2,4,3,2,4,4,3,3,4,5,3,4,2,5,4],"gear-axe":[2,2,3,3,3,5,4,4,4,3,5,4,5,2,2,3,2,3,4,4,3,5,4,3],"gear-blunt":[3,5,1,3,2,4,4,3,5,4,2,2,4,3,4,3,5,5,4,5,4,3,2,3,4,5,4,3,3,4,4,4,4,5,3,4,5,5],"gear-one-sword":[3,1,5,2,3,2,3,4,2,2,4,4,1,3,3,2,4,2,5,4,3,5,2],"gear-two-sword":[1,3,2,2,5,3,3,4,3,5,4,2],"gear-shield":[1,1,2,2,3,5,2,4,4,3,2,4,3,1,4,4,3,2,5,4,5,4,4,4],"gear-cape":[1,2,3,2,3,2,3,3,4,3,4,3,4,3,3,4,4,4,5,5,5],"gear-earring":[2,1,3,4,4,2,4,5,3,2,2,4,3,1,4,5,3,4,4,5,4,3,4,5,5],"gear-lv10":[3,1,1,3,1,5,2,1,1,1,3,1,2,3,3,1,5,2,3,1],"gear-lv50":[1,3,4,3,4,4,3,3,3,4,2,1,3,4,3,5,5,4,5],"gear-lv70":[4,4,4,4,3,4,4,4,4,3,4,4,4,5,5,4,2,3,5,2],"stock-karl":[1,2,2,3,1,2,3,3,3,5,3,4,2],"stock-flora":[1,3,3,2,3,1,3,4,2,1,3,5,2],"stock-river":[1,2,3,2,4,3,4,3,2,3,1,3,4,1,2,2,2,2,2,3,3,5,1,4,1,4,3,2,3,2,3],"stock-manny":[1,4,2,3,4,5,4,4,3,3,1,2,3,1,4,1,1,5,3,2],"stock-valen":[1,1,1,1,1,2,1,2,2,1,2,4,3,2,2,2,3,2,2,4,5,3,3,4,3],"stock-luma":[1,1,1,1,2,3,3,4,2,5,3,4,3],"stock-tulcus":[1,2,3,3,3,5,4,2,4,5,4],"stock-moth":[1,3,5,2,1,1,3,4,5,3,2,3,3,1],"route-island":[3,4,3,4,4,2,2,2,2,5,2,4,4,4,4,5,5,4,2,4,4,3,3,5],"route-warning":[3,4,2,3,4,2,2,2,3,3,3,4,5,3,4,5],"route-shallow":[3,3,4,3,2,3,4,4,2,3,4,5,5,4],"route-dungeon":[3,4,1,2,3,3,3,2,4,5,4,4,4,3,1,2,5,4,3,2,3,3,4,2,3,3,3,3,2,2,4,2,3,3,2,1,4,5,5,4,3],"route-hene":[4,4,1,3,3,1,2,3,2,1,4,5,4,5,3,4,3,5,2],"route-forest":[3,3,3,3,4,5,5,5,4,4,4,3,4,2,1,2,5,3,4,4,5,3,3,3,3,4,3,3,3,4,5],"route-indoors":[3,2,3,3,3,4,5,3,4,5,3,2],"route-rock":[2,2,2,2,2,2,2,5,3,3,3,5,4,4,4,4,3,3,3,2,2,2,2],"npc-island":[2,3,2,3,4,2,3,1,3,2,2,3,4,4,4,1,5,3,5],"npc-mister":[4,4,3,4,4,5,4,4,3,4,3],"route-second":[2,4,3,3,4,2,5,4,3,3,4,3,3,4,3,3,3,5,2,3,5,4,3,4,3,2,3,4,3,2],"npc-beach":[2,4,4,3,4,5,4,3,3,3,3,3,1,2,2,2,2,4,4,3,4,4,3,4,5],"hunt-one-hit":[1,1,5,2,2,1,1,1,2,3,3,2],"hunt-tank":[2,1,3,1,4,4,3,3,2,3,3,5,4,5,4,5,4,2],"hunt-xp":[4,4,2,4,4,3,5,3,4,5,4,5,4],"hunt-range":[1,1,3,2,2,1,1,1,2,3,2,3,2,3,2,5,2,3,3],"hunt-dodge":[4,4,3,3,5,4,5,4,5,4,2],"hunt-def":[2,1,3,3,3,3,2,4,4,2,3,3,2,3,3,4,5,5,4,5,2,3,4,2,4,5,4,4],"hunt-magic":[2,3,2,3,3,2,2,4,3,3,3,5,5,4,3,4],"build-small":[5,4,3,4,1,3,2,4,4,3,3],"build-big":[1,4,4,5,3,4,3,4,1,3,3,4,2,1,2,4,3,1,2,3,2,3],"build-shared":[2,2,2,4,5,2,1,3,4,1],"build-weapons":[2,3,2,3,4,5,3,2,3,3,2,2,3,3,2,2,3,3],"build-fighter":[1,1,5,4,3,2,2,1,2,3,2,4,3,4],"build-spear":[1,1,5,4,3,2,3,4,2,3,2,3,3,4],"build-hunter":[2,2,4,4,2,1,2,1,3,5,2,2],"gear-30-hat":[2,3,3,2,4,4,3,4,2,4,3,5,4,4,4,5,3,3,3,4],"gear-30-gloves":[2,2,3,3,4,3,4,5,3,3,4,4],"gear-30-shoes":[2,2,4,2,2,3,4,5,3,3,4,3,3,2,4,4,2],"gear-30-overall":[2,2,4,1,2,4,3,4,3,2,5],"gear-midnight":[5,4,3,4,4,2,5,4,3,3,4],"gear-starter-hands":[2,1,3,3,2,3,5,4,2,3,3,4,5,3,3,4,4,3,4,3,4,4,4,3,4,5,4,2],"stock-pan":[4,3,2,4,3,3,3,4,5,3,4,2,1],"stock-natasha":[3,2,2,3,2,2,3,3,3,2,3,4,4,3,5,3,4,1,4,3,2,4,4,4,5,5,4],"stock-silver-wide":[1,2,3,1,2,2,5,3,2,3,2,2,3,2,2,3,3,3,2,3,4,4,3,5,3,4,1,4,3,2,4,4,4,5,5,4],"stock-staples":[1,1,1,1,3,1,2,2,2,3,4,3,3,5,4,2,3,4,3,2],"stock-specialty-wide":[3,2,4,2,5,2,4,4,1,1,1,1,3,1,2,2,2,3,4,3,3,5,4,2,3,4,3,2],"stock-beach":[1,1,1,1,1,2,2,2,2,2,2,5,3],"npc-four":[2,1,4,3,4,3,2,4,2,4,2,3,3,2,3,1,2,2,2,4,3,5,4,3,3,2,3,4,5,2,4,3,4,3,4],"npc-sleepywood":[2,3,4,3,3,4,4,4,5,4,3],"npc-traders":[3,3,3,3,4,4,3,4,4,3,3,4,4,5,4,3,3,3,4,3,4,4,3,4,4],"npc-counter":[3,4,4,4,3,4,3,4,4,3,3,3,3,3,5,3],"build-path-page":[1,1,5,4,3,2,4,5,2,3,4,2,4,2],"build-path-crossbowman":[2,2,4,4,2,1,3,3,4,3,4,5],"build-path-cleric":[1,4,1,3,3,2,3,1,1,2,5,3],"build-path-bandit":[1,3,3,4,1,2,3,2,1,3,5,3],"build-path-assassin":[1,3,3,4,1,2,2,2,1,5,2,3],"build-path-wizard":[1,4,1,3,3,2,2,2,1,1,3,5,2,4],"hunt-mixed":[4,3,2,3,3,5,5,2,5,4,5,3,3,4,4,4,3,5,3,5,4,5,4],"hunt-name-s":[1,3,2,1,3,3,4,4,2,4,5]};
function deck(seed,previous=[],refill=(_list)=>{}){
  let h=1779033703
  for(const c of seed) h=Math.imul(h^c.charCodeAt(0),3432918353)
  const dated=/^\d{4}-\d{2}-\d{2}$/.test(seed)
  if(!dated||seed>'2026-12-30'){
    // The Worker bundles this function verbatim. Keep its helpers local.
    const families=[
      /^(victoria|starter|twenties|training|danger|boss|field-|hunt-|weak-|route-subway)/,
      /^(npc-|merchant|town|route)/,
      /^(job|skills-|first-skill|second-skill|build-)/,
      /^(magic-weapon|weapon|gear-)/
    ]
    const buckets=Array.from({length:5},()=>[])
    for(const q of questions){
      const i=families.findIndex(rx=>rx.test(q.id))
      buckets[i<0?4:i].push(q)
    }
    function shuffle(list,state){
      for(let i=list.length-1;i>0;i--){
        state=(Math.imul(state,1664525)+1013904223)>>>0
        const j=Math.floor(state/4294967296*(i+1))
        const temp=list[i]
        list[i]=list[j]
        list[j]=temp
      }
      return list
    }
    // Walk each fixed shuffled list once before repeating any of its prompts.
    const dayIndex=dated?(Date.parse(seed)-Date.UTC(2026,11,31))/86400000:0
    const seen=new Set(previous.map(q=>q.id))
    const picks=buckets.map((list,i)=>{
      if(dated)return shuffle(list,71983+i*177)[dayIndex%list.length]
      h=(Math.imul(h,1664525)+1013904223)>>>0
      const fresh=list.filter(q=>!seen.has(q.id))
      // A topic refills only after every prompt in it has appeared.
      if(!fresh.length)refill(list)
      const choices=fresh.length?fresh:list.filter(q=>!previous.slice(-5).some(old=>old.id===q.id))
      return choices[Math.floor(h/4294967296*choices.length)]
    })
    // A monster opens the dive. Mix up the other four topics each time.
    return [picks[0],...shuffle(picks.slice(1),h)]
  }
  const pool=questions.slice(0,seed<='2026-12-29'?originalCount:previousCount)
  const groups=[/^(victoria|starter|twenties|training|danger|boss|field-|weak-)/,/^(npc-|merchant|town|route)/,/^(job|skills-|first-skill|second-skill)/,/^(magic-weapon|weapon|mina|drops-|etc|materials|stock-|kpq)/,/./]
  return groups.map(group=>{
    h=(Math.imul(h,1664525)+1013904223)>>>0
    const options=pool.filter(q=>group.test(q.legacy?.id||q.id))
    return pool.splice(pool.indexOf(options[h%options.length]),1)[0]
  })
}
function blendTiers(base,counts){
  const n=counts.reduce((sum,value)=>sum+value,0)
  if(n<10)return null
  const weight=Math.min(2/3,n/(n+30))
  const sparse=n<Math.max(30,2*counts.length)
  return counts.map((count,i)=>{
    const initial=base[i]
    if(sparse){
      if(count<3||count*counts.length<2*n)return initial
      return Math.max(initial-1,Math.round(initial+weight*(1-initial)))
    }
    const ratio=(count+1)*counts.length/(n+counts.length)
    const observed=ratio>=2?1:ratio>=1?2:ratio>=.5?3:ratio>=.25?4:5
    const blended=Math.round(initial+weight*(observed-initial))
    return count<3?Math.max(initial,blended):blended
  })
}




const origin='https://mmscrub.github.io'
const bank=new Map(questions.map(q=>[q.id,q]))
const cors={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400','Vary':'Origin'}
const reply=status=>new Response(null,{status,headers:cors})
const utc=()=>new Date().toISOString().slice(0,10)

// Only totals reachable in exactly five rounds (including skips) are accepted.
let scores=new Set([0])
for(let i=0;i<5;i++)scores=new Set([...scores].flatMap(n=>[0,350,595,840,1120,1400].map(g=>n+g)))
async function finishes(db,day){
  const {results}=await db.prepare('SELECT score,COUNT(*) AS n FROM finishes WHERE day=? GROUP BY score').bind(day).all()
  const depths=results.reduce((sum,r)=>sum+r.n,0)>=20?results:[]
  return Response.json({day,depths},{headers:{...cors,'Cache-Control':'no-store'}})
}
async function snapshot(db,today,comparison){
  // Only completed UTC days enter scoring. Never publish individual submissions.
  // The results comparison includes today, without changing the scoring window.
  const window=comparison?"day>=date(?,'-89 days') AND day<=?":"day>=date(?,'-90 days') AND day<?"
  const {results}=await db.prepare(`SELECT question,answer,SUM(n) AS n FROM counts
    WHERE ${window} AND mode='daily'
    GROUP BY question,answer`).bind(today,today).all()
  const totals=new Map()
  for(const {question,answer,n} of results){
    const q=bank.get(question)
    if(!q?.answers.includes(answer))continue
    if(!totals.has(question))totals.set(question,Array(q.answers.length).fill(0))
    totals.get(question)[q.answers.indexOf(answer)]=n
  }
  if(comparison){
    const shares={}
    for(const [id,counts] of totals){
      if(counts.reduce((sum,n)=>sum+n,0)>=20)shares[id]=counts
    }
    return Response.json({day:today,shares},{headers:{...cors,'Cache-Control':'public, max-age=60'}})
  }
  const tiers={}
  for(const [id,counts] of totals){
    const blended=blendTiers(baselines[id],counts)
    if(blended)tiers[id]=blended
  }
  return Response.json({day:today,model:'blended-v1',tiers},{headers:{...cors,'Cache-Control':'public, max-age=300'}})
}
export default {
  async fetch(request,env,ctx){
    const source=request.headers.get('Origin')
    if(source!==origin&&!(request.method==='GET'&&source===null))return reply(403)
    const url=new URL(request.url),today=utc()
    if(request.method==='OPTIONS')return reply(204)
    const finish=url.pathname==='/v1/finishes'
    if(finish&&request.method==='GET')return finishes(env.DB,today)
    const comparison=url.pathname==='/v1/shares'
    if(request.method==='GET'&&(comparison||url.pathname==='/v1/tiers')){
      const key=new Request(url.origin+url.pathname+'/blend1/'+today)
      const cache=Reflect.get(globalThis,'caches')?.default
      const hit=await cache?.match(key)
      if(hit)return hit
      const result=await snapshot(env.DB,today,comparison)
      if(cache)ctx.waitUntil(cache.put(key,result.clone()))
      return result
    }
    if(request.method!=='POST'||(!finish&&url.pathname!=='/v1/vote'))return reply(404)
    if(request.headers.get('Content-Type')!=='application/json'||Number(request.headers.get('Content-Length'))>512)return reply(400)
    const raw=await request.text()
    if(raw.length>512)return reply(413)
    let body
    try{body=JSON.parse(raw)}catch{return reply(400)}
    const {day,mode,question,answer,ticket}=body||{}
    const q=bank.get(question)
    if(typeof ticket!=='string'||!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ticket))return reply(400)
    if(finish){
      if(day!==today||!scores.has(body.score))return reply(400)
      await env.DB.prepare('INSERT INTO finishes(day,ticket,score) VALUES(?,?,?) ON CONFLICT DO NOTHING')
        .bind(day,ticket,body.score).run()
      return finishes(env.DB,today)
    }
    if(day!==today||!['daily','practice'].includes(mode)||!q||
      !Number.isInteger(answer)||answer<0||answer>=q.answers.length)return reply(400)
    if(mode==='daily'&&!deck(today).some(item=>item.id===question))return reply(400)
    await env.DB.prepare('INSERT INTO votes(day,mode,question,ticket,answer) VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING')
      .bind(day,mode,question,ticket,q.answers[answer]).run()
    return reply(204)
  },
  async scheduled(event,env){
    await env.DB.batch([
      env.DB.prepare("DELETE FROM finishes WHERE day<date('now')"),
      env.DB.prepare("DELETE FROM votes WHERE day<date('now')"),
      env.DB.prepare("DELETE FROM counts WHERE day<date('now','-90 days')")
    ])
  }
}

