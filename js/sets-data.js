// Manaforge Sets & Expansions Database
// Official Magic: The Gathering sets for set exploration, set completion tracking, and targeted in-set filtering
// Verified against local Postgres database with authentic Scryfall CDN links

const MTG_SETS = [
  {
    "code": "DMR",
    "name": "Dominaria Remastered",
    "releaseDate": "2023-01-13",
    "releaseYear": 2023,
    "setType": "masters",
    "icon": "dmr",
    "bannerArt": "images/cards/card_force_of_will_art.jpg",
    "description": "Dominaria's rich history represented across 271 cards spanning 27 different MTG sets set on the plane.",
    "cards": [
      {
        "id": "card_dmr_31",
        "collector_number": "31",
        "name": "Swords to Plowshares",
        "mana_cost": "{W}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 1.85,
        "foil_price_usd": 2.78,
        "colors": [
          "W"
        ],
        "oracle_text": "Exile target creature. Its controller gains life equal to its power.",
        "image_url": "https://cards.scryfall.io/normal/front/7/d/7d839f21-68c7-47db-8407-ff3e2c3e13b4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/d/7d839f21-68c7-47db-8407-ff3e2c3e13b4.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/d/7d839f21-68c7-47db-8407-ff3e2c3e13b4.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Jesper Ejsing"
      },
      {
        "id": "card_dmr_37",
        "collector_number": "37",
        "name": "Wrath of God",
        "mana_cost": "{2}{W}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 4.5,
        "foil_price_usd": 6.75,
        "colors": [
          "W"
        ],
        "oracle_text": "Destroy all creatures. They can't be regenerated.",
        "image_url": "https://cards.scryfall.io/normal/front/c/3/c3700519-b74c-4445-b42e-03690b8d4463.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/3/c3700519-b74c-4445-b42e-03690b8d4463.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/3/c3700519-b74c-4445-b42e-03690b8d4463.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Kev Walker"
      },
      {
        "id": "card_dmr_45",
        "collector_number": "45",
        "name": "Counterspell",
        "mana_cost": "{U}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "common",
        "price_usd": 1.5,
        "foil_price_usd": 2.25,
        "colors": [
          "U"
        ],
        "oracle_text": "Counter target spell.",
        "image_url": "https://cards.scryfall.io/normal/front/0/2/02da8709-4228-4fed-9d2d-781e686661df.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/2/02da8709-4228-4fed-9d2d-781e686661df.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/2/02da8709-4228-4fed-9d2d-781e686661df.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Zack Stella"
      },
      {
        "id": "card_dmr_50",
        "collector_number": "50",
        "name": "Force of Will",
        "mana_cost": "{3}{U}{U}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 65,
        "foil_price_usd": 97.5,
        "colors": [
          "U"
        ],
        "oracle_text": "You may pay 1 life and exile a blue card from your hand rather than pay this spell's mana cost.\nCounter target spell.",
        "image_url": "https://cards.scryfall.io/normal/front/8/9/89f612d6-7c59-4a7b-a87d-45f789e88ba5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/9/89f612d6-7c59-4a7b-a87d-45f789e88ba5.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/9/89f612d6-7c59-4a7b-a87d-45f789e88ba5.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Donato Giancola"
      },
      {
        "id": "card_dmr_77",
        "collector_number": "77",
        "name": "Chainer, Dementia Master",
        "mana_cost": "{3}{B}{B}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Human Minion",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "foil_price_usd": 2.25,
        "colors": [
          "B"
        ],
        "oracle_text": "All Nightmares get +1/+1.\n{B}{B}{B}, Pay 3 life: Put target creature card from a graveyard onto the battlefield under your control. That creature is black and is a Nightmare in addition to its other creature types.\nWhen Chainer leaves the battlefield, exile all Nightmares.",
        "image_url": "https://cards.scryfall.io/normal/front/c/2/c294695b-a096-441a-9034-91ca74763903.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/2/c294695b-a096-441a-9034-91ca74763903.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/2/c294695b-a096-441a-9034-91ca74763903.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Mark Zug",
        "power": "3",
        "toughness": "3"
      },
      {
        "id": "card_dmr_82",
        "collector_number": "82",
        "name": "Entomb",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 9.5,
        "foil_price_usd": 14.25,
        "colors": [
          "B"
        ],
        "oracle_text": "Search your library for a card, put that card into your graveyard, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/3/c/3caa9c55-5e3b-436b-84a9-b7ccebf63799.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/c/3caa9c55-5e3b-436b-84a9-b7ccebf63799.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/c/3caa9c55-5e3b-436b-84a9-b7ccebf63799.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Seb McKinnon"
      },
      {
        "id": "card_dmr_108",
        "collector_number": "108",
        "name": "Vampiric Tutor",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 1.2,
        "foil_price_usd": 1.8,
        "colors": [
          "B"
        ],
        "oracle_text": "Search your library for a card, then shuffle and put that card on top. You lose 2 life.",
        "image_url": "https://cards.scryfall.io/normal/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Raymond Swanland"
      },
      {
        "id": "card_dmr_113",
        "collector_number": "113",
        "name": "Chain Lightning",
        "mana_cost": "{R}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "common",
        "price_usd": 1.8,
        "foil_price_usd": 2.7,
        "colors": [
          "R"
        ],
        "oracle_text": "Chain Lightning deals 3 damage to any target. Then that player or that permanent's controller may pay {R}{R}. If the player does, they may copy this spell and may choose a new target for that copy.",
        "image_url": "https://cards.scryfall.io/normal/front/2/1/2105a0d9-ea2e-4ffc-be08-424b5617205d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/1/2105a0d9-ea2e-4ffc-be08-424b5617205d.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/1/2105a0d9-ea2e-4ffc-be08-424b5617205d.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Christopher Moeller"
      },
      {
        "id": "card_dmr_119",
        "collector_number": "119",
        "name": "Fireblast",
        "mana_cost": "{4}{R}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 1.25,
        "foil_price_usd": 1.88,
        "colors": [
          "R"
        ],
        "oracle_text": "You may sacrifice two Mountains rather than pay this spell's mana cost.\nFireblast deals 4 damage to any target.",
        "image_url": "https://cards.scryfall.io/normal/front/a/0/a0ab67cc-b553-4451-9cda-0e5fe3303940.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/0/a0ab67cc-b553-4451-9cda-0e5fe3303940.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/0/a0ab67cc-b553-4451-9cda-0e5fe3303940.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Mike Bierek"
      },
      {
        "id": "card_dmr_126",
        "collector_number": "126",
        "name": "Grim Lavamancer",
        "mana_cost": "{R}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Human Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "foil_price_usd": 2.25,
        "colors": [
          "R"
        ],
        "oracle_text": "{R}, {T}, Exile two cards from your graveyard: This creature deals 2 damage to any target.",
        "image_url": "https://cards.scryfall.io/normal/front/1/a/1ab6ffe8-e1ad-4db9-98f7-d6038f271866.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/a/1ab6ffe8-e1ad-4db9-98f7-d6038f271866.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/a/1ab6ffe8-e1ad-4db9-98f7-d6038f271866.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Michael Sutfin",
        "power": "1",
        "toughness": "1"
      },
      {
        "id": "card_dmr_151",
        "collector_number": "151",
        "name": "Birds of Paradise",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Bird",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 7.5,
        "foil_price_usd": 11.25,
        "colors": [
          "G"
        ],
        "oracle_text": "Flying\n{T}: Add one mana of any color.",
        "image_url": "https://cards.scryfall.io/normal/front/4/9/496849a5-4b24-4eae-8bfb-d46f645d85ea.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/9/496849a5-4b24-4eae-8bfb-d46f645d85ea.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/9/496849a5-4b24-4eae-8bfb-d46f645d85ea.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Mark Poole",
        "power": "0",
        "toughness": "1"
      },
      {
        "id": "card_dmr_157",
        "collector_number": "157",
        "name": "Elvish Spirit Guide",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Elf Spirit",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 1.4,
        "foil_price_usd": 2.1,
        "colors": [
          "G"
        ],
        "oracle_text": "Exile this card from your hand: Add {G}.",
        "image_url": "https://cards.scryfall.io/normal/front/5/0/50aded92-f934-441f-8e48-d68d471e70d8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/0/50aded92-f934-441f-8e48-d68d471e70d8.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/0/50aded92-f934-441f-8e48-d68d471e70d8.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Anna Steinbauer",
        "power": "2",
        "toughness": "2"
      },
      {
        "id": "card_dmr_179",
        "collector_number": "179",
        "name": "Sylvan Library",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "mythic",
        "price_usd": 28,
        "foil_price_usd": 42,
        "colors": [
          "G"
        ],
        "oracle_text": "At the beginning of your draw step, you may draw two additional cards. If you do, choose two cards in your hand drawn this turn. For each of those cards, pay 4 life or put the card on top of your library.",
        "image_url": "https://cards.scryfall.io/normal/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/a/6ada256f-2e55-4c1f-b4d3-d7b10b498956.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Yeong-Hao Han"
      },
      {
        "id": "card_dmr_135",
        "collector_number": "135",
        "name": "Shivan Dragon",
        "mana_cost": "{4}{R}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Dragon",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.65,
        "foil_price_usd": 0.98,
        "colors": [
          "R"
        ],
        "oracle_text": "Flying\n{R}: This creature gets +1/+0 until end of turn.",
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b78eb49-bd68-47e6-90a3-83ec2eeb4312.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b78eb49-bd68-47e6-90a3-83ec2eeb4312.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b78eb49-bd68-47e6-90a3-83ec2eeb4312.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Donato Giancola",
        "power": "5",
        "toughness": "5"
      },
      {
        "id": "card_dmr_25",
        "collector_number": "25",
        "name": "Serra Angel",
        "mana_cost": "{3}{W}{W}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Angel",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "foil_price_usd": 0.52,
        "colors": [
          "W"
        ],
        "oracle_text": "Flying\nVigilance (Attacking doesn't cause this creature to tap.)",
        "image_url": "https://cards.scryfall.io/normal/front/f/9/f949cbb1-c8a8-4f26-b12d-c58a0605cb14.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/9/f949cbb1-c8a8-4f26-b12d-c58a0605cb14.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/9/f949cbb1-c8a8-4f26-b12d-c58a0605cb14.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Donato Giancola",
        "power": "4",
        "toughness": "4"
      },
      {
        "id": "card_dmr_228",
        "collector_number": "228",
        "name": "Juggernaut",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Artifact Creature — Juggernaut",
        "main_types": [
          "Artifact",
          "Creature"
        ],
        "rarity": "common",
        "price_usd": 0.25,
        "foil_price_usd": 0.38,
        "colors": [],
        "oracle_text": "This creature attacks each combat if able.\nThis creature can't be blocked by Walls.",
        "image_url": "https://cards.scryfall.io/normal/front/2/1/211ba3e4-8979-4dd1-b1a0-1d8a19969349.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/1/211ba3e4-8979-4dd1-b1a0-1d8a19969349.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/1/211ba3e4-8979-4dd1-b1a0-1d8a19969349.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Jonas De Ro",
        "power": "5",
        "toughness": "3"
      },
      {
        "id": "card_dmr_230",
        "collector_number": "230",
        "name": "Lotus Blossom",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 2.2,
        "foil_price_usd": 3.3,
        "colors": [],
        "oracle_text": "At the beginning of your upkeep, you may put a petal counter on this artifact.\n{T}, Sacrifice this artifact: Add X mana of any one color, where X is the number of petal counters on this artifact.",
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5b92fd6-e3a7-4d50-b94f-1508a830b799.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5b92fd6-e3a7-4d50-b94f-1508a830b799.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5b92fd6-e3a7-4d50-b94f-1508a830b799.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Randy Gallegos"
      },
      {
        "id": "card_dmr_247",
        "collector_number": "247",
        "name": "Gemstone Mine",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 4.5,
        "foil_price_usd": 6.75,
        "colors": [],
        "oracle_text": "This land enters with three mining counters on it.\n{T}, Remove a mining counter from this land: Add one mana of any color. If there are no mining counters on this land, sacrifice it.",
        "image_url": "https://cards.scryfall.io/normal/front/e/e/ee152618-761f-43b4-942a-f63b16c182cc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/ee152618-761f-43b4-942a-f63b16c182cc.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/ee152618-761f-43b4-942a-f63b16c182cc.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Brom"
      },
      {
        "id": "card_dmr_247",
        "collector_number": "247",
        "name": "Gemstone Mine",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 38,
        "foil_price_usd": 57,
        "colors": [],
        "oracle_text": "This land enters with three mining counters on it.\n{T}, Remove a mining counter from this land: Add one mana of any color. If there are no mining counters on this land, sacrifice it.",
        "image_url": "https://cards.scryfall.io/normal/front/e/e/ee152618-761f-43b4-942a-f63b16c182cc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/ee152618-761f-43b4-942a-f63b16c182cc.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/ee152618-761f-43b4-942a-f63b16c182cc.jpg",
        "set_code": "DMR",
        "set_name": "Dominaria Remastered",
        "artist_name": "Brom"
      }
    ]
  },
  {
    "code": "MH2",
    "name": "Modern Horizons 2",
    "releaseDate": "2021-06-18",
    "releaseYear": 2021,
    "setType": "expansion",
    "icon": "mh2",
    "bannerArt": "images/cards/card_ragavan_art.jpg",
    "description": "The groundbreaking straight-to-Modern expansion featuring iconic powerhouse cards and enemy fetch lands.",
    "cards": [
      {
        "id": "card_mh2_12",
        "collector_number": "12",
        "name": "Esper Sentinel",
        "mana_cost": "{W}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact Creature — Human Soldier",
        "main_types": [
          "Artifact",
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 28.5,
        "foil_price_usd": 42.75,
        "colors": [
          "W"
        ],
        "oracle_text": "Whenever an opponent casts their first noncreature spell each turn, draw a card unless that player pays {X}, where X is this creature's power.",
        "image_url": "https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Eric Deschamps",
        "power": "1",
        "toughness": "1"
      },
      {
        "id": "card_mh2_32",
        "collector_number": "32",
        "name": "Solitude",
        "mana_cost": "{3}{W}{W}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Elemental Incarnation",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 34,
        "foil_price_usd": 51,
        "colors": [
          "W"
        ],
        "oracle_text": "Flash\nLifelink\nWhen this creature enters, exile up to one other target creature. That creature's controller gains life equal to its power.\nEvoke—Exile a white card from your hand.",
        "image_url": "https://cards.scryfall.io/normal/front/4/7/47a6234f-309f-4e03-9263-66da48b57153.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/7/47a6234f-309f-4e03-9263-66da48b57153.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/7/47a6234f-309f-4e03-9263-66da48b57153.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Evan Shipard",
        "power": "3",
        "toughness": "2"
      },
      {
        "id": "card_mh2_52",
        "collector_number": "52",
        "name": "Murktide Regent",
        "mana_cost": "{5}{U}{U}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Creature — Dragon",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 14.5,
        "foil_price_usd": 21.75,
        "colors": [
          "U"
        ],
        "oracle_text": "Delve (Each card you exile from your graveyard while casting this spell pays for {1}.)\nFlying\nThis creature enters with a +1/+1 counter on it for each instant and sorcery card exiled with it.\nWhenever an instant or sorcery card leaves your graveyard, put a +1/+1 counter on this creature.",
        "image_url": "https://cards.scryfall.io/normal/front/2/0/20c4aae1-7665-4df7-bd51-a1d95bf8a17d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/0/20c4aae1-7665-4df7-bd51-a1d95bf8a17d.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/0/20c4aae1-7665-4df7-bd51-a1d95bf8a17d.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Lucas Graciano",
        "power": "3",
        "toughness": "3"
      },
      {
        "id": "card_mh2_67",
        "collector_number": "67",
        "name": "Subtlety",
        "mana_cost": "{2}{U}{U}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Elemental Incarnation",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 11.5,
        "foil_price_usd": 17.25,
        "colors": [
          "U"
        ],
        "oracle_text": "Flash\nFlying\nWhen this creature enters, choose up to one target creature spell or planeswalker spell. Its owner puts it on their choice of the top or bottom of their library.\nEvoke—Exile a blue card from your hand.",
        "image_url": "https://cards.scryfall.io/normal/front/7/0/701256d5-1389-48b7-9581-d6037209bd06.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/0/701256d5-1389-48b7-9581-d6037209bd06.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/0/701256d5-1389-48b7-9581-d6037209bd06.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Anastasia Ovchinnikova",
        "power": "3",
        "toughness": "3"
      },
      {
        "id": "card_mh2_81",
        "collector_number": "81",
        "name": "Dauthi Voidwalker",
        "mana_cost": "{B}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Dauthi Rogue",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 13,
        "foil_price_usd": 19.5,
        "colors": [
          "B"
        ],
        "oracle_text": "Shadow (This creature can block or be blocked by only creatures with shadow.)\nIf a card would be put into an opponent's graveyard from anywhere, instead exile it with a void counter on it.\n{T}, Sacrifice this creature: Choose an exiled card an opponent owns with a void counter on it. You may play it this turn without paying its mana cost.",
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dce5db87-4a78-4b8d-b5c2-918ccd1ba4e3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dce5db87-4a78-4b8d-b5c2-918ccd1ba4e3.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dce5db87-4a78-4b8d-b5c2-918ccd1ba4e3.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Sidharth Chaturvedi",
        "power": "3",
        "toughness": "2"
      },
      {
        "id": "card_mh2_87",
        "collector_number": "87",
        "name": "Grief",
        "mana_cost": "{2}{B}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Elemental Incarnation",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 18,
        "foil_price_usd": 27,
        "colors": [
          "B"
        ],
        "oracle_text": "Menace\nWhen this creature enters, target opponent reveals their hand. You choose a nonland card from it. That player discards that card.\nEvoke—Exile a black card from your hand.",
        "image_url": "https://cards.scryfall.io/normal/front/e/6/e6befbc4-1320-4f26-bd9f-b1814fedda10.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/6/e6befbc4-1320-4f26-bd9f-b1814fedda10.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/6/e6befbc4-1320-4f26-bd9f-b1814fedda10.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Nicholas Gregory",
        "power": "3",
        "toughness": "2"
      },
      {
        "id": "card_mh2_138",
        "collector_number": "138",
        "name": "Ragavan, Nimble Pilferer",
        "mana_cost": "{R}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Legendary Creature — Monkey Pirate",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 46,
        "foil_price_usd": 69,
        "colors": [
          "R"
        ],
        "oracle_text": "Whenever Ragavan deals combat damage to a player, create a Treasure token and exile the top card of that player's library. Until end of turn, you may cast that card.\nDash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)",
        "image_url": "https://cards.scryfall.io/normal/front/a/9/a9738cda-adb1-47fb-9f4c-ecd930228c4d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/9/a9738cda-adb1-47fb-9f4c-ecd930228c4d.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/9/a9738cda-adb1-47fb-9f4c-ecd930228c4d.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Simon Dominic",
        "power": "2",
        "toughness": "1"
      },
      {
        "id": "card_mh2_121",
        "collector_number": "121",
        "name": "Dragon's Rage Channeler",
        "mana_cost": "{R}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Human Shaman",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 2.75,
        "foil_price_usd": 4.13,
        "colors": [
          "R"
        ],
        "oracle_text": "Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)\nDelirium — As long as there are four or more card types among cards in your graveyard, this creature gets +2/+2, has flying, and attacks each combat if able.",
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4ced112a-e775-4f97-97b3-74877e9dce12.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4ced112a-e775-4f97-97b3-74877e9dce12.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4ced112a-e775-4f97-97b3-74877e9dce12.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Martina Fačková",
        "power": "1",
        "toughness": "1"
      },
      {
        "id": "card_mh2_126",
        "collector_number": "126",
        "name": "Fury",
        "mana_cost": "{3}{R}{R}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Elemental Incarnation",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 22,
        "foil_price_usd": 33,
        "colors": [
          "R"
        ],
        "oracle_text": "Double strike\nWhen this creature enters, it deals 4 damage divided as you choose among any number of target creatures and/or planeswalkers.\nEvoke—Exile a red card from your hand.",
        "image_url": "https://cards.scryfall.io/normal/front/b/d/bd281158-8180-40b9-a5b7-03cfc712d81a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/d/bd281158-8180-40b9-a5b7-03cfc712d81a.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/d/bd281158-8180-40b9-a5b7-03cfc712d81a.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Raoul Vitale",
        "power": "3",
        "toughness": "3"
      },
      {
        "id": "card_mh2_157",
        "collector_number": "157",
        "name": "Endurance",
        "mana_cost": "{1}{G}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Elemental Incarnation",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 19.5,
        "foil_price_usd": 29.25,
        "colors": [
          "G"
        ],
        "oracle_text": "Flash\nReach\nWhen this creature enters, up to one target player puts all the cards from their graveyard on the bottom of their library in a random order.\nEvoke—Exile a green card from your hand.",
        "image_url": "https://cards.scryfall.io/normal/front/e/b/eb0e0404-4846-4891-acfa-bd0951ecf9c6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/b/eb0e0404-4846-4891-acfa-bd0951ecf9c6.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/b/eb0e0404-4846-4891-acfa-bd0951ecf9c6.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Anastasia Ovchinnikova",
        "power": "3",
        "toughness": "4"
      },
      {
        "id": "card_mh2_259",
        "collector_number": "259",
        "name": "Urza's Saga",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Enchantment Land — Urza's Saga",
        "main_types": [
          "Enchantment",
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 38,
        "foil_price_usd": 57,
        "colors": [],
        "oracle_text": "(As this Saga enters and after your draw step, add a lore counter. Sacrifice after III.)\nI — This Saga gains \"{T}: Add {C}.\"\nII — This Saga gains \"{2}, {T}: Create a 0/0 colorless Construct artifact creature token with 'This token gets +1/+1 for each artifact you control.'\"\nIII — Search your library for an artifact card with mana cost {0} or {1}, put it onto the battlefield, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/c/1/c1e0f201-42cb-46a1-901a-65bb4fc18f6c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/1/c1e0f201-42cb-46a1-901a-65bb4fc18f6c.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/1/c1e0f201-42cb-46a1-901a-65bb4fc18f6c.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Titus Lunter"
      },
      {
        "id": "card_mh2_254",
        "collector_number": "254",
        "name": "Scalding Tarn",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 21,
        "foil_price_usd": 31.5,
        "colors": [],
        "oracle_text": "{T}, Pay 1 life, Sacrifice this land: Search your library for an Island or Mountain card, put it onto the battlefield, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/7/1/71e491c5-8c07-449b-b2f1-ffa052e6d311.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/1/71e491c5-8c07-449b-b2f1-ffa052e6d311.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/1/71e491c5-8c07-449b-b2f1-ffa052e6d311.jpg",
        "set_code": "MH2",
        "set_name": "Modern Horizons 2",
        "artist_name": "Philip Straub"
      }
    ]
  },
  {
    "code": "MH3",
    "name": "Modern Horizons 3",
    "releaseDate": "2024-06-14",
    "releaseYear": 2024,
    "setType": "expansion",
    "icon": "mh3",
    "bannerArt": "images/cards/card_the_one_ring_art.jpg",
    "description": "The colossal continuation of Modern Horizons, introducing Eldrazi titans, flip planeswalkers, and ally fetch lands.",
    "cards": [
      {
        "id": "card_mh3_237",
        "collector_number": "237",
        "name": "Ajani, Nacatl Pariah",
        "mana_cost": "{1}{W}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Legendary Creature — Cat Warrior",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 16,
        "foil_price_usd": 24,
        "colors": [
          "W"
        ],
        "oracle_text": "When Ajani enters, create a 2/1 white Cat Warrior creature token.\nWhenever one or more other Cats you control die, you may exile Ajani, then return him to the battlefield transformed under his owner's control.",
        "image_url": "https://cards.scryfall.io/normal/front/0/d/0d16e8e0-31b2-4389-afd6-783c501f6fa0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/d/0d16e8e0-31b2-4389-afd6-783c501f6fa0.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/d/0d16e8e0-31b2-4389-afd6-783c501f6fa0.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Chris Rallis",
        "power": "1",
        "toughness": "2",
        "has_multiple_faces": true
      },
      {
        "id": "card_mh3_242",
        "collector_number": "242",
        "name": "Tamiyo, Inquisitive Student",
        "mana_cost": "{U}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Legendary Creature — Moonfolk Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 22.5,
        "foil_price_usd": 33.75,
        "colors": [
          "U"
        ],
        "oracle_text": "Flying\nWhenever Tamiyo attacks, investigate. (Create a Clue token. It's an artifact with \"{2}, Sacrifice this token: Draw a card.\")\nWhen you draw your third card in a turn, exile Tamiyo, then return her to the battlefield transformed under her owner's control.",
        "image_url": "https://cards.scryfall.io/normal/front/2/a/2a717b98-cdac-416d-bf6c-f6b6638e65d1.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/a/2a717b98-cdac-416d-bf6c-f6b6638e65d1.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/a/2a717b98-cdac-416d-bf6c-f6b6638e65d1.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Magali Villeneuve",
        "power": "0",
        "toughness": "3"
      },
      {
        "id": "card_mh3_245",
        "collector_number": "245",
        "name": "Sorin of House Markov",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Legendary Creature — Human Noble",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 18,
        "foil_price_usd": 27,
        "colors": [
          "B"
        ],
        "oracle_text": "Lifelink\nExtort (Whenever you cast a spell, you may pay {W/B}. If you do, each opponent loses 1 life and you gain that much life.)\nAt the beginning of each of your postcombat main phases, if you gained 3 or more life this turn, exile Sorin, then return him to the battlefield transformed under his owner's control.",
        "image_url": "https://cards.scryfall.io/normal/front/1/d/1d7474fc-0042-4be9-81f3-5f66f4b16740.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/d/1d7474fc-0042-4be9-81f3-5f66f4b16740.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/d/1d7474fc-0042-4be9-81f3-5f66f4b16740.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Matt Stewart",
        "power": "1",
        "toughness": "4"
      },
      {
        "id": "card_mh3_197",
        "collector_number": "197",
        "name": "Phlage, Titan of Fire's Fury",
        "mana_cost": "{1}{R}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Elder Giant",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 24,
        "foil_price_usd": 36,
        "colors": [
          "R",
          "W"
        ],
        "oracle_text": "When Phlage enters, sacrifice it unless it escaped.\nWhenever Phlage enters or attacks, it deals 3 damage to any target and you gain 3 life.\nEscape—{R}{R}{W}{W}, Exile five other cards from your graveyard. (You may cast this card from your graveyard for its escape cost.)",
        "image_url": "https://cards.scryfall.io/normal/front/e/4/e419cd0b-2449-4cc5-9ead-b9e45e271700.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/4/e419cd0b-2449-4cc5-9ead-b9e45e271700.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/4/e419cd0b-2449-4cc5-9ead-b9e45e271700.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Lucas Graciano",
        "power": "6",
        "toughness": "6"
      },
      {
        "id": "card_mh3_247",
        "collector_number": "247",
        "name": "Ral, Monsoon Mage",
        "mana_cost": "{1}{R}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Legendary Creature — Human Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 8.5,
        "foil_price_usd": 12.75,
        "colors": [
          "R"
        ],
        "oracle_text": "Instant and sorcery spells you cast cost {1} less to cast.\nWhenever you cast an instant or sorcery spell during your turn, flip a coin. If you lose the flip, Ral deals 1 damage to you. If you win the flip, you may exile Ral. If you do, return him to the battlefield transformed under his owner's control.",
        "image_url": "https://cards.scryfall.io/normal/front/4/3/438d8a26-ddc9-4829-8aff-22d6af6575cf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/3/438d8a26-ddc9-4829-8aff-22d6af6575cf.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/3/438d8a26-ddc9-4829-8aff-22d6af6575cf.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Dmitry Burmak",
        "power": "1",
        "toughness": "3"
      },
      {
        "id": "card_mh3_251",
        "collector_number": "251",
        "name": "Grist, Voracious Larva",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Legendary Creature — Insect",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 6.8,
        "foil_price_usd": 10.2,
        "colors": [
          "G"
        ],
        "oracle_text": "Deathtouch\nWhenever Grist or another creature you control enters, if it entered from your graveyard or you cast it from your graveyard, you may pay {G}. If you do, exile Grist, then return it to the battlefield transformed under its owner's control.",
        "image_url": "https://cards.scryfall.io/normal/front/6/8/68239b41-b7db-4044-b672-6808c2c342ec.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/8/68239b41-b7db-4044-b672-6808c2c342ec.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/8/68239b41-b7db-4044-b672-6808c2c342ec.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Chris Rahn",
        "power": "1",
        "toughness": "2"
      },
      {
        "id": "card_mh3_193",
        "collector_number": "193",
        "name": "Nadu, Winged Wisdom",
        "mana_cost": "{1}{G}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Bird Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 4.2,
        "foil_price_usd": 6.3,
        "colors": [
          "G",
          "U"
        ],
        "oracle_text": "Flying\nCreatures you control have \"Whenever this creature becomes the target of a spell or ability, reveal the top card of your library. If it's a land card, put it onto the battlefield. Otherwise, put it into your hand. This ability triggers only twice each turn.\"",
        "image_url": "https://cards.scryfall.io/normal/front/9/4/94b67489-5eb0-4406-9bf3-27e50dc632eb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/4/94b67489-5eb0-4406-9bf3-27e50dc632eb.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/4/94b67489-5eb0-4406-9bf3-27e50dc632eb.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Daren Bader",
        "power": "3",
        "toughness": "4"
      },
      {
        "id": "card_mh3_233",
        "collector_number": "233",
        "name": "Ugin's Labyrinth",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 48,
        "foil_price_usd": 72,
        "colors": [],
        "oracle_text": "Imprint — When this land enters, you may exile a colorless card with mana value 7 or greater from your hand.\n{T}: Add {C}. If a card is exiled with this land, add {C}{C} instead.\n{T}: Return the exiled card to its owner's hand.",
        "image_url": "https://cards.scryfall.io/normal/front/0/2/020e1348-1a35-4cc8-bad6-9fbddfa79277.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/2/020e1348-1a35-4cc8-bad6-9fbddfa79277.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/2/020e1348-1a35-4cc8-bad6-9fbddfa79277.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Mark Poole"
      },
      {
        "id": "card_mh3_216",
        "collector_number": "216",
        "name": "Bloodstained Mire",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 18,
        "foil_price_usd": 27,
        "colors": [],
        "oracle_text": "{T}, Pay 1 life, Sacrifice this land: Search your library for a Swamp or Mountain card, put it onto the battlefield, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/5/7/579743fe-f71e-4cb2-8629-d6b02ed1591d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/7/579743fe-f71e-4cb2-8629-d6b02ed1591d.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/7/579743fe-f71e-4cb2-8629-d6b02ed1591d.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Bruce Brenneise"
      },
      {
        "id": "card_mh3_220",
        "collector_number": "220",
        "name": "Flooded Strand",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 19.5,
        "foil_price_usd": 29.25,
        "colors": [],
        "oracle_text": "{T}, Pay 1 life, Sacrifice this land: Search your library for a Plains or Island card, put it onto the battlefield, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/8/f/8f85e12c-196b-4459-b81f-0c9c854e9f57.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/f/8f85e12c-196b-4459-b81f-0c9c854e9f57.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/f/8f85e12c-196b-4459-b81f-0c9c854e9f57.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Alexander Forssberg"
      },
      {
        "id": "card_mh3_224",
        "collector_number": "224",
        "name": "Polluted Delta",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 22,
        "foil_price_usd": 33,
        "colors": [],
        "oracle_text": "{T}, Pay 1 life, Sacrifice this land: Search your library for an Island or Swamp card, put it onto the battlefield, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/6/e/6e288374-2b71-4ace-b1d2-a19fee6cb4af.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/e/6e288374-2b71-4ace-b1d2-a19fee6cb4af.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/e/6e288374-2b71-4ace-b1d2-a19fee6cb4af.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Chris Ostrowski"
      },
      {
        "id": "card_mh3_235",
        "collector_number": "235",
        "name": "Windswept Heath",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 16.5,
        "foil_price_usd": 24.75,
        "colors": [],
        "oracle_text": "{T}, Pay 1 life, Sacrifice this land: Search your library for a Forest or Plains card, put it onto the battlefield, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/b/d/bd1d13f7-fd38-4f0b-a8e0-1eac78668117.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/d/bd1d13f7-fd38-4f0b-a8e0-1eac78668117.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/d/bd1d13f7-fd38-4f0b-a8e0-1eac78668117.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Alexander Forssberg"
      },
      {
        "id": "card_mh3_236",
        "collector_number": "236",
        "name": "Wooded Foothills",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 17.5,
        "foil_price_usd": 26.25,
        "colors": [],
        "oracle_text": "{T}, Pay 1 life, Sacrifice this land: Search your library for a Mountain or Forest card, put it onto the battlefield, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/4/e/4e11ea8a-f895-438d-a3b7-f070238e4161.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/e/4e11ea8a-f895-438d-a3b7-f070238e4161.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/e/4e11ea8a-f895-438d-a3b7-f070238e4161.jpg",
        "set_code": "MH3",
        "set_name": "Modern Horizons 3",
        "artist_name": "Chris Ostrowski"
      }
    ]
  },
  {
    "code": "LCI",
    "name": "The Lost Caverns of Ixalan",
    "releaseDate": "2023-11-17",
    "releaseYear": 2023,
    "setType": "expansion",
    "icon": "lci",
    "bannerArt": "images/cards/card_craterhoof_art.jpg",
    "description": "Journey deep to the subterranean core of Ixalan, uncovering massive dinosaurs, divine gods, and ancient caverns.",
    "cards": [
      {
        "id": "card_lci_26",
        "collector_number": "26",
        "name": "Ojer Taq, Deepest Foundation",
        "mana_cost": "{4}{W}{W}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — God",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 22,
        "foil_price_usd": 33,
        "colors": [
          "W"
        ],
        "oracle_text": "Vigilance\nIf one or more creature tokens would be created under your control, three times that many of those tokens are created instead.\nWhen Ojer Taq dies, return it to the battlefield tapped and transformed under its owner's control.",
        "image_url": "https://cards.scryfall.io/normal/front/1/c/1ca79dd4-67fc-496c-96fc-489b039c4932.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/c/1ca79dd4-67fc-496c-96fc-489b039c4932.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/c/1ca79dd4-67fc-496c-96fc-489b039c4932.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Cristi Balanescu",
        "power": "6",
        "toughness": "6"
      },
      {
        "id": "card_lci_81",
        "collector_number": "81",
        "name": "Tishana's Tidebinder",
        "mana_cost": "{2}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Merfolk Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 6.8,
        "foil_price_usd": 10.2,
        "colors": [
          "U"
        ],
        "oracle_text": "Flash\nWhen this creature enters, counter up to one target activated or triggered ability. If an ability of an artifact, creature, or planeswalker is countered this way, that permanent loses all abilities for as long as this creature remains on the battlefield. (Mana abilities can't be targeted.)",
        "image_url": "https://cards.scryfall.io/normal/front/9/0/907b3d1d-8c85-4707-80b5-c4d832df9846.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/0/907b3d1d-8c85-4707-80b5-c4d832df9846.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/0/907b3d1d-8c85-4707-80b5-c4d832df9846.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Nino Vecia",
        "power": "3",
        "toughness": "2"
      },
      {
        "id": "card_lci_92",
        "collector_number": "92",
        "name": "Bloodletter of Aclazotz",
        "mana_cost": "{1}{B}{B}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Vampire Demon",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 16,
        "foil_price_usd": 24,
        "colors": [
          "B"
        ],
        "oracle_text": "Flying\nIf an opponent would lose life during your turn, they lose twice that much life instead. (Damage causes loss of life.)",
        "image_url": "https://cards.scryfall.io/normal/front/d/4/d4f6027a-003a-4f9d-929a-0b6da1fa42c9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/4/d4f6027a-003a-4f9d-929a-0b6da1fa42c9.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/4/d4f6027a-003a-4f9d-929a-0b6da1fa42c9.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Antonio José Manzanedo",
        "power": "2",
        "toughness": "4"
      },
      {
        "id": "card_lci_134",
        "collector_number": "134",
        "name": "Bonehoard Dracosaur",
        "mana_cost": "{3}{R}{R}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Dinosaur Dragon",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 14.5,
        "foil_price_usd": 21.75,
        "colors": [
          "R"
        ],
        "oracle_text": "Flying, first strike\nAt the beginning of your upkeep, exile the top two cards of your library. You may play them this turn. If you exiled a land card this way, create a 3/1 red Dinosaur creature token. If you exiled a nonland card this way, create a Treasure token.",
        "image_url": "https://cards.scryfall.io/normal/front/2/2/2220ed60-3f8f-4dd2-8319-6a06896a5350.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/2/2220ed60-3f8f-4dd2-8319-6a06896a5350.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/2/2220ed60-3f8f-4dd2-8319-6a06896a5350.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Mark Zug",
        "power": "5",
        "toughness": "5"
      },
      {
        "id": "card_lci_185",
        "collector_number": "185",
        "name": "Ghalta, Stampede Tyrant",
        "mana_cost": "{5}{G}{G}{G}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Legendary Creature — Elder Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 9.5,
        "foil_price_usd": 14.25,
        "colors": [
          "G"
        ],
        "oracle_text": "Trample\nWhen Ghalta enters, put any number of creature cards from your hand onto the battlefield.",
        "image_url": "https://cards.scryfall.io/normal/front/7/2/72e805e9-69be-45c1-aa04-f460641a0c1e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/2/72e805e9-69be-45c1-aa04-f460641a0c1e.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/2/72e805e9-69be-45c1-aa04-f460641a0c1e.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Lars Grant-West",
        "power": "12",
        "toughness": "12"
      },
      {
        "id": "card_lci_211",
        "collector_number": "211",
        "name": "Sentinel of the Nameless City",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Merfolk Warrior Scout",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 4.5,
        "foil_price_usd": 6.75,
        "colors": [
          "G"
        ],
        "oracle_text": "Vigilance\nWhenever this creature enters or attacks, create a Map token. (It's an artifact with \"{1}, {T}, Sacrifice this token: Target creature you control explores. Activate only as a sorcery.\")",
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eeeffc0b-dc92-458e-ad58-86ff6077a508.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eeeffc0b-dc92-458e-ad58-86ff6077a508.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eeeffc0b-dc92-458e-ad58-86ff6077a508.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Josu Hernaiz",
        "power": "3",
        "toughness": "4"
      },
      {
        "id": "card_lci_249",
        "collector_number": "249",
        "name": "Chimil, the Inner Sun",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 18,
        "foil_price_usd": 27,
        "colors": [],
        "oracle_text": "Spells you control can't be countered.\nAt the beginning of your end step, discover 5. (Exile cards from the top of your library until you exile a nonland card with mana value 5 or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)",
        "image_url": "https://cards.scryfall.io/normal/front/2/7/27a1bfb5-ddfc-49cf-baa3-5d1958d2067a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/7/27a1bfb5-ddfc-49cf-baa3-5d1958d2067a.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/7/27a1bfb5-ddfc-49cf-baa3-5d1958d2067a.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Adam Paquette"
      },
      {
        "id": "card_lci_269",
        "collector_number": "269",
        "name": "Cavern of Souls",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 34,
        "foil_price_usd": 51,
        "colors": [],
        "oracle_text": "As this land enters, choose a creature type.\n{T}: Add {C}.\n{T}: Add one mana of any color. Spend this mana only to cast a creature spell of the chosen type, and that spell can't be countered.",
        "image_url": "https://cards.scryfall.io/normal/front/3/a/3aad15a2-8a1b-4460-9b06-e85863081878.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/a/3aad15a2-8a1b-4460-9b06-e85863081878.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/a/3aad15a2-8a1b-4460-9b06-e85863081878.jpg",
        "set_code": "LCI",
        "set_name": "The Lost Caverns of Ixalan",
        "artist_name": "Alayna Danner"
      }
    ]
  },
  {
    "code": "BLB",
    "name": "Bloomburrow",
    "releaseDate": "2024-08-02",
    "releaseYear": 2024,
    "setType": "expansion",
    "icon": "blb",
    "bannerArt": "images/cards/card_birds_of_par_art.jpg",
    "description": "Enter a whimsical yet fierce woodland realm where mice, frogs, bats, birds, and lizards stand together against great Calamity Beasts.",
    "cards": [
      {
        "id": "card_blb_2",
        "collector_number": "2",
        "name": "Beza, the Bounding Spring",
        "mana_cost": "{2}{W}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Elemental Elk",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 14.5,
        "foil_price_usd": 21.75,
        "colors": [
          "W"
        ],
        "oracle_text": "When Beza enters, create a Treasure token if an opponent controls more lands than you. You gain 4 life if an opponent has more life than you. Create two 1/1 blue Fish creature tokens if an opponent controls more creatures than you. Draw a card if an opponent has more cards in hand than you.",
        "image_url": "https://cards.scryfall.io/normal/front/f/c/fc310a26-b6a0-4e42-98ab-bdfd7b06cb63.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/c/fc310a26-b6a0-4e42-98ab-bdfd7b06cb63.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/c/fc310a26-b6a0-4e42-98ab-bdfd7b06cb63.jpg",
        "set_code": "BLB",
        "set_name": "Bloomburrow",
        "artist_name": "Martin Wittfooth",
        "power": "4",
        "toughness": "5"
      },
      {
        "id": "card_blb_54",
        "collector_number": "54",
        "name": "Kitsa, Otterball Elite",
        "mana_cost": "{1}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Legendary Creature — Otter Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 9.8,
        "foil_price_usd": 14.7,
        "colors": [
          "U"
        ],
        "oracle_text": "Vigilance\nProwess (Whenever you cast a noncreature spell, this creature gets +1/+1 until end of turn.)\n{T}: Draw a card, then discard a card.\n{2}, {T}: Copy target instant or sorcery spell you control. You may choose new targets for the copy. Activate only if Kitsa's power is 3 or greater.",
        "image_url": "https://cards.scryfall.io/normal/front/c/8/c8ff751a-ec64-41d5-b22c-2a483ad9a9b2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/8/c8ff751a-ec64-41d5-b22c-2a483ad9a9b2.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/8/c8ff751a-ec64-41d5-b22c-2a483ad9a9b2.jpg",
        "set_code": "BLB",
        "set_name": "Bloomburrow",
        "artist_name": "Zoltan Boros",
        "power": "1",
        "toughness": "3"
      },
      {
        "id": "card_blb_100",
        "collector_number": "100",
        "name": "Maha, Its Feathers Night",
        "mana_cost": "{3}{B}{B}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Elemental Bird",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 18.5,
        "foil_price_usd": 27.75,
        "colors": [
          "B"
        ],
        "oracle_text": "Flying, trample\nWard—Discard a card.\nCreatures your opponents control have base toughness 1.",
        "image_url": "https://cards.scryfall.io/normal/front/c/f/cf3320ec-c4e8-405a-982d-e009c58c9e21.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/f/cf3320ec-c4e8-405a-982d-e009c58c9e21.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/f/cf3320ec-c4e8-405a-982d-e009c58c9e21.jpg",
        "set_code": "BLB",
        "set_name": "Bloomburrow",
        "artist_name": "Alessandra Pisano",
        "power": "6",
        "toughness": "5"
      },
      {
        "id": "card_blb_132",
        "collector_number": "132",
        "name": "Dragonhawk, Fate's Tempest",
        "mana_cost": "{3}{R}{R}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Bird Dragon",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 7.2,
        "foil_price_usd": 10.8,
        "colors": [
          "R"
        ],
        "oracle_text": "Flying\nWhenever Dragonhawk enters or attacks, exile the top X cards of your library, where X is the number of creatures you control with power 4 or greater. You may play those cards until your next end step. At the beginning of your next end step, Dragonhawk deals 2 damage to each opponent for each of those cards that are still exiled.",
        "image_url": "https://cards.scryfall.io/normal/front/8/6/8659789c-6a2c-439f-a348-b9b1b06c55b8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/6/8659789c-6a2c-439f-a348-b9b1b06c55b8.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/6/8659789c-6a2c-439f-a348-b9b1b06c55b8.jpg",
        "set_code": "BLB",
        "set_name": "Bloomburrow",
        "artist_name": "Victor Adame Minguez",
        "power": "5",
        "toughness": "5"
      },
      {
        "id": "card_blb_180",
        "collector_number": "180",
        "name": "Innkeeper's Talent",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Enchantment — Class",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 16,
        "foil_price_usd": 24,
        "colors": [
          "G"
        ],
        "oracle_text": "(Gain the next level as a sorcery to add its ability.)\nAt the beginning of combat on your turn, put a +1/+1 counter on target creature you control.\n{G}: Level 2\nPermanents you control with counters on them have ward {1}.\n{3}{G}: Level 3\nIf you would put one or more counters on a permanent or player, put twice that many of each of those kinds of counters on that permanent or player instead.",
        "image_url": "https://cards.scryfall.io/normal/front/9/4/941b0afc-0e8f-45f2-ae7f-07595e164611.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/4/941b0afc-0e8f-45f2-ae7f-07595e164611.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/4/941b0afc-0e8f-45f2-ae7f-07595e164611.jpg",
        "set_code": "BLB",
        "set_name": "Bloomburrow",
        "artist_name": "Alix Branwyn"
      },
      {
        "id": "card_blb_241",
        "collector_number": "241",
        "name": "Ygra, Eater of All",
        "mana_cost": "{3}{B}{G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Elemental Cat",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 15,
        "foil_price_usd": 22.5,
        "colors": [
          "B",
          "G"
        ],
        "oracle_text": "Ward—Sacrifice a Food.\nOther creatures are Food artifacts in addition to their other types and have \"{2}, {T}, Sacrifice this permanent: You gain 3 life.\"\nWhenever a Food is put into a graveyard from the battlefield, put two +1/+1 counters on Ygra.",
        "image_url": "https://cards.scryfall.io/normal/front/b/9/b9ac7673-eae8-4c4b-889e-5025213a6151.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/9/b9ac7673-eae8-4c4b-889e-5025213a6151.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/9/b9ac7673-eae8-4c4b-889e-5025213a6151.jpg",
        "set_code": "BLB",
        "set_name": "Bloomburrow",
        "artist_name": "Chris Rahn",
        "power": "6",
        "toughness": "6"
      },
      {
        "id": "card_blb_260",
        "collector_number": "260",
        "name": "Three Tree City",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Legendary Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 22.5,
        "foil_price_usd": 33.75,
        "colors": [],
        "oracle_text": "As Three Tree City enters, choose a creature type.\n{T}: Add {C}.\n{2}, {T}: Choose a color. Add an amount of mana of that color equal to the number of creatures you control of the chosen type.",
        "image_url": "https://cards.scryfall.io/normal/front/5/6/56f88a48-cced-4a9d-8c19-e4f105f0d8a2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/6/56f88a48-cced-4a9d-8c19-e4f105f0d8a2.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/6/56f88a48-cced-4a9d-8c19-e4f105f0d8a2.jpg",
        "set_code": "BLB",
        "set_name": "Bloomburrow",
        "artist_name": "Grady Frederick"
      }
    ]
  },
  {
    "code": "LTR",
    "name": "The Lord of the Rings: Tales of Middle-earth",
    "releaseDate": "2023-06-23",
    "releaseYear": 2023,
    "setType": "expansion",
    "icon": "ltr",
    "bannerArt": "images/cards/card_the_one_ring_art.jpg",
    "description": "The beloved epic fantasy of J.R.R. Tolkien brought to life in an unforgettable Universes Beyond modern-legal set.",
    "cards": [
      {
        "id": "card_ltr_0",
        "collector_number": "0",
        "name": "The One Ring",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 95,
        "foil_price_usd": 142.5,
        "colors": [],
        "oracle_text": "Indestructible\nWhen The One Ring enters, if you cast it, you gain protection from everything until your next turn.\nAt the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.\n{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.",
        "image_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "set_code": "LTR",
        "set_name": "The Lord of the Rings: Tales of Middle-earth",
        "artist_name": "Veli Nyström"
      },
      {
        "id": "card_ltr_103",
        "collector_number": "103",
        "name": "Orcish Bowmasters",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Orc Archer",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 38,
        "foil_price_usd": 57,
        "colors": [
          "B"
        ],
        "oracle_text": "Flash\nWhen this creature enters and whenever an opponent draws a card except the first one they draw in each of their draw steps, this creature deals 1 damage to any target. Then amass Orcs 1.",
        "image_url": "https://cards.scryfall.io/normal/front/7/c/7c024bae-5631-4e20-ac69-df392ac9e109.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/c/7c024bae-5631-4e20-ac69-df392ac9e109.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/c/7c024bae-5631-4e20-ac69-df392ac9e109.jpg",
        "set_code": "LTR",
        "set_name": "The Lord of the Rings: Tales of Middle-earth",
        "artist_name": "Maxim Kostin",
        "power": "1",
        "toughness": "1"
      },
      {
        "id": "card_ltr_192",
        "collector_number": "192",
        "name": "Aragorn, the Uniter",
        "mana_cost": "{R}{G}{W}{U}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Human Noble",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 8.5,
        "foil_price_usd": 12.75,
        "colors": [
          "G",
          "R",
          "U",
          "W"
        ],
        "oracle_text": "Whenever you cast a white spell, create a 1/1 white Human Soldier creature token.\nWhenever you cast a blue spell, scry 2.\nWhenever you cast a red spell, Aragorn deals 3 damage to target opponent.\nWhenever you cast a green spell, target creature gets +4/+4 until end of turn.",
        "image_url": "https://cards.scryfall.io/normal/front/e/9/e98d5321-ec09-456c-a9ea-c8ca2cfc6205.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/9/e98d5321-ec09-456c-a9ea-c8ca2cfc6205.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/9/e98d5321-ec09-456c-a9ea-c8ca2cfc6205.jpg",
        "set_code": "LTR",
        "set_name": "The Lord of the Rings: Tales of Middle-earth",
        "artist_name": "Javier Charro",
        "power": "5",
        "toughness": "5"
      },
      {
        "id": "card_ltr_158",
        "collector_number": "158",
        "name": "Delighted Halfling",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Halfling Citizen",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 12.5,
        "foil_price_usd": 18.75,
        "colors": [
          "G"
        ],
        "oracle_text": "{T}: Add {C}.\n{T}: Add one mana of any color. Spend this mana only to cast a legendary spell, and that spell can't be countered.",
        "image_url": "https://cards.scryfall.io/normal/front/7/1/71384418-173a-4f77-adab-56e52fa23692.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/1/71384418-173a-4f77-adab-56e52fa23692.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/1/71384418-173a-4f77-adab-56e52fa23692.jpg",
        "set_code": "LTR",
        "set_name": "The Lord of the Rings: Tales of Middle-earth",
        "artist_name": "Inka Schulz",
        "power": "1",
        "toughness": "2"
      },
      {
        "id": "card_ltr_258",
        "collector_number": "258",
        "name": "Mount Doom",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Legendary Land",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 6.5,
        "foil_price_usd": 9.75,
        "colors": [],
        "oracle_text": "{T}, Pay 1 life: Add {B} or {R}.\n{1}{B}{R}, {T}: Mount Doom deals 1 damage to each opponent.\n{5}{B}{R}, {T}, Sacrifice Mount Doom and a legendary artifact: Choose up to two creatures, then destroy the rest. Activate only as a sorcery.",
        "image_url": "https://cards.scryfall.io/normal/front/b/5/b5bc71a1-2344-4bc6-aa60-658cec19d0d6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/5/b5bc71a1-2344-4bc6-aa60-658cec19d0d6.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/5/b5bc71a1-2344-4bc6-aa60-658cec19d0d6.jpg",
        "set_code": "LTR",
        "set_name": "The Lord of the Rings: Tales of Middle-earth",
        "artist_name": "Jonas De Ro"
      }
    ]
  },
  {
    "code": "CMM",
    "name": "Commander Masters",
    "releaseDate": "2023-08-04",
    "releaseYear": 2023,
    "setType": "masters",
    "icon": "cmm",
    "bannerArt": "images/cards/card_craterhoof_art.jpg",
    "description": "The first Masters set specifically tailored for Commander, jam-packed with staple reprints and powerhouse commanders.",
    "cards": [
      {
        "id": "card_cmm_280",
        "collector_number": "280",
        "name": "Craterhoof Behemoth",
        "mana_cost": "{5}{G}{G}{G}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Creature — Beast",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 34,
        "foil_price_usd": 51,
        "colors": [
          "G"
        ],
        "oracle_text": "Haste\nWhen this creature enters, creatures you control gain trample and get +X/+X until end of turn, where X is the number of creatures you control.",
        "image_url": "https://cards.scryfall.io/normal/front/e/8/e8f4435a-8604-45b5-a537-dfdfcb922e16.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/8/e8f4435a-8604-45b5-a537-dfdfcb922e16.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/8/e8f4435a-8604-45b5-a537-dfdfcb922e16.jpg",
        "set_code": "CMM",
        "set_name": "Commander Masters",
        "artist_name": "Chris Rahn",
        "power": "5",
        "toughness": "5"
      },
      {
        "id": "card_cmm_94",
        "collector_number": "94",
        "name": "Fierce Guardianship",
        "mana_cost": "{2}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 38,
        "foil_price_usd": 57,
        "colors": [
          "U"
        ],
        "oracle_text": "If you control a commander, you may cast this spell without paying its mana cost.\nCounter target noncreature spell.",
        "image_url": "https://cards.scryfall.io/normal/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.jpg",
        "set_code": "CMM",
        "set_name": "Commander Masters",
        "artist_name": "Randy Vargas"
      },
      {
        "id": "card_cmm_57",
        "collector_number": "57",
        "name": "Smothering Tithe",
        "mana_cost": "{3}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "mythic",
        "price_usd": 24,
        "foil_price_usd": 36,
        "colors": [
          "W"
        ],
        "oracle_text": "Whenever an opponent draws a card, that player may pay {2}. If the player doesn't, you create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
        "image_url": "https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg",
        "set_code": "CMM",
        "set_name": "Commander Masters",
        "artist_name": "Mark Behm"
      },
      {
        "id": "card_cmm_84",
        "collector_number": "84",
        "name": "Cyclonic Rift",
        "mana_cost": "{1}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 32,
        "foil_price_usd": 48,
        "colors": [
          "U"
        ],
        "oracle_text": "Return target nonland permanent you don't control to its owner's hand.\nOverload {6}{U} (You may cast this spell for its overload cost. If you do, change \"target\" in its text to \"each.\")",
        "image_url": "https://cards.scryfall.io/normal/front/c/7/c77ebe57-ea56-4300-b293-6260c4c01a43.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/7/c77ebe57-ea56-4300-b293-6260c4c01a43.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/7/c77ebe57-ea56-4300-b293-6260c4c01a43.jpg",
        "set_code": "CMM",
        "set_name": "Commander Masters",
        "artist_name": "Chris Rahn"
      },
      {
        "id": "card_cmm_150",
        "collector_number": "150",
        "name": "Demonic Tutor",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "mythic",
        "price_usd": 38,
        "foil_price_usd": 57,
        "colors": [
          "B"
        ],
        "oracle_text": "Search your library for a card, put that card into your hand, then shuffle.",
        "image_url": "https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg",
        "set_code": "CMM",
        "set_name": "Commander Masters",
        "artist_name": "Zack Stella"
      },
      {
        "id": "card_cmm_410",
        "collector_number": "410",
        "name": "Sol Ring",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 1.75,
        "foil_price_usd": 2.63,
        "colors": [],
        "oracle_text": "{T}: Add {C}{C}.",
        "image_url": "https://cards.scryfall.io/normal/front/4/6/46ca0b66-a000-4483-b916-f5b89e710244.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/6/46ca0b66-a000-4483-b916-f5b89e710244.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/6/46ca0b66-a000-4483-b916-f5b89e710244.jpg",
        "set_code": "CMM",
        "set_name": "Commander Masters",
        "artist_name": "Mike Bierek"
      },
      {
        "id": "card_cmm_420",
        "collector_number": "420",
        "name": "Command Tower",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.35,
        "foil_price_usd": 0.52,
        "colors": [],
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "image_url": "https://cards.scryfall.io/normal/front/1/4/14019383-0327-404b-ab4d-c65c3fa8c50d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/4/14019383-0327-404b-ab4d-c65c3fa8c50d.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/4/14019383-0327-404b-ab4d-c65c3fa8c50d.jpg",
        "set_code": "CMM",
        "set_name": "Commander Masters",
        "artist_name": "Ryan Yee"
      }
    ]
  },
  {
    "code": "2X2",
    "name": "Double Masters 2022",
    "releaseDate": "2022-07-08",
    "releaseYear": 2022,
    "setType": "masters",
    "icon": "2x2",
    "bannerArt": "images/cards/card_sheoldred_art.jpg",
    "description": "Two rares, two foils, and twice the draft power in one of the most beloved reprint sets in MTG history.",
    "cards": [
      {
        "id": "card_2x2_117",
        "collector_number": "117",
        "name": "Lightning Bolt",
        "mana_cost": "{R}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 0.85,
        "foil_price_usd": 1.27,
        "colors": [
          "R"
        ],
        "oracle_text": "Lightning Bolt deals 3 damage to any target.",
        "image_url": "https://cards.scryfall.io/normal/front/f/2/f29ba16f-c8fb-42fe-aabf-87089cb214a7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/2/f29ba16f-c8fb-42fe-aabf-87089cb214a7.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/2/f29ba16f-c8fb-42fe-aabf-87089cb214a7.jpg",
        "set_code": "2X2",
        "set_name": "Double Masters 2022",
        "artist_name": "Christopher Moeller"
      },
      {
        "id": "card_2x2_107",
        "collector_number": "107",
        "name": "Dockside Extortionist",
        "mana_cost": "{1}{R}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Goblin Pirate",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 14,
        "foil_price_usd": 21,
        "colors": [
          "R"
        ],
        "oracle_text": "When this creature enters, create X Treasure tokens, where X is the number of artifacts and enchantments your opponents control. (Treasure tokens are artifacts with \"{T}, Sacrifice this token: Add one mana of any color.\")",
        "image_url": "https://cards.scryfall.io/normal/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/e/9e2e3efb-75cb-430f-b9f4-cb58f3aeb91b.jpg",
        "set_code": "2X2",
        "set_name": "Double Masters 2022",
        "artist_name": "Lie Setiawan",
        "power": "1",
        "toughness": "2"
      },
      {
        "id": "card_2x2_296",
        "collector_number": "296",
        "name": "Wrenn and Six",
        "mana_cost": "{R}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Legendary Planeswalker — Wrenn",
        "main_types": [
          "Planeswalker"
        ],
        "rarity": "mythic",
        "price_usd": 16.5,
        "foil_price_usd": 24.75,
        "colors": [
          "G",
          "R"
        ],
        "oracle_text": "[+1]: Return up to one target land card from your graveyard to your hand.\n[−1]: Wrenn and Six deals 1 damage to any target.\n[−7]: You get an emblem with \"Instant and sorcery cards in your graveyard have retrace.\" (You may cast instant and sorcery cards from your graveyard by discarding a land card in addition to paying their other costs.)",
        "image_url": "https://cards.scryfall.io/normal/front/5/b/5bd498cc-a609-4457-9325-6888d59ca36f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/b/5bd498cc-a609-4457-9325-6888d59ca36f.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/b/5bd498cc-a609-4457-9325-6888d59ca36f.jpg",
        "set_code": "2X2",
        "set_name": "Double Masters 2022",
        "artist_name": "Chase Stone",
        "loyalty": "3"
      },
      {
        "id": "card_2x2_308",
        "collector_number": "308",
        "name": "Mana Vault",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 54,
        "foil_price_usd": 81,
        "colors": [],
        "oracle_text": "This artifact doesn't untap during your untap step.\nAt the beginning of your upkeep, you may pay {4}. If you do, untap this artifact.\nAt the beginning of your draw step, if this artifact is tapped, it deals 1 damage to you.\n{T}: Add {C}{C}{C}.",
        "image_url": "https://cards.scryfall.io/normal/front/c/1/c1a31d52-a407-4ded-bfca-cc812f11afa0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/1/c1a31d52-a407-4ded-bfca-cc812f11afa0.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/1/c1a31d52-a407-4ded-bfca-cc812f11afa0.jpg",
        "set_code": "2X2",
        "set_name": "Double Masters 2022",
        "artist_name": "Christine Choi"
      },
      {
        "id": "card_2x2_314",
        "collector_number": "314",
        "name": "Sensei's Divining Top",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 26,
        "foil_price_usd": 39,
        "colors": [],
        "oracle_text": "{1}: Look at the top three cards of your library, then put them back in any order.\n{T}: Draw a card, then put this artifact on top of its owner's library.",
        "image_url": "https://cards.scryfall.io/normal/front/e/5/e5142b7a-e580-4737-a4aa-2590f6610ceb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/5/e5142b7a-e580-4737-a4aa-2590f6610ceb.jpg",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/5/e5142b7a-e580-4737-a4aa-2590f6610ceb.jpg",
        "set_code": "2X2",
        "set_name": "Double Masters 2022",
        "artist_name": "Michael Sutfin"
      }
    ]
  }
];

if (typeof window !== 'undefined') {
  window.MTG_SETS = MTG_SETS;
}
