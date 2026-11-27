// Manaforge Preconstructed Decks Catalog
// Official MTG Precon Decks for viewing, inspecting, and importing directly to My Decks & Collection
// Verified against local Postgres database with authentic Scryfall CDN links

const PRECON_DECKS = [
  {
    "id": "precon_breed_lethality",
    "name": "Breed Lethality",
    "setName": "Commander Anthology",
    "setCode": "CMA",
    "releaseYear": 2017,
    "format": "Commander",
    "commanderName": "Atraxa, Praetors' Voice",
    "commanderCardId": "card_atraxa",
    "colors": [
      "W",
      "U",
      "B",
      "G"
    ],
    "price_usd": 142.5,
    "coverArt": "https://cards.scryfall.io/art_crop/front/b/2/b2e330dd-7cd3-445d-9c05-56e4a57526e9.jpg",
    "description": "Spread counters of every kind among your creatures and planeswalkers with Atraxa's devastating proliferate ability.",
    "cards": [
      {
        "cardId": "card_atraxa",
        "name": "Atraxa, Praetors' Voice",
        "mana_cost": "{G}{W}{U}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Phyrexian Angel Horror",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 24.5,
        "image_url": "https://cards.scryfall.io/normal/front/b/2/b2e330dd-7cd3-445d-9c05-56e4a57526e9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/2/b2e330dd-7cd3-445d-9c05-56e4a57526e9.jpg",
        "oracle_text": "Flying, vigilance, deathtouch, lifelink\nAt the beginning of your end step, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [
          "B",
          "G",
          "U",
          "W"
        ],
        "count": 1,
        "isCommander": true,
        "isSideboard": false,
        "instanceId": "card_atraxa_0",
        "pileId": "pile_commander",
        "position": {
          "x": 40,
          "y": 50
        },
        "scryfall_card_id": "b2e330dd-7cd3-445d-9c05-56e4a57526e9",
        "artist_name": "Victor Adame Minguez",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/2/b2e330dd-7cd3-445d-9c05-56e4a57526e9.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_esper_sentinel",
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
        "image_url": "https://cards.scryfall.io/normal/front/8/b/8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/b/8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032.jpg",
        "oracle_text": "Whenever an opponent casts their first noncreature spell each turn, draw a card unless that player pays {X}, where X is this creature's power.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_esper_sentinel_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 50
        },
        "scryfall_card_id": "8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/b/8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_birds_of_par",
        "name": "Birds of Paradise",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Bird",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 6.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "oracle_text": "Flying\n{T}: Add one mana of any color.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_birds_of_par_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 50
        },
        "scryfall_card_id": "4c72e177-d95d-41df-91b3-4e489175b6aa",
        "artist_name": "Javier Charro",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "power": "0",
        "toughness": "1"
      },
      {
        "cardId": "card_sheoldred",
        "name": "Sheoldred, the Apocalypse",
        "mana_cost": "{2}{B}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Phyrexian Praetor",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 78,
        "image_url": "https://cards.scryfall.io/normal/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "oracle_text": "Deathtouch\nWhenever you draw a card, you gain 2 life.\nWhenever an opponent draws a card, they lose 2 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sheoldred_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 86
        },
        "scryfall_card_id": "c68629ff-72b3-40a2-b578-cddb6ddb4ccf",
        "artist_name": "Nicky Barkla",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "power": "4",
        "toughness": "5"
      },
      {
        "cardId": "card_craterhoof",
        "name": "Craterhoof Behemoth",
        "mana_cost": "{5}{G}{G}{G}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Creature — Beast",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 35,
        "image_url": "https://cards.scryfall.io/normal/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "oracle_text": "Haste\nWhen this creature enters, creatures you control gain trample and get +X/+X until end of turn, where X is the number of creatures you control.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_craterhoof_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 122
        },
        "scryfall_card_id": "c34d66f5-e782-425c-9260-e8989a9cf50b",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_forgotten_ancient",
        "name": "Forgotten Ancient",
        "mana_cost": "{3}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Elemental",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.25,
        "image_url": "https://cards.scryfall.io/normal/front/9/6/96a9249a-18eb-402d-a387-b3e95edb540d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/6/96a9249a-18eb-402d-a387-b3e95edb540d.jpg",
        "oracle_text": "Whenever a player casts a spell, you may put a +1/+1 counter on this creature.\nAt the beginning of your upkeep, you may move any number of +1/+1 counters from this creature onto other creatures.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forgotten_ancient_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 158
        },
        "scryfall_card_id": "96a9249a-18eb-402d-a387-b3e95edb540d",
        "artist_name": "Mark Tedin",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/6/96a9249a-18eb-402d-a387-b3e95edb540d.jpg",
        "power": "0",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_scavenging_ooze",
        "name": "Scavenging Ooze",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Ooze",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/3/8/38eb6807-caed-46fe-8c44-0071158537bc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/8/38eb6807-caed-46fe-8c44-0071158537bc.jpg",
        "oracle_text": "{G}: Exile target card from a graveyard. If it was a creature card, put a +1/+1 counter on this creature and you gain 1 life.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_scavenging_ooze_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 194
        },
        "scryfall_card_id": "38eb6807-caed-46fe-8c44-0071158537bc",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/8/38eb6807-caed-46fe-8c44-0071158537bc.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_kalonian_hydra",
        "name": "Kalonian Hydra",
        "mana_cost": "{3}{G}{G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Hydra",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 9.2,
        "image_url": "https://cards.scryfall.io/normal/front/0/a/0a9997a4-f063-41e9-8485-7cb75a08b22f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/a/0a9997a4-f063-41e9-8485-7cb75a08b22f.jpg",
        "oracle_text": "Trample\nThis creature enters with four +1/+1 counters on it.\nWhenever this creature attacks, double the number of +1/+1 counters on each creature you control.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kalonian_hydra_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 230
        },
        "scryfall_card_id": "0a9997a4-f063-41e9-8485-7cb75a08b22f",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/a/0a9997a4-f063-41e9-8485-7cb75a08b22f.jpg",
        "power": "0",
        "toughness": "0"
      },
      {
        "cardId": "card_precon_vorel_of_the_hull_clade",
        "name": "Vorel of the Hull Clade",
        "mana_cost": "{1}{G}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Human Merfolk",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.75,
        "image_url": "https://cards.scryfall.io/normal/front/d/b/db0665d4-d974-4d5e-ba29-7bf40cbbe29c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/b/db0665d4-d974-4d5e-ba29-7bf40cbbe29c.jpg",
        "oracle_text": "{G}{U}, {T}: Double the number of each kind of counter on target artifact, creature, or land.",
        "colors": [
          "G",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_vorel_of_the_hull_clade_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 266
        },
        "scryfall_card_id": "db0665d4-d974-4d5e-ba29-7bf40cbbe29c",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/b/db0665d4-d974-4d5e-ba29-7bf40cbbe29c.jpg",
        "power": "1",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_fathom_mage",
        "name": "Fathom Mage",
        "mana_cost": "{2}{G}{U}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Human Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/6/0/60170cd6-a89a-4d3f-a707-8e2f326023cc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/0/60170cd6-a89a-4d3f-a707-8e2f326023cc.jpg",
        "oracle_text": "Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)\nWhenever a +1/+1 counter is put on this creature, you may draw a card.",
        "colors": [
          "G",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_fathom_mage_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 302
        },
        "scryfall_card_id": "60170cd6-a89a-4d3f-a707-8e2f326023cc",
        "artist_name": "Ryan Pancoast",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/0/60170cd6-a89a-4d3f-a707-8e2f326023cc.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_ghave__guru_of_spores",
        "name": "Ghave, Guru of Spores",
        "mana_cost": "{2}{W}{B}{G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Fungus Shaman",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 2.8,
        "image_url": "https://cards.scryfall.io/normal/front/5/c/5c1439cc-12dd-454a-ba04-4c0216804b9b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/c/5c1439cc-12dd-454a-ba04-4c0216804b9b.jpg",
        "oracle_text": "Ghave enters with five +1/+1 counters on it.\n{1}, Remove a +1/+1 counter from a creature you control: Create a 1/1 green Saproling creature token.\n{1}, Sacrifice a creature: Put a +1/+1 counter on target creature.",
        "colors": [
          "B",
          "G",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_ghave__guru_of_spores_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 338
        },
        "scryfall_card_id": "5c1439cc-12dd-454a-ba04-4c0216804b9b",
        "artist_name": "James Paick",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/c/5c1439cc-12dd-454a-ba04-4c0216804b9b.jpg",
        "power": "0",
        "toughness": "0"
      },
      {
        "cardId": "card_precon_corpsejack_menace",
        "name": "Corpsejack Menace",
        "mana_cost": "{2}{B}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Fungus",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/2/9/29538ff4-e28f-44d9-af23-6796edd56268.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/9/29538ff4-e28f-44d9-af23-6796edd56268.jpg",
        "oracle_text": "If one or more +1/+1 counters would be put on a creature you control, twice that many +1/+1 counters are put on it instead.",
        "colors": [
          "B",
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_corpsejack_menace_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 374
        },
        "scryfall_card_id": "29538ff4-e28f-44d9-af23-6796edd56268",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/9/29538ff4-e28f-44d9-af23-6796edd56268.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_winding_constrictor",
        "name": "Winding Constrictor",
        "mana_cost": "{B}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Snake",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/0/107c8aa8-c8f8-4cbf-821b-bd2cb33354f0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/0/107c8aa8-c8f8-4cbf-821b-bd2cb33354f0.jpg",
        "oracle_text": "If one or more counters would be put on an artifact or creature you control, that many plus one of each of those kinds of counters are put on that permanent instead.\nIf you would get one or more counters, you get that many plus one of each of those kinds of counters instead.",
        "colors": [
          "B",
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_winding_constrictor_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 410
        },
        "scryfall_card_id": "107c8aa8-c8f8-4cbf-821b-bd2cb33354f0",
        "artist_name": "Izzy",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/0/107c8aa8-c8f8-4cbf-821b-bd2cb33354f0.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_chasm_skulker",
        "name": "Chasm Skulker",
        "mana_cost": "{2}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Squid Horror",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/1/3/13cf5b23-9427-4313-8af8-abf2f3800948.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/3/13cf5b23-9427-4313-8af8-abf2f3800948.jpg",
        "oracle_text": "Whenever you draw a card, put a +1/+1 counter on this creature.\nWhen this creature dies, create X 1/1 blue Squid creature tokens with islandwalk, where X is the number of +1/+1 counters on this creature. (They can't be blocked as long as defending player controls an Island.)",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_chasm_skulker_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 446
        },
        "scryfall_card_id": "13cf5b23-9427-4313-8af8-abf2f3800948",
        "artist_name": "Jack Wang",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/3/13cf5b23-9427-4313-8af8-abf2f3800948.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_evolution_sage",
        "name": "Evolution Sage",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Elf Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/d/1d58d08d-cd62-416d-8d8e-7d9c56d5c4da.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/d/1d58d08d-cd62-416d-8d8e-7d9c56d5c4da.jpg",
        "oracle_text": "Landfall — Whenever a land you control enters, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_evolution_sage_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 482
        },
        "scryfall_card_id": "1d58d08d-cd62-416d-8d8e-7d9c56d5c4da",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/d/1d58d08d-cd62-416d-8d8e-7d9c56d5c4da.jpg",
        "power": "3",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_flux_channeler",
        "name": "Flux Channeler",
        "mana_cost": "{2}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Human Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/2/6/26a679fa-cefc-4222-a12c-3ab886940956.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/6/26a679fa-cefc-4222-a12c-3ab886940956.jpg",
        "oracle_text": "Whenever you cast a noncreature spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_flux_channeler_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 518
        },
        "scryfall_card_id": "26a679fa-cefc-4222-a12c-3ab886940956",
        "artist_name": "Heonhwa",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/6/26a679fa-cefc-4222-a12c-3ab886940956.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_reyhan__last_of_the_abzan",
        "name": "Reyhan, Last of the Abzan",
        "mana_cost": "{1}{B}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Human Warrior",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 4.5,
        "image_url": "https://cards.scryfall.io/normal/front/8/a/8afad106-a49b-4910-959e-228c109ea983.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/a/8afad106-a49b-4910-959e-228c109ea983.jpg",
        "oracle_text": "Reyhan enters with three +1/+1 counters on it.\nWhenever a creature you control dies or is put into the command zone, if it had one or more +1/+1 counters on it, you may put that many +1/+1 counters on target creature.\nPartner (You can have two commanders if both have partner.)",
        "colors": [
          "B",
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_reyhan__last_of_the_abzan_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 554
        },
        "scryfall_card_id": "8afad106-a49b-4910-959e-228c109ea983",
        "artist_name": "Chris Rallis",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/a/8afad106-a49b-4910-959e-228c109ea983.jpg",
        "power": "0",
        "toughness": "0"
      },
      {
        "cardId": "card_precon_ishai__ojutai_dragonspeaker",
        "name": "Ishai, Ojutai Dragonspeaker",
        "mana_cost": "{2}{W}{U}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Bird Monk",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 3.8,
        "image_url": "https://cards.scryfall.io/normal/front/2/e/2e89ce6a-6bc9-427f-a8b2-c07a9fc3218f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/e/2e89ce6a-6bc9-427f-a8b2-c07a9fc3218f.jpg",
        "oracle_text": "Flying\nWhenever an opponent casts a spell, put a +1/+1 counter on Ishai.\nPartner (You can have two commanders if both have partner.)",
        "colors": [
          "U",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_ishai__ojutai_dragonspeaker_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 590
        },
        "scryfall_card_id": "2e89ce6a-6bc9-427f-a8b2-c07a9fc3218f",
        "artist_name": "Zack Stella",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/e/2e89ce6a-6bc9-427f-a8b2-c07a9fc3218f.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_deepglow_skate",
        "name": "Deepglow Skate",
        "mana_cost": "{4}{U}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Fish",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/0/f/0f7c787f-2134-4cfd-901f-d5e45e62de1e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/f/0f7c787f-2134-4cfd-901f-d5e45e62de1e.jpg",
        "oracle_text": "When this creature enters, double the number of each kind of counter on any number of target permanents.",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_deepglow_skate_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 626
        },
        "scryfall_card_id": "0f7c787f-2134-4cfd-901f-d5e45e62de1e",
        "artist_name": "Jason Kang",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/f/0f7c787f-2134-4cfd-901f-d5e45e62de1e.jpg",
        "power": "3",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_gyre_sage",
        "name": "Gyre Sage",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Elf Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/9/2/92559659-a02e-4765-861f-97e281d9a5ae.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/2/92559659-a02e-4765-861f-97e281d9a5ae.jpg",
        "oracle_text": "Evolve (Whenever a creature you control enters, if that creature has greater power or toughness than this creature, put a +1/+1 counter on this creature.)\n{T}: Add {G} for each +1/+1 counter on this creature.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_gyre_sage_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 662
        },
        "scryfall_card_id": "92559659-a02e-4765-861f-97e281d9a5ae",
        "artist_name": "Tyler Jacobson",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/2/92559659-a02e-4765-861f-97e281d9a5ae.jpg",
        "power": "1",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_incubation_druid",
        "name": "Incubation Druid",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Elf Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/f/cf10896d-77c4-41b8-9b8a-da65a3b1f32c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/f/cf10896d-77c4-41b8-9b8a-da65a3b1f32c.jpg",
        "oracle_text": "{T}: Add one mana of any type that a land you control could produce. If this creature has a +1/+1 counter on it, add three mana of that type instead.\n{3}{G}{G}: Adapt 3. (If this creature has no +1/+1 counters on it, put three +1/+1 counters on it.)",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_incubation_druid_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 698
        },
        "scryfall_card_id": "cf10896d-77c4-41b8-9b8a-da65a3b1f32c",
        "artist_name": "Daniel Ljunggren",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/f/cf10896d-77c4-41b8-9b8a-da65a3b1f32c.jpg",
        "power": "0",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_abzan_falconer",
        "name": "Abzan Falconer",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Human Soldier",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/2/1/21ee4f3c-dc94-4156-b0ed-60fe6310451a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/1/21ee4f3c-dc94-4156-b0ed-60fe6310451a.jpg",
        "oracle_text": "Outlast {W} ({W}, {T}: Put a +1/+1 counter on this creature. Outlast only as a sorcery.)\nEach creature you control with a +1/+1 counter on it has flying.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_abzan_falconer_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 734
        },
        "scryfall_card_id": "21ee4f3c-dc94-4156-b0ed-60fe6310451a",
        "artist_name": "Steven Belledin",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/1/21ee4f3c-dc94-4156-b0ed-60fe6310451a.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_elite_scaleguard",
        "name": "Elite Scaleguard",
        "mana_cost": "{4}{W}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Human Soldier",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/5/5/55ac3224-54af-4688-a015-6a447971544e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/5/55ac3224-54af-4688-a015-6a447971544e.jpg",
        "oracle_text": "When this creature enters, bolster 2. (Choose a creature with the least toughness among creatures you control and put two +1/+1 counters on it.)\nWhenever a creature you control with a +1/+1 counter on it attacks, tap target creature defending player controls.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_elite_scaleguard_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 770
        },
        "scryfall_card_id": "55ac3224-54af-4688-a015-6a447971544e",
        "artist_name": "Steve Prescott",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/5/55ac3224-54af-4688-a015-6a447971544e.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_thrummingbird",
        "name": "Thrummingbird",
        "mana_cost": "{1}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Phyrexian Bird Horror",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/8/2/822d6c89-884f-4600-9247-989b1daa240b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/2/822d6c89-884f-4600-9247-989b1daa240b.jpg",
        "oracle_text": "Flying\nWhenever this creature deals combat damage to a player, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_thrummingbird_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 806
        },
        "scryfall_card_id": "822d6c89-884f-4600-9247-989b1daa240b",
        "artist_name": "Efrem Palacios",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/2/822d6c89-884f-4600-9247-989b1daa240b.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_bloatfly_infestation",
        "name": "Blowfly Infestation",
        "mana_cost": "{2}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "uncommon",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/7/7/77e5dc0c-f4db-4540-b8d1-a07d7c96a374.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/7/77e5dc0c-f4db-4540-b8d1-a07d7c96a374.jpg",
        "oracle_text": "Whenever a creature dies, if it had a -1/-1 counter on it, put a -1/-1 counter on target creature.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bloatfly_infestation_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 842
        },
        "scryfall_card_id": "77e5dc0c-f4db-4540-b8d1-a07d7c96a374",
        "artist_name": "Caio Monteiro",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/7/77e5dc0c-f4db-4540-b8d1-a07d7c96a374.jpg"
      },
      {
        "cardId": "card_precon_herald_of_secret_streams",
        "name": "Herald of Secret Streams",
        "mana_cost": "{3}{U}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Merfolk Warrior",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 5.2,
        "image_url": "https://cards.scryfall.io/normal/front/d/1/d18870fa-624d-4291-a711-9743e504711f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/1/d18870fa-624d-4291-a711-9743e504711f.jpg",
        "oracle_text": "Creatures you control with +1/+1 counters on them can't be blocked.",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_herald_of_secret_streams_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 878
        },
        "scryfall_card_id": "d18870fa-624d-4291-a711-9743e504711f",
        "artist_name": "Sara Winters",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/1/d18870fa-624d-4291-a711-9743e504711f.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_armorcraft_judge",
        "name": "Armorcraft Judge",
        "mana_cost": "{3}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Elf Artificer",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/7/6/76b54854-c21f-47d3-99b2-72829fc66071.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/6/76b54854-c21f-47d3-99b2-72829fc66071.jpg",
        "oracle_text": "When this creature enters, draw a card for each creature you control with a +1/+1 counter on it.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_armorcraft_judge_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 914
        },
        "scryfall_card_id": "76b54854-c21f-47d3-99b2-72829fc66071",
        "artist_name": "David Palumbo",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/6/76b54854-c21f-47d3-99b2-72829fc66071.jpg",
        "power": "3",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_sunscorch_regent",
        "name": "Sunscorch Regent",
        "mana_cost": "{3}{W}{W}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Dragon",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/c/3/c3d2e638-f478-40b8-8c89-120746b7cefd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/3/c3d2e638-f478-40b8-8c89-120746b7cefd.jpg",
        "oracle_text": "Flying\nWhenever an opponent casts a spell, put a +1/+1 counter on this creature and you gain 1 life.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sunscorch_regent_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 950
        },
        "scryfall_card_id": "c3d2e638-f478-40b8-8c89-120746b7cefd",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/3/c3d2e638-f478-40b8-8c89-120746b7cefd.jpg",
        "power": "4",
        "toughness": "3"
      },
      {
        "cardId": "card_teferi_tr",
        "name": "Teferi, Time Raveler",
        "mana_cost": "{1}{W}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Planeswalker — Teferi",
        "main_types": [
          "Planeswalker"
        ],
        "rarity": "rare",
        "price_usd": 12,
        "image_url": "https://cards.scryfall.io/normal/front/1/e/1e155fa4-896a-4ba6-939e-03c7877ac47e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/e/1e155fa4-896a-4ba6-939e-03c7877ac47e.jpg",
        "oracle_text": "Each opponent can cast spells only any time they could cast a sorcery.\n[+1]: Until your next turn, you may cast sorcery spells as though they had flash.\n[−3]: Return up to one target artifact, creature, or enchantment to its owner's hand. Draw a card.",
        "colors": [
          "U",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_teferi_tr_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 86
        },
        "scryfall_card_id": "1e155fa4-896a-4ba6-939e-03c7877ac47e",
        "artist_name": "Chris Rallis",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/e/1e155fa4-896a-4ba6-939e-03c7877ac47e.jpg"
      },
      {
        "cardId": "card_stp",
        "name": "Swords to Plowshares",
        "mana_cost": "{W}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.85,
        "image_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "oracle_text": "Exile target creature. Its controller gains life equal to its power.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_stp_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 50
        },
        "scryfall_card_id": "e136f064-459a-49b1-a501-9b935db11e35",
        "artist_name": "Sam Wolfe Connelly",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg"
      },
      {
        "cardId": "card_counterspell",
        "name": "Counterspell",
        "mana_cost": "{U}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/7/7/7700d907-e212-4893-8c65-02c8906a803c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/7/7700d907-e212-4893-8c65-02c8906a803c.jpg",
        "oracle_text": "Counter target spell.",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_counterspell_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 86
        },
        "scryfall_card_id": "7700d907-e212-4893-8c65-02c8906a803c",
        "artist_name": "Dom!",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/7/7700d907-e212-4893-8c65-02c8906a803c.jpg"
      },
      {
        "cardId": "card_cyclonic_rift",
        "name": "Cyclonic Rift",
        "mana_cost": "{1}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 36,
        "image_url": "https://cards.scryfall.io/normal/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg",
        "oracle_text": "Return target nonland permanent you don't control to its owner's hand.\nOverload {6}{U} (You may cast this spell for its overload cost. If you do, change \"target\" in its text to \"each.\")",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_cyclonic_rift_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 122
        },
        "scryfall_card_id": "6a6c1a21-5fe1-4329-9df8-cbb854464b2a",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg"
      },
      {
        "cardId": "card_teferis_prot",
        "name": "Teferi's Protection",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 34,
        "image_url": "https://cards.scryfall.io/normal/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg",
        "oracle_text": "Until your next turn, your life total can't change and you gain protection from everything. All permanents you control phase out. (While they're phased out, they're treated as though they don't exist. They phase in before you untap during your untap step.)\nExile Teferi's Protection.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_teferis_prot_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 158
        },
        "scryfall_card_id": "b2baad7e-980b-4e4a-a1d1-3f6456b8baab",
        "artist_name": "Chase Stone",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg"
      },
      {
        "cardId": "card_precon_putrefy",
        "name": "Putrefy",
        "mana_cost": "{1}{B}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/2/3/236f46d9-276b-4418-a959-39b0963fc525.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/3/236f46d9-276b-4418-a959-39b0963fc525.jpg",
        "oracle_text": "Destroy target artifact or creature. It can't be regenerated.",
        "colors": [
          "B",
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_putrefy_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 194
        },
        "scryfall_card_id": "236f46d9-276b-4418-a959-39b0963fc525",
        "artist_name": "Richard Sardinha",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/3/236f46d9-276b-4418-a959-39b0963fc525.jpg"
      },
      {
        "cardId": "card_precon_mortify",
        "name": "Mortify",
        "mana_cost": "{1}{W}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/a/3/a36a42b0-8216-4c99-a85f-22a520f31fd4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/3/a36a42b0-8216-4c99-a85f-22a520f31fd4.jpg",
        "oracle_text": "Destroy target creature or enchantment.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_mortify_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 230
        },
        "scryfall_card_id": "a36a42b0-8216-4c99-a85f-22a520f31fd4",
        "artist_name": "Brian Snõddy",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/3/a36a42b0-8216-4c99-a85f-22a520f31fd4.jpg"
      },
      {
        "cardId": "card_precon_anguished_unmaking",
        "name": "Anguished Unmaking",
        "mana_cost": "{1}{W}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 3.5,
        "image_url": "https://cards.scryfall.io/normal/front/c/0/c03cc4a3-a526-4811-871e-290ae5bbe424.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/0/c03cc4a3-a526-4811-871e-290ae5bbe424.jpg",
        "oracle_text": "Exile target nonland permanent. You lose 3 life.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_anguished_unmaking_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 266
        },
        "scryfall_card_id": "c03cc4a3-a526-4811-871e-290ae5bbe424",
        "artist_name": "Arik Roper",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/0/c03cc4a3-a526-4811-871e-290ae5bbe424.jpg"
      },
      {
        "cardId": "card_precon_heroic_intervention",
        "name": "Heroic Intervention",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg",
        "oracle_text": "Permanents you control gain hexproof and indestructible until end of turn.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_heroic_intervention_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 302
        },
        "scryfall_card_id": "5fb701f6-bfad-4b43-9a0f-85496973d849",
        "artist_name": "Jack Kirby & Steve Ditko",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg"
      },
      {
        "cardId": "card_precon_inspiring_call",
        "name": "Inspiring Call",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/c/1cd3e09b-0eec-4f1e-b260-d4dc845dcf22.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/c/1cd3e09b-0eec-4f1e-b260-d4dc845dcf22.jpg",
        "oracle_text": "Draw a card for each creature you control with a +1/+1 counter on it. Those creatures gain indestructible until end of turn. (Damage and effects that say \"destroy\" don't destroy them.)",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_inspiring_call_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 338
        },
        "scryfall_card_id": "1cd3e09b-0eec-4f1e-b260-d4dc845dcf22",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/c/1cd3e09b-0eec-4f1e-b260-d4dc845dcf22.jpg"
      },
      {
        "cardId": "card_precon_fuel_for_the_cause",
        "name": "Fuel for the Cause",
        "mana_cost": "{2}{U}{U}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "common",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/4/1/4126e0e5-9b23-496f-8a09-7a35499f9a09.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/1/4126e0e5-9b23-496f-8a09-7a35499f9a09.jpg",
        "oracle_text": "Counter target spell, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_fuel_for_the_cause_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 374
        },
        "scryfall_card_id": "4126e0e5-9b23-496f-8a09-7a35499f9a09",
        "artist_name": "Steven Belledin",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/1/4126e0e5-9b23-496f-8a09-7a35499f9a09.jpg"
      },
      {
        "cardId": "card_precon_tear_asunder",
        "name": "Tear Asunder",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg",
        "oracle_text": "Kicker {1}{B} (You may pay an additional {1}{B} as you cast this spell.)\nExile target artifact or enchantment. If this spell was kicked, exile target nonland permanent instead.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_tear_asunder_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 410
        },
        "scryfall_card_id": "e408c673-4a1f-45db-827a-75c501e1b3d6",
        "artist_name": "Dave Kendall",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/4/e408c673-4a1f-45db-827a-75c501e1b3d6.jpg"
      },
      {
        "cardId": "card_precon_dramatist_s_puppet",
        "name": "Dramatist's Puppet",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Artifact Creature — Construct",
        "main_types": [
          "Artifact",
          "Creature"
        ],
        "rarity": "common",
        "price_usd": 0.2,
        "image_url": "https://cards.scryfall.io/normal/front/b/4/b490e065-b54a-4015-9768-d0e62f0e2e84.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/4/b490e065-b54a-4015-9768-d0e62f0e2e84.jpg",
        "oracle_text": "When this creature enters, for each kind of counter on target permanent, put another counter of that kind on it or remove one from it.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dramatist_s_puppet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 122
        },
        "scryfall_card_id": "b490e065-b54a-4015-9768-d0e62f0e2e84",
        "artist_name": "Livia Prima",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/4/b490e065-b54a-4015-9768-d0e62f0e2e84.jpg",
        "power": "2",
        "toughness": "4"
      },
      {
        "cardId": "card_wrath_of_god",
        "name": "Wrath of God",
        "mana_cost": "{2}{W}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 3.25,
        "image_url": "https://cards.scryfall.io/normal/front/1/0/10c5810f-83f6-43bf-8ece-047be42d7d58.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/0/10c5810f-83f6-43bf-8ece-047be42d7d58.jpg",
        "oracle_text": "Destroy all creatures. They can't be regenerated.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_wrath_of_god_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 446
        },
        "scryfall_card_id": "10c5810f-83f6-43bf-8ece-047be42d7d58",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/0/10c5810f-83f6-43bf-8ece-047be42d7d58.jpg"
      },
      {
        "cardId": "card_demonic_tutor",
        "name": "Demonic Tutor",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 38,
        "image_url": "https://cards.scryfall.io/normal/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg",
        "oracle_text": "Search your library for a card, put that card into your hand, then shuffle.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_demonic_tutor_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 482
        },
        "scryfall_card_id": "b7d77e0b-c918-4a16-94e2-e9f8cf709217",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg"
      },
      {
        "cardId": "card_precon_cultivate",
        "name": "Cultivate",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "oracle_text": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cultivate_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 518
        },
        "scryfall_card_id": "96701694-eeff-42de-b1c7-84420ba0c198",
        "artist_name": "Néstor Ossandón Leal",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg"
      },
      {
        "cardId": "card_precon_kodama_s_reach",
        "name": "Kodama's Reach",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery — Arcane",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "common",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg",
        "oracle_text": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kodama_s_reach_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 554
        },
        "scryfall_card_id": "b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg"
      },
      {
        "cardId": "card_precon_farseek",
        "name": "Farseek",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/3/7/37d275d1-5ec7-4168-af2c-16b4e08aef08.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/7/37d275d1-5ec7-4168-af2c-16b4e08aef08.jpg",
        "oracle_text": "Search your library for a Plains, Island, Swamp, or Mountain card, put it onto the battlefield tapped, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_farseek_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 590
        },
        "scryfall_card_id": "37d275d1-5ec7-4168-af2c-16b4e08aef08",
        "artist_name": "Flavio Greco Paglia",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/7/37d275d1-5ec7-4168-af2c-16b4e08aef08.jpg"
      },
      {
        "cardId": "card_precon_merciless_eviction",
        "name": "Merciless Eviction",
        "mana_cost": "{4}{W}{B}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/8/8/886542b7-55dc-4718-b4d9-fbde26260aad.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/8/886542b7-55dc-4718-b4d9-fbde26260aad.jpg",
        "oracle_text": "Choose one —\n• Exile all artifacts.\n• Exile all creatures.\n• Exile all enchantments.\n• Exile all planeswalkers.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_merciless_eviction_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 626
        },
        "scryfall_card_id": "886542b7-55dc-4718-b4d9-fbde26260aad",
        "artist_name": "Richard Wright",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/8/886542b7-55dc-4718-b4d9-fbde26260aad.jpg"
      },
      {
        "cardId": "card_precon_planewide_celebration",
        "name": "Planewide Celebration",
        "mana_cost": "{5}{G}{G}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/e/d/ed71c29a-a03a-401e-80f0-c8a08b902e71.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/d/ed71c29a-a03a-401e-80f0-c8a08b902e71.jpg",
        "oracle_text": "Choose four. You may choose the same mode more than once.\n• Create a 2/2 Citizen creature token that's all colors.\n• Return target permanent card from your graveyard to your hand.\n• Proliferate.\n• You gain 4 life.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_planewide_celebration_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 662
        },
        "scryfall_card_id": "ed71c29a-a03a-401e-80f0-c8a08b902e71",
        "artist_name": "Wisnu Tan",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/d/ed71c29a-a03a-401e-80f0-c8a08b902e71.jpg"
      },
      {
        "cardId": "card_precon_tezzeret_s_gambit",
        "name": "Tezzeret's Gambit",
        "mana_cost": "{3}{U/P}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "uncommon",
        "price_usd": 0.7,
        "image_url": "https://cards.scryfall.io/normal/front/2/9/29ad5bb3-927d-41d0-a000-3826ea117e52.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/9/29ad5bb3-927d-41d0-a000-3826ea117e52.jpg",
        "oracle_text": "({U/P} can be paid with either {U} or 2 life.)\nDraw two cards, then proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_tezzeret_s_gambit_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 698
        },
        "scryfall_card_id": "29ad5bb3-927d-41d0-a000-3826ea117e52",
        "artist_name": "Bryan Sola",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/9/29ad5bb3-927d-41d0-a000-3826ea117e52.jpg"
      },
      {
        "cardId": "card_sol_ring",
        "name": "Sol Ring",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "oracle_text": "{T}: Add {C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sol_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 158
        },
        "scryfall_card_id": "120e2b4b-afc7-4bf0-a09f-568e08f6bd8f",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg"
      },
      {
        "cardId": "card_the_one_ring",
        "name": "The One Ring",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 98,
        "image_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "oracle_text": "Indestructible\nWhen The One Ring enters, if you cast it, you gain protection from everything until your next turn.\nAt the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.\n{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_the_one_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 194
        },
        "scryfall_card_id": "93de9042-cc62-4ade-8d8d-68fdbc84bfae",
        "artist_name": "Veli Nyström",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg"
      },
      {
        "cardId": "card_precon_arcane_signet",
        "name": "Arcane Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_arcane_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 230
        },
        "scryfall_card_id": "7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg"
      },
      {
        "cardId": "card_precon_astral_cornucopia",
        "name": "Astral Cornucopia",
        "mana_cost": "{X}{X}{X}",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/4/e/4ea24f0f-7bda-459c-a962-bde22065d7cf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/e/4ea24f0f-7bda-459c-a962-bde22065d7cf.jpg",
        "oracle_text": "This artifact enters with X charge counters on it.\n{T}: Choose a color. Add one mana of that color for each charge counter on this artifact.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_astral_cornucopia_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 266
        },
        "scryfall_card_id": "4ea24f0f-7bda-459c-a962-bde22065d7cf",
        "artist_name": "Aleksi Briclot",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/e/4ea24f0f-7bda-459c-a962-bde22065d7cf.jpg"
      },
      {
        "cardId": "card_precon_commander_s_sphere",
        "name": "Commander's Sphere",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.\nSacrifice this artifact: Draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_commander_s_sphere_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 302
        },
        "scryfall_card_id": "33c43f38-aa5f-47ec-8f09-1e722a0df698",
        "artist_name": "Ryan Alexander Lee",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg"
      },
      {
        "cardId": "card_precon_fellwar_stone",
        "name": "Fellwar Stone",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/b/c/bc99f300-29c0-44e7-9560-7bbd1dda7556.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/c/bc99f300-29c0-44e7-9560-7bbd1dda7556.jpg",
        "oracle_text": "{T}: Add one mana of any color that a land an opponent controls could produce.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_fellwar_stone_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 338
        },
        "scryfall_card_id": "bc99f300-29c0-44e7-9560-7bbd1dda7556",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/c/bc99f300-29c0-44e7-9560-7bbd1dda7556.jpg"
      },
      {
        "cardId": "card_precon_contagion_engine",
        "name": "Contagion Engine",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/f/e/fe584bf8-cb71-42b5-b5c0-dea3fec79c9d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/e/fe584bf8-cb71-42b5-b5c0-dea3fec79c9d.jpg",
        "oracle_text": "When this artifact enters, put a -1/-1 counter on each creature target player controls.\n{4}, {T}: Proliferate twice. (Choose any number of permanents and/or players, then give each another counter of each kind already there. Then do it again.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_contagion_engine_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 374
        },
        "scryfall_card_id": "fe584bf8-cb71-42b5-b5c0-dea3fec79c9d",
        "artist_name": "Magnus Jansson",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/e/fe584bf8-cb71-42b5-b5c0-dea3fec79c9d.jpg"
      },
      {
        "cardId": "card_precon_contagion_clasp",
        "name": "Contagion Clasp",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/d/6d5b3a2a-123a-4044-bec6-d186bb2427a6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/d/6d5b3a2a-123a-4044-bec6-d186bb2427a6.jpg",
        "oracle_text": "When this artifact enters, put a -1/-1 counter on target creature.\n{4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_contagion_clasp_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 410
        },
        "scryfall_card_id": "6d5b3a2a-123a-4044-bec6-d186bb2427a6",
        "artist_name": "Franz Vohwinkel",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/d/6d5b3a2a-123a-4044-bec6-d186bb2427a6.jpg"
      },
      {
        "cardId": "card_precon_golgari_signet",
        "name": "Golgari Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/644e2650-d2d5-4cac-af86-80b2fe82fda7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/644e2650-d2d5-4cac-af86-80b2fe82fda7.jpg",
        "oracle_text": "{1}, {T}: Add {B}{G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_golgari_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 446
        },
        "scryfall_card_id": "644e2650-d2d5-4cac-af86-80b2fe82fda7",
        "artist_name": "Raoul Vitale",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/644e2650-d2d5-4cac-af86-80b2fe82fda7.jpg"
      },
      {
        "cardId": "card_precon_simic_signet",
        "name": "Simic Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/a/0/a0ba00d0-3030-4ad0-a342-3953e8dbddb9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/0/a0ba00d0-3030-4ad0-a342-3953e8dbddb9.jpg",
        "oracle_text": "{1}, {T}: Add {G}{U}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_simic_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 482
        },
        "scryfall_card_id": "a0ba00d0-3030-4ad0-a342-3953e8dbddb9",
        "artist_name": "Greg Hildebrandt",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/0/a0ba00d0-3030-4ad0-a342-3953e8dbddb9.jpg"
      },
      {
        "cardId": "card_rhystic_study",
        "name": "Rhystic Study",
        "mana_cost": "{2}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 39.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/7/473d37d1-1829-47d2-99d4-ed9916520c16.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/7/473d37d1-1829-47d2-99d4-ed9916520c16.jpg",
        "oracle_text": "Whenever an opponent casts a spell, you may draw a card unless that player pays {1}.",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_rhystic_study_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 518
        },
        "scryfall_card_id": "473d37d1-1829-47d2-99d4-ed9916520c16",
        "artist_name": "Paul Scott Canavan",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/7/473d37d1-1829-47d2-99d4-ed9916520c16.jpg"
      },
      {
        "cardId": "card_smothering_tithe",
        "name": "Smothering Tithe",
        "mana_cost": "{3}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 22,
        "image_url": "https://cards.scryfall.io/normal/front/2/4/24921817-36fe-4a2d-86e7-d3749bb8da32.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/4/24921817-36fe-4a2d-86e7-d3749bb8da32.jpg",
        "oracle_text": "Whenever an opponent draws a card, that player may pay {2}. If the player doesn't, you create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_smothering_tithe_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 554
        },
        "scryfall_card_id": "24921817-36fe-4a2d-86e7-d3749bb8da32",
        "artist_name": "Aurore Folny",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/4/24921817-36fe-4a2d-86e7-d3749bb8da32.jpg"
      },
      {
        "cardId": "card_precon_hardened_scales",
        "name": "Hardened Scales",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 2.5,
        "image_url": "https://cards.scryfall.io/normal/front/7/d/7dcdf1db-bfaf-4160-8003-1fa2e56b00dc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/d/7dcdf1db-bfaf-4160-8003-1fa2e56b00dc.jpg",
        "oracle_text": "If one or more +1/+1 counters would be put on a creature you control, that many plus one +1/+1 counters are put on it instead.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_hardened_scales_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 590
        },
        "scryfall_card_id": "7dcdf1db-bfaf-4160-8003-1fa2e56b00dc",
        "artist_name": "Mark Winters",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/d/7dcdf1db-bfaf-4160-8003-1fa2e56b00dc.jpg"
      },
      {
        "cardId": "card_precon_cathars__crusade",
        "name": "Cathars' Crusade",
        "mana_cost": "{3}{W}{W}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 7.8,
        "image_url": "https://cards.scryfall.io/normal/front/a/f/af1254a3-dc39-4365-ab53-c18d67cb0edf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/f/af1254a3-dc39-4365-ab53-c18d67cb0edf.jpg",
        "oracle_text": "Whenever a creature you control enters, put a +1/+1 counter on each creature you control.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cathars__crusade_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 626
        },
        "scryfall_card_id": "af1254a3-dc39-4365-ab53-c18d67cb0edf",
        "artist_name": "Karl Kopinski",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/f/af1254a3-dc39-4365-ab53-c18d67cb0edf.jpg"
      },
      {
        "cardId": "card_precon_inexorable_tide",
        "name": "Inexorable Tide",
        "mana_cost": "{3}{U}{U}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 4.1,
        "image_url": "https://cards.scryfall.io/normal/front/0/6/06a6a6c9-6ade-4095-bbe9-995806d946ed.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/6/06a6a6c9-6ade-4095-bbe9-995806d946ed.jpg",
        "oracle_text": "Whenever you cast a spell, proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_inexorable_tide_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 662
        },
        "scryfall_card_id": "06a6a6c9-6ade-4095-bbe9-995806d946ed",
        "artist_name": "Dave Kendall",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/6/06a6a6c9-6ade-4095-bbe9-995806d946ed.jpg"
      },
      {
        "cardId": "card_precon_bred_for_the_hunt",
        "name": "Bred for the Hunt",
        "mana_cost": "{1}{G}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/4/2/4258a536-2275-45e8-8833-e921ca15c5a7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/2/4258a536-2275-45e8-8833-e921ca15c5a7.jpg",
        "oracle_text": "Whenever a creature you control with a +1/+1 counter on it deals combat damage to a player, you may draw a card.",
        "colors": [
          "G",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bred_for_the_hunt_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 698
        },
        "scryfall_card_id": "4258a536-2275-45e8-8833-e921ca15c5a7",
        "artist_name": "Karl Kopinski",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/2/4258a536-2275-45e8-8833-e921ca15c5a7.jpg"
      },
      {
        "cardId": "card_command_tower",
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
        "image_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_command_tower_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 50
        },
        "scryfall_card_id": "bf5dafb0-4fb1-470d-85ce-88f3ae32340b",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg"
      },
      {
        "cardId": "card_precon_exotic_orchard",
        "name": "Exotic Orchard",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "oracle_text": "{T}: Add one mana of any color that a land an opponent controls could produce.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_exotic_orchard_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 86
        },
        "scryfall_card_id": "cc14b1ee-5def-42df-8ef6-0d91dba39e3a",
        "artist_name": "Steven Belledin",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg"
      },
      {
        "cardId": "card_precon_opulent_palace",
        "name": "Opulent Palace",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add {B}, {G}, or {U}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_opulent_palace_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 122
        },
        "scryfall_card_id": "f0001153-dbcb-44e5-99be-2c186c9b10b0",
        "artist_name": "Sergey Glushakov",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/0/f0001153-dbcb-44e5-99be-2c186c9b10b0.jpg"
      },
      {
        "cardId": "card_precon_sandsteppe_citadel",
        "name": "Sandsteppe Citadel",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/7/c/7ce265fa-1b23-4d03-8675-6c9447d31115.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/c/7ce265fa-1b23-4d03-8675-6c9447d31115.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add {W}, {B}, or {G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sandsteppe_citadel_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 158
        },
        "scryfall_card_id": "7ce265fa-1b23-4d03-8675-6c9447d31115",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/c/7ce265fa-1b23-4d03-8675-6c9447d31115.jpg"
      },
      {
        "cardId": "card_precon_seaside_citadel",
        "name": "Seaside Citadel",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4caf42fc-49b6-4322-a782-dfcfe7534b9e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4caf42fc-49b6-4322-a782-dfcfe7534b9e.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add {G}, {W}, or {U}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_seaside_citadel_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 194
        },
        "scryfall_card_id": "4caf42fc-49b6-4322-a782-dfcfe7534b9e",
        "artist_name": "Volkan Baǵa",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4caf42fc-49b6-4322-a782-dfcfe7534b9e.jpg"
      },
      {
        "cardId": "card_precon_arcane_sanctum",
        "name": "Arcane Sanctum",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/9/b/9bd8a354-27db-4bad-82d1-e77eff294111.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/b/9bd8a354-27db-4bad-82d1-e77eff294111.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add {W}, {U}, or {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_arcane_sanctum_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 230
        },
        "scryfall_card_id": "9bd8a354-27db-4bad-82d1-e77eff294111",
        "artist_name": "Anthony Francisco",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/b/9bd8a354-27db-4bad-82d1-e77eff294111.jpg"
      },
      {
        "cardId": "card_precon_overgrown_tomb",
        "name": "Overgrown Tomb",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Swamp Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 14,
        "image_url": "https://cards.scryfall.io/normal/front/b/9/b92ca85d-eede-4c7f-b491-f555da1c23eb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/9/b92ca85d-eede-4c7f-b491-f555da1c23eb.jpg",
        "oracle_text": "({T}: Add {B} or {G}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_overgrown_tomb_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 266
        },
        "scryfall_card_id": "b92ca85d-eede-4c7f-b491-f555da1c23eb",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/9/b92ca85d-eede-4c7f-b491-f555da1c23eb.jpg"
      },
      {
        "cardId": "card_precon_watery_grave",
        "name": "Watery Grave",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Island Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 16.5,
        "image_url": "https://cards.scryfall.io/normal/front/a/f/af6d2e24-9467-4aa6-8841-7716d051edf7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/f/af6d2e24-9467-4aa6-8841-7716d051edf7.jpg",
        "oracle_text": "({T}: Add {U} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_watery_grave_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 302
        },
        "scryfall_card_id": "af6d2e24-9467-4aa6-8841-7716d051edf7",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/f/af6d2e24-9467-4aa6-8841-7716d051edf7.jpg"
      },
      {
        "cardId": "card_precon_temple_garden",
        "name": "Temple Garden",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Forest Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 13,
        "image_url": "https://cards.scryfall.io/normal/front/b/1/b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/1/b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4.jpg",
        "oracle_text": "({T}: Add {G} or {W}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_temple_garden_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 338
        },
        "scryfall_card_id": "b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/1/b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4.jpg"
      },
      {
        "cardId": "card_precon_breeding_pool",
        "name": "Breeding Pool",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Forest Island",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 18,
        "image_url": "https://cards.scryfall.io/normal/front/0/4/045d22eb-b291-4bbe-b468-32bdf8b6eba6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/4/045d22eb-b291-4bbe-b468-32bdf8b6eba6.jpg",
        "oracle_text": "({T}: Add {G} or {U}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_breeding_pool_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 374
        },
        "scryfall_card_id": "045d22eb-b291-4bbe-b468-32bdf8b6eba6",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/4/045d22eb-b291-4bbe-b468-32bdf8b6eba6.jpg"
      },
      {
        "cardId": "card_precon_godless_shrine",
        "name": "Godless Shrine",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Plains Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 14.5,
        "image_url": "https://cards.scryfall.io/normal/front/d/b/db192c30-d28a-431c-ba46-1e3d9d3da3f4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/b/db192c30-d28a-431c-ba46-1e3d9d3da3f4.jpg",
        "oracle_text": "({T}: Add {W} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_godless_shrine_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 410
        },
        "scryfall_card_id": "db192c30-d28a-431c-ba46-1e3d9d3da3f4",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/b/db192c30-d28a-431c-ba46-1e3d9d3da3f4.jpg"
      },
      {
        "cardId": "card_precon_hallowed_fountain",
        "name": "Hallowed Fountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Plains Island",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 15,
        "image_url": "https://cards.scryfall.io/normal/front/3/e/3eef85b2-3e5f-45e1-b669-ad152e55fa6d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/e/3eef85b2-3e5f-45e1-b669-ad152e55fa6d.jpg",
        "oracle_text": "({T}: Add {W} or {U}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_hallowed_fountain_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 446
        },
        "scryfall_card_id": "3eef85b2-3e5f-45e1-b669-ad152e55fa6d",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/e/3eef85b2-3e5f-45e1-b669-ad152e55fa6d.jpg"
      },
      {
        "cardId": "card_precon_llanowar_wastes",
        "name": "Llanowar Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/6/1/610b7cd5-5532-45a9-acfe-24a818034d1c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/1/610b7cd5-5532-45a9-acfe-24a818034d1c.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {B} or {G}. This land deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_llanowar_wastes_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 482
        },
        "scryfall_card_id": "610b7cd5-5532-45a9-acfe-24a818034d1c",
        "artist_name": "Rob Alexander",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/1/610b7cd5-5532-45a9-acfe-24a818034d1c.jpg"
      },
      {
        "cardId": "card_precon_yavimaya_coast",
        "name": "Yavimaya Coast",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/1/7/177ee102-d981-4fc3-9f09-9dd07755f22c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/7/177ee102-d981-4fc3-9f09-9dd07755f22c.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {G} or {U}. This land deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_yavimaya_coast_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 518
        },
        "scryfall_card_id": "177ee102-d981-4fc3-9f09-9dd07755f22c",
        "artist_name": "Anthony S. Waters",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/7/177ee102-d981-4fc3-9f09-9dd07755f22c.jpg"
      },
      {
        "cardId": "card_precon_caves_of_koilos",
        "name": "Caves of Koilos",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.7,
        "image_url": "https://cards.scryfall.io/normal/front/6/8/68ed4c64-8998-4686-b5d4-e9735e0c1a76.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/8/68ed4c64-8998-4686-b5d4-e9735e0c1a76.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {W} or {B}. This land deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_caves_of_koilos_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 554
        },
        "scryfall_card_id": "68ed4c64-8998-4686-b5d4-e9735e0c1a76",
        "artist_name": "Jim Nelson",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/8/68ed4c64-8998-4686-b5d4-e9735e0c1a76.jpg"
      },
      {
        "cardId": "card_precon_karn_s_bastion",
        "name": "Karn's Bastion",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/7/6/760db1b6-bd2c-4aec-a033-95313c25c962.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/6/760db1b6-bd2c-4aec-a033-95313c25c962.jpg",
        "oracle_text": "{T}: Add {C}.\n{4}, {T}: Proliferate. (Choose any number of permanents and/or players, then give each another counter of each kind already there.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_karn_s_bastion_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 590
        },
        "scryfall_card_id": "760db1b6-bd2c-4aec-a033-95313c25c962",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/6/760db1b6-bd2c-4aec-a033-95313c25c962.jpg"
      },
      {
        "cardId": "card_precon_nesting_grounds",
        "name": "Nesting Grounds",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 4.8,
        "image_url": "https://cards.scryfall.io/normal/front/3/5/352b132b-7f97-46e3-8efd-238cb7f87b29.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/5/352b132b-7f97-46e3-8efd-238cb7f87b29.jpg",
        "oracle_text": "{T}: Add {C}.\n{1}, {T}: Move a counter from target permanent you control onto a second target permanent. Activate only as a sorcery.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_nesting_grounds_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 626
        },
        "scryfall_card_id": "352b132b-7f97-46e3-8efd-238cb7f87b29",
        "artist_name": "John Thacker",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/5/352b132b-7f97-46e3-8efd-238cb7f87b29.jpg"
      },
      {
        "cardId": "card_precon_path_of_ancestry",
        "name": "Path of Ancestry",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add one mana of any color in your commander's color identity. When that mana is spent to cast a creature spell that shares a creature type with your commander, scry 1. (Look at the top card of your library. You may put that card on the bottom.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_path_of_ancestry_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 662
        },
        "scryfall_card_id": "116ca4c6-394e-42d9-bbef-def35e7dbed5",
        "artist_name": "Andreas Rocha",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg"
      },
      {
        "cardId": "card_precon_reflecting_pool",
        "name": "Reflecting Pool",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 8,
        "image_url": "https://cards.scryfall.io/normal/front/6/b/6bf8da87-7b1a-476a-8696-5939a8cc6790.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/b/6bf8da87-7b1a-476a-8696-5939a8cc6790.jpg",
        "oracle_text": "{T}: Add one mana of any type that a land you control could produce.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_reflecting_pool_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 698
        },
        "scryfall_card_id": "6bf8da87-7b1a-476a-8696-5939a8cc6790",
        "artist_name": "Peter Mohrbacher",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/b/6bf8da87-7b1a-476a-8696-5939a8cc6790.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 734
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 770
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 806
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 842
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 878
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 914
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 950
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 986
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1022
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1058
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1094
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1130
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1166
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1202
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1238
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1274
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      }
    ],
    "piles": [
      {
        "id": "pile_commander",
        "title": "Commander Zone",
        "x": 40,
        "y": 50
      },
      {
        "id": "pile_creatures",
        "title": "Creatures",
        "x": 240,
        "y": 50
      },
      {
        "id": "pile_spells",
        "title": "Instants & Sorceries",
        "x": 480,
        "y": 50
      },
      {
        "id": "pile_permanents",
        "title": "Artifacts & Enchantments",
        "x": 720,
        "y": 50
      },
      {
        "id": "pile_lands",
        "title": "Mana Base",
        "x": 960,
        "y": 50
      }
    ],
    "totalCards": 100
  },
  {
    "id": "precon_nicol_bolas",
    "name": "Grixis Archenemy",
    "setName": "Archenemy: Nicol Bolas",
    "setCode": "E01",
    "releaseYear": 2017,
    "format": "Commander",
    "commanderName": "Nicol Bolas, Dragon-God",
    "commanderCardId": "card_nicol_bolas",
    "colors": [
      "U",
      "B",
      "R"
    ],
    "price_usd": 89,
    "coverArt": "https://cards.scryfall.io/art_crop/front/2/c/2c3d5102-c305-4461-8360-534aba0f5c02.jpg",
    "description": "Rule the battlefield as an elder dragon planeswalker with ruthless board sweeps, targeted discard, and dragon dominance.",
    "cards": [
      {
        "cardId": "card_nicol_bolas",
        "name": "Nicol Bolas, Dragon-God",
        "mana_cost": "{U}{B}{B}{B}{R}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Planeswalker — Bolas",
        "main_types": [
          "Planeswalker"
        ],
        "rarity": "mythic",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/2/c/2c3d5102-c305-4461-8360-534aba0f5c02.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/c/2c3d5102-c305-4461-8360-534aba0f5c02.jpg",
        "oracle_text": "Nicol Bolas has all loyalty abilities of all other planeswalkers on the battlefield.\n[+1]: You draw a card. Each opponent exiles a card from their hand or a permanent they control.\n[−3]: Destroy target creature or planeswalker.\n[−8]: Each opponent who doesn't control a legendary creature or planeswalker loses the game.",
        "colors": [
          "B",
          "R",
          "U"
        ],
        "count": 1,
        "isCommander": true,
        "isSideboard": false,
        "instanceId": "card_nicol_bolas_0",
        "pileId": "pile_commander",
        "position": {
          "x": 40,
          "y": 50
        },
        "scryfall_card_id": "2c3d5102-c305-4461-8360-534aba0f5c02",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/c/2c3d5102-c305-4461-8360-534aba0f5c02.jpg"
      },
      {
        "cardId": "card_ragavan",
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
        "image_url": "https://cards.scryfall.io/normal/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "oracle_text": "Whenever Ragavan deals combat damage to a player, create a Treasure token and exile the top card of that player's library. Until end of turn, you may cast that card.\nDash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_ragavan_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 50
        },
        "scryfall_card_id": "8d27e717-8bda-44dc-90b9-a6f7029c7b93",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "power": "2",
        "toughness": "1"
      },
      {
        "cardId": "card_sheoldred",
        "name": "Sheoldred, the Apocalypse",
        "mana_cost": "{2}{B}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Phyrexian Praetor",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 78,
        "image_url": "https://cards.scryfall.io/normal/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "oracle_text": "Deathtouch\nWhenever you draw a card, you gain 2 life.\nWhenever an opponent draws a card, they lose 2 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sheoldred_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 86
        },
        "scryfall_card_id": "c68629ff-72b3-40a2-b578-cddb6ddb4ccf",
        "artist_name": "Nicky Barkla",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "power": "4",
        "toughness": "5"
      },
      {
        "cardId": "card_drc",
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
        "image_url": "https://cards.scryfall.io/normal/front/c/7/c75cc38d-aee6-44ab-be69-26491fb9b808.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/7/c75cc38d-aee6-44ab-be69-26491fb9b808.jpg",
        "oracle_text": "Whenever you cast a noncreature spell, surveil 1. (Look at the top card of your library. You may put that card into your graveyard.)\nDelirium — As long as there are four or more card types among cards in your graveyard, this creature gets +2/+2, has flying, and attacks each combat if able.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_drc_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 122
        },
        "scryfall_card_id": "c75cc38d-aee6-44ab-be69-26491fb9b808",
        "artist_name": "Martina Fačková",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/7/c75cc38d-aee6-44ab-be69-26491fb9b808.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_baleful_strix",
        "name": "Baleful Strix",
        "mana_cost": "{U}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact Creature — Bird",
        "main_types": [
          "Artifact",
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 1.25,
        "image_url": "https://cards.scryfall.io/normal/front/0/6/06cb1bd6-73e0-4104-b344-4bc52d7dcedf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/6/06cb1bd6-73e0-4104-b344-4bc52d7dcedf.jpg",
        "oracle_text": "Flying, deathtouch\nWhen this creature enters, draw a card.",
        "colors": [
          "B",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_baleful_strix_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 50
        },
        "scryfall_card_id": "06cb1bd6-73e0-4104-b344-4bc52d7dcedf",
        "artist_name": "Nils Hamm",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/6/06cb1bd6-73e0-4104-b344-4bc52d7dcedf.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_nightveil_specter",
        "name": "Nightveil Specter",
        "mana_cost": "{U/B}{U/B}{U/B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Specter",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.65,
        "image_url": "https://cards.scryfall.io/normal/front/7/6/762e1528-52d7-46fc-a035-e2af6b4676b8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/6/762e1528-52d7-46fc-a035-e2af6b4676b8.jpg",
        "oracle_text": "Flying\nWhenever this creature deals combat damage to a player, that player exiles the top card of their library.\nYou may play lands and cast spells from among cards exiled with this creature.",
        "colors": [
          "B",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_nightveil_specter_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 158
        },
        "scryfall_card_id": "762e1528-52d7-46fc-a035-e2af6b4676b8",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/6/762e1528-52d7-46fc-a035-e2af6b4676b8.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_dualcaster_mage",
        "name": "Dualcaster Mage",
        "mana_cost": "{1}{R}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Human Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/a/7/a73faf18-3cc1-4136-91db-9f7273080ff4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/7/a73faf18-3cc1-4136-91db-9f7273080ff4.jpg",
        "oracle_text": "Flash\nWhen this creature enters, copy target instant or sorcery spell. You may choose new targets for the copy.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dualcaster_mage_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 194
        },
        "scryfall_card_id": "a73faf18-3cc1-4136-91db-9f7273080ff4",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/7/a73faf18-3cc1-4136-91db-9f7273080ff4.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_dragonlord_silumgar",
        "name": "Dragonlord Silumgar",
        "mana_cost": "{4}{U}{B}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — Elder Dragon",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 4.2,
        "image_url": "https://cards.scryfall.io/normal/front/9/e/9ee837b8-c280-4a5b-acdf-71247ab096f5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/e/9ee837b8-c280-4a5b-acdf-71247ab096f5.jpg",
        "oracle_text": "Flying, deathtouch\nWhen Dragonlord Silumgar enters, gain control of target creature or planeswalker for as long as you control Dragonlord Silumgar.",
        "colors": [
          "B",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dragonlord_silumgar_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 230
        },
        "scryfall_card_id": "9ee837b8-c280-4a5b-acdf-71247ab096f5",
        "artist_name": "Steven Belledin",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/e/9ee837b8-c280-4a5b-acdf-71247ab096f5.jpg",
        "power": "3",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_the_locust_god",
        "name": "The Locust God",
        "mana_cost": "{4}{U}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — God",
        "main_types": [
          "Creature"
        ],
        "rarity": "special",
        "price_usd": 3.5,
        "image_url": "https://cards.scryfall.io/normal/front/c/b/cba0603a-37aa-47b5-bfda-6be2c0138f03.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/b/cba0603a-37aa-47b5-bfda-6be2c0138f03.jpg",
        "oracle_text": "Flying\nWhenever you draw a card, create a 1/1 blue and red Insect creature token with flying and haste.\n{2}{U}{R}: Draw a card, then discard a card.\nWhen The Locust God dies, return it to its owner's hand at the beginning of the next end step.",
        "colors": [
          "R",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_the_locust_god_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 266
        },
        "scryfall_card_id": "cba0603a-37aa-47b5-bfda-6be2c0138f03",
        "artist_name": "Grzegorz Rutkowski",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/b/cba0603a-37aa-47b5-bfda-6be2c0138f03.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_the_scarab_god",
        "name": "The Scarab God",
        "mana_cost": "{3}{U}{B}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — God",
        "main_types": [
          "Creature"
        ],
        "rarity": "special",
        "price_usd": 12,
        "image_url": "https://cards.scryfall.io/normal/front/4/5/456b330e-5ff7-4192-bc6f-2f2b4654bee7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/5/456b330e-5ff7-4192-bc6f-2f2b4654bee7.jpg",
        "oracle_text": "At the beginning of your upkeep, each opponent loses X life and you scry X, where X is the number of Zombies you control.\n{2}{U}{B}: Exile target creature card from a graveyard. Create a token that's a copy of it, except it's a 4/4 black Zombie.\nWhen The Scarab God dies, return it to its owner's hand at the beginning of the next end step.",
        "colors": [
          "B",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_the_scarab_god_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 302
        },
        "scryfall_card_id": "456b330e-5ff7-4192-bc6f-2f2b4654bee7",
        "artist_name": "Grzegorz Rutkowski",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/5/456b330e-5ff7-4192-bc6f-2f2b4654bee7.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_sedris__the_traitor_king",
        "name": "Sedris, the Traitor King",
        "mana_cost": "{3}{U}{B}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — Zombie Warrior",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 2.1,
        "image_url": "https://cards.scryfall.io/normal/front/7/0/70206cff-9f54-4e27-982c-b0093a51d358.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/0/70206cff-9f54-4e27-982c-b0093a51d358.jpg",
        "oracle_text": "Each creature card in your graveyard has unearth {2}{B}. ({2}{B}: Return the card to the battlefield. The creature gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)",
        "colors": [
          "B",
          "R",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sedris__the_traitor_king_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 338
        },
        "scryfall_card_id": "70206cff-9f54-4e27-982c-b0093a51d358",
        "artist_name": "Paul Bonner",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/0/70206cff-9f54-4e27-982c-b0093a51d358.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_niv_mizzet__parun",
        "name": "Niv-Mizzet, Parun",
        "mana_cost": "{U}{U}{U}{R}{R}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — Dragon Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 2.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/f/6f3d2dc5-7b9d-4af6-9f3b-4de90fbf63c9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/f/6f3d2dc5-7b9d-4af6-9f3b-4de90fbf63c9.jpg",
        "oracle_text": "This spell can't be countered.\nFlying\nWhenever you draw a card, Niv-Mizzet deals 1 damage to any target.\nWhenever a player casts an instant or sorcery spell, you draw a card.",
        "colors": [
          "R",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_niv_mizzet__parun_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 374
        },
        "scryfall_card_id": "6f3d2dc5-7b9d-4af6-9f3b-4de90fbf63c9",
        "artist_name": "Svetlin Velinov",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/f/6f3d2dc5-7b9d-4af6-9f3b-4de90fbf63c9.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_crosis__the_purger",
        "name": "Crosis, the Purger",
        "mana_cost": "{3}{U}{B}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — Dragon",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/3/4/349e598a-aa12-44b7-b9de-067c9b85fcec.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/4/349e598a-aa12-44b7-b9de-067c9b85fcec.jpg",
        "oracle_text": "Flying\nWhenever Crosis deals combat damage to a player, you may pay {2}{B}. If you do, choose a color, then that player reveals their hand and discards all cards of that color.",
        "colors": [
          "B",
          "R",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_crosis__the_purger_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 410
        },
        "scryfall_card_id": "349e598a-aa12-44b7-b9de-067c9b85fcec",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/4/349e598a-aa12-44b7-b9de-067c9b85fcec.jpg",
        "power": "6",
        "toughness": "6"
      },
      {
        "cardId": "card_precon_notion_thief",
        "name": "Notion Thief",
        "mana_cost": "{2}{U}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Human Rogue",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.9,
        "image_url": "https://cards.scryfall.io/normal/front/7/2/728e660b-ad8b-49d2-a7e5-6588e496519b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/2/728e660b-ad8b-49d2-a7e5-6588e496519b.jpg",
        "oracle_text": "Flash\nIf an opponent would draw a card except the first one they draw in each of their draw steps, instead that player skips that draw and you draw a card.",
        "colors": [
          "B",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_notion_thief_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 446
        },
        "scryfall_card_id": "728e660b-ad8b-49d2-a7e5-6588e496519b",
        "artist_name": "Clint Cearley",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/2/728e660b-ad8b-49d2-a7e5-6588e496519b.jpg",
        "power": "3",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_grixis_slavedriver",
        "name": "Grixis Slavedriver",
        "mana_cost": "{5}{B}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Zombie Giant",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.2,
        "image_url": "https://cards.scryfall.io/normal/front/8/5/85e4851f-35aa-47c3-94b2-cdc166f9036f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/5/85e4851f-35aa-47c3-94b2-cdc166f9036f.jpg",
        "oracle_text": "When this creature leaves the battlefield, create a 2/2 black Zombie creature token.\nUnearth {3}{B} ({3}{B}: Return this card from your graveyard to the battlefield. It gains haste. Exile it at the beginning of the next end step or if it would leave the battlefield. Unearth only as a sorcery.)",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_grixis_slavedriver_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 482
        },
        "scryfall_card_id": "85e4851f-35aa-47c3-94b2-cdc166f9036f",
        "artist_name": "Dave Kendall",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/5/85e4851f-35aa-47c3-94b2-cdc166f9036f.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_solemn_simulacrum",
        "name": "Solemn Simulacrum",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Artifact Creature — Golem",
        "main_types": [
          "Artifact",
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dceabd88-d8e0-4e19-a625-e8c5b1a2a33a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dceabd88-d8e0-4e19-a625-e8c5b1a2a33a.jpg",
        "oracle_text": "When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.\nWhen this creature dies, you may draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_solemn_simulacrum_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 86
        },
        "scryfall_card_id": "dceabd88-d8e0-4e19-a625-e8c5b1a2a33a",
        "artist_name": "Randy Gallegos",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dceabd88-d8e0-4e19-a625-e8c5b1a2a33a.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_bloodghast",
        "name": "Bloodghast",
        "mana_cost": "{B}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Vampire Spirit",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 5,
        "image_url": "https://cards.scryfall.io/normal/front/8/7/87089d28-46a7-4247-a784-c34b9f822172.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/7/87089d28-46a7-4247-a784-c34b9f822172.jpg",
        "oracle_text": "This creature can't block.\nThis creature has haste as long as an opponent has 10 or less life.\nLandfall — Whenever a land you control enters, you may return this card from your graveyard to the battlefield.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bloodghast_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 518
        },
        "scryfall_card_id": "87089d28-46a7-4247-a784-c34b9f822172",
        "artist_name": "Dan Mumford",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/7/87089d28-46a7-4247-a784-c34b9f822172.jpg",
        "power": "2",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_hostage_taker",
        "name": "Hostage Taker",
        "mana_cost": "{2}{U}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Human Pirate",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/4/6/468f63f2-d783-43e4-9e33-3d9d81dd8642.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/6/468f63f2-d783-43e4-9e33-3d9d81dd8642.jpg",
        "oracle_text": "When this creature enters, exile another target creature or artifact until this creature leaves the battlefield. You may cast that card for as long as it remains exiled, and mana of any type can be spent to cast that spell.",
        "colors": [
          "B",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_hostage_taker_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 554
        },
        "scryfall_card_id": "468f63f2-d783-43e4-9e33-3d9d81dd8642",
        "artist_name": "Wayne Reynolds",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/6/468f63f2-d783-43e4-9e33-3d9d81dd8642.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_archfiend_of_depravity",
        "name": "Archfiend of Depravity",
        "mana_cost": "{3}{B}{B}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Demon",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 3.2,
        "image_url": "https://cards.scryfall.io/normal/front/0/e/0ec85db7-c8ec-4730-b692-c140977436aa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/e/0ec85db7-c8ec-4730-b692-c140977436aa.jpg",
        "oracle_text": "Flying\nAt the beginning of each opponent's end step, that player chooses up to two creatures they control, then sacrifices the rest.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_archfiend_of_depravity_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 590
        },
        "scryfall_card_id": "0ec85db7-c8ec-4730-b692-c140977436aa",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/e/0ec85db7-c8ec-4730-b692-c140977436aa.jpg",
        "power": "5",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_guttersnipe",
        "name": "Guttersnipe",
        "mana_cost": "{2}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Goblin Shaman",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/9/7/972c7f74-0694-42dc-9a6b-fce504e551d6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/7/972c7f74-0694-42dc-9a6b-fce504e551d6.jpg",
        "oracle_text": "Whenever you cast an instant or sorcery spell, this creature deals 2 damage to each opponent.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_guttersnipe_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 626
        },
        "scryfall_card_id": "972c7f74-0694-42dc-9a6b-fce504e551d6",
        "artist_name": "Steve Prescott",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/7/972c7f74-0694-42dc-9a6b-fce504e551d6.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_stormfist_crusader",
        "name": "Stormfist Crusader",
        "mana_cost": "{B}{R}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Human Knight",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/2/7/27425f2e-e0b2-489d-877d-8257d2026bfd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/7/27425f2e-e0b2-489d-877d-8257d2026bfd.jpg",
        "oracle_text": "Menace\nAt the beginning of your upkeep, each player draws a card and loses 1 life.",
        "colors": [
          "B",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_stormfist_crusader_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 662
        },
        "scryfall_card_id": "27425f2e-e0b2-489d-877d-8257d2026bfd",
        "artist_name": "Chris Rallis",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/7/27425f2e-e0b2-489d-877d-8257d2026bfd.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_rakdos__lord_of_riots",
        "name": "Rakdos, Lord of Riots",
        "mana_cost": "{B}{B}{R}{R}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Demon",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 2.9,
        "image_url": "https://cards.scryfall.io/normal/front/1/3/133829fd-4ba5-418c-b64e-7b7157ef1a4c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/3/133829fd-4ba5-418c-b64e-7b7157ef1a4c.jpg",
        "oracle_text": "You can't cast Rakdos unless an opponent lost life this turn.\nFlying, trample\nCreature spells you cast cost {1} less to cast for each 1 life your opponents have lost this turn.",
        "colors": [
          "B",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rakdos__lord_of_riots_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 698
        },
        "scryfall_card_id": "133829fd-4ba5-418c-b64e-7b7157ef1a4c",
        "artist_name": "Yigit Koroglu",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/3/133829fd-4ba5-418c-b64e-7b7157ef1a4c.jpg",
        "power": "6",
        "toughness": "6"
      },
      {
        "cardId": "card_precon_sire_of_insanity",
        "name": "Sire of Insanity",
        "mana_cost": "{4}{B}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Demon",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/3/6/3665cfb7-51b6-4083-8eae-fbd3fa6c3554.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/6/3665cfb7-51b6-4083-8eae-fbd3fa6c3554.jpg",
        "oracle_text": "At the beginning of each end step, each player discards their hand.",
        "colors": [
          "B",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sire_of_insanity_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 734
        },
        "scryfall_card_id": "3665cfb7-51b6-4083-8eae-fbd3fa6c3554",
        "artist_name": "Peter Mohrbacher",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/6/3665cfb7-51b6-4083-8eae-fbd3fa6c3554.jpg",
        "power": "6",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_cruel_ultimatum",
        "name": "Cruel Ultimatum",
        "mana_cost": "{U}{U}{B}{B}{B}{R}{R}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/5/3/539e00a6-6cb0-4960-8a45-52d70b575f5a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/3/539e00a6-6cb0-4960-8a45-52d70b575f5a.jpg",
        "oracle_text": "Target opponent sacrifices a creature of their choice, discards three cards, then loses 5 life. You return a creature card from your graveyard to your hand, draw three cards, then gain 5 life.",
        "colors": [
          "B",
          "R",
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cruel_ultimatum_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 50
        },
        "scryfall_card_id": "539e00a6-6cb0-4960-8a45-52d70b575f5a",
        "artist_name": "Michal Ivan",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/3/539e00a6-6cb0-4960-8a45-52d70b575f5a.jpg"
      },
      {
        "cardId": "card_thoughtseize",
        "name": "Thoughtseize",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "mythic",
        "price_usd": 16.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/e/5e85d5db-ced3-406d-90d2-e506a9332468.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/e/5e85d5db-ced3-406d-90d2-e506a9332468.jpg",
        "oracle_text": "Target player reveals their hand. You choose a nonland card from it. That player discards that card. You lose 2 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_thoughtseize_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 86
        },
        "scryfall_card_id": "5e85d5db-ced3-406d-90d2-e506a9332468",
        "artist_name": "William Tempest",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/e/5e85d5db-ced3-406d-90d2-e506a9332468.jpg"
      },
      {
        "cardId": "card_demonic_tutor",
        "name": "Demonic Tutor",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 38,
        "image_url": "https://cards.scryfall.io/normal/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg",
        "oracle_text": "Search your library for a card, put that card into your hand, then shuffle.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_demonic_tutor_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 122
        },
        "scryfall_card_id": "b7d77e0b-c918-4a16-94e2-e9f8cf709217",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg"
      },
      {
        "cardId": "card_lightning_bolt",
        "name": "Lightning Bolt",
        "mana_cost": "{R}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/6/e/6e8b2951-3c66-4042-add9-b2615951ba52.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/e/6e8b2951-3c66-4042-add9-b2615951ba52.jpg",
        "oracle_text": "Lightning Bolt deals 3 damage to any target.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_lightning_bolt_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 158
        },
        "scryfall_card_id": "6e8b2951-3c66-4042-add9-b2615951ba52",
        "artist_name": "Christopher Rush",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/e/6e8b2951-3c66-4042-add9-b2615951ba52.jpg"
      },
      {
        "cardId": "card_counterspell",
        "name": "Counterspell",
        "mana_cost": "{U}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/7/7/7700d907-e212-4893-8c65-02c8906a803c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/7/7700d907-e212-4893-8c65-02c8906a803c.jpg",
        "oracle_text": "Counter target spell.",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_counterspell_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 194
        },
        "scryfall_card_id": "7700d907-e212-4893-8c65-02c8906a803c",
        "artist_name": "Dom!",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/7/7700d907-e212-4893-8c65-02c8906a803c.jpg"
      },
      {
        "cardId": "card_brainstorm",
        "name": "Brainstorm",
        "mana_cost": "{U}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "common",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/7/2/72507835-d27b-48e3-a602-b5b6c876557f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/2/72507835-d27b-48e3-a602-b5b6c876557f.jpg",
        "oracle_text": "Draw three cards, then put two cards from your hand on top of your library in any order.",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_brainstorm_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 230
        },
        "scryfall_card_id": "72507835-d27b-48e3-a602-b5b6c876557f",
        "artist_name": "Christopher Rush",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/2/72507835-d27b-48e3-a602-b5b6c876557f.jpg"
      },
      {
        "cardId": "card_cyclonic_rift",
        "name": "Cyclonic Rift",
        "mana_cost": "{1}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 36,
        "image_url": "https://cards.scryfall.io/normal/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg",
        "oracle_text": "Return target nonland permanent you don't control to its owner's hand.\nOverload {6}{U} (You may cast this spell for its overload cost. If you do, change \"target\" in its text to \"each.\")",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_cyclonic_rift_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 266
        },
        "scryfall_card_id": "6a6c1a21-5fe1-4329-9df8-cbb854464b2a",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg"
      },
      {
        "cardId": "card_dark_rit",
        "name": "Dark Ritual",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 2.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/3/531e952f-6136-489e-b3c5-a533a4f9898f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/3/531e952f-6136-489e-b3c5-a533a4f9898f.jpg",
        "oracle_text": "Add {B}{B}{B}.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_dark_rit_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 302
        },
        "scryfall_card_id": "531e952f-6136-489e-b3c5-a533a4f9898f",
        "artist_name": "Mark Hyzer",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/3/531e952f-6136-489e-b3c5-a533a4f9898f.jpg"
      },
      {
        "cardId": "card_precon_terminate",
        "name": "Terminate",
        "mana_cost": "{B}{R}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 0.7,
        "image_url": "https://cards.scryfall.io/normal/front/b/7/b752cbd8-5f8b-4cd6-854d-69138be9fbdc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/7/b752cbd8-5f8b-4cd6-854d-69138be9fbdc.jpg",
        "oracle_text": "Destroy target creature. It can't be regenerated.",
        "colors": [
          "B",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_terminate_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 338
        },
        "scryfall_card_id": "b752cbd8-5f8b-4cd6-854d-69138be9fbdc",
        "artist_name": "DiTerlizzi",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/7/b752cbd8-5f8b-4cd6-854d-69138be9fbdc.jpg"
      },
      {
        "cardId": "card_precon_bedevil",
        "name": "Bedevil",
        "mana_cost": "{B}{B}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/2/4/2473bb43-4de4-402a-884b-42fd9fcadd7d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/4/2473bb43-4de4-402a-884b-42fd9fcadd7d.jpg",
        "oracle_text": "Destroy target artifact, creature, or planeswalker.",
        "colors": [
          "B",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bedevil_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 374
        },
        "scryfall_card_id": "2473bb43-4de4-402a-884b-42fd9fcadd7d",
        "artist_name": "Arik Roper",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/4/2473bb43-4de4-402a-884b-42fd9fcadd7d.jpg"
      },
      {
        "cardId": "card_precon_chaos_warp",
        "name": "Chaos Warp",
        "mana_cost": "{2}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.25,
        "image_url": "https://cards.scryfall.io/normal/front/f/6/f690eaac-11ce-4588-859e-5152b4b06b5b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/6/f690eaac-11ce-4588-859e-5152b4b06b5b.jpg",
        "oracle_text": "The owner of target permanent shuffles it into their library, then reveals the top card of their library. If it's a permanent card, they put it onto the battlefield.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_chaos_warp_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 410
        },
        "scryfall_card_id": "f690eaac-11ce-4588-859e-5152b4b06b5b",
        "artist_name": "Trevor Claxton",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/6/f690eaac-11ce-4588-859e-5152b4b06b5b.jpg"
      },
      {
        "cardId": "card_precon_kolaghan_s_command",
        "name": "Kolaghan's Command",
        "mana_cost": "{1}{B}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 4.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/5277892b-ed64-4e2f-a267-d31f3599729a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/5277892b-ed64-4e2f-a267-d31f3599729a.jpg",
        "oracle_text": "Choose two —\n• Return target creature card from your graveyard to your hand.\n• Target player discards a card.\n• Destroy target artifact.\n• Kolaghan's Command deals 2 damage to any target.",
        "colors": [
          "B",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kolaghan_s_command_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 446
        },
        "scryfall_card_id": "5277892b-ed64-4e2f-a267-d31f3599729a",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/5277892b-ed64-4e2f-a267-d31f3599729a.jpg"
      },
      {
        "cardId": "card_precon_blasphemous_act",
        "name": "Blasphemous Act",
        "mana_cost": "{8}{R}",
        "cmc": 9,
        "mana_value": 9,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 3.8,
        "image_url": "https://cards.scryfall.io/normal/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg",
        "oracle_text": "This spell costs {1} less to cast for each creature on the battlefield.\nBlasphemous Act deals 13 damage to each creature.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_blasphemous_act_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 482
        },
        "scryfall_card_id": "fc048207-502a-478c-9195-5e20382652af",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg"
      },
      {
        "cardId": "card_precon_torment_of_hailfire",
        "name": "Torment of Hailfire",
        "mana_cost": "{X}{B}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 18,
        "image_url": "https://cards.scryfall.io/normal/front/f/6/f69d77d1-5980-436c-bf48-790939b069aa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/6/f69d77d1-5980-436c-bf48-790939b069aa.jpg",
        "oracle_text": "Repeat the following process X times. Each opponent loses 3 life unless that player sacrifices a nonland permanent of their choice or discards a card.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_torment_of_hailfire_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 518
        },
        "scryfall_card_id": "f69d77d1-5980-436c-bf48-790939b069aa",
        "artist_name": "Grzegorz Rutkowski",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/6/f69d77d1-5980-436c-bf48-790939b069aa.jpg"
      },
      {
        "cardId": "card_precon_feed_the_swarm",
        "name": "Feed the Swarm",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "mythic",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/c/f/cf10e116-d1da-4570-be0e-c597a9e75d72.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/f/cf10e116-d1da-4570-be0e-c597a9e75d72.jpg",
        "oracle_text": "Destroy target creature or enchantment an opponent controls. You lose life equal to that permanent's mana value.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_feed_the_swarm_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 554
        },
        "scryfall_card_id": "cf10e116-d1da-4570-be0e-c597a9e75d72",
        "artist_name": "Ed Hannigan & Pablo Marcos",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/f/cf10e116-d1da-4570-be0e-c597a9e75d72.jpg"
      },
      {
        "cardId": "card_precon_dreadbore",
        "name": "Dreadbore",
        "mana_cost": "{B}{R}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/6/3/6390e641-0ecd-46ea-b6eb-f7e638d61cfd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/3/6390e641-0ecd-46ea-b6eb-f7e638d61cfd.jpg",
        "oracle_text": "Destroy target creature or planeswalker.",
        "colors": [
          "B",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dreadbore_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 590
        },
        "scryfall_card_id": "6390e641-0ecd-46ea-b6eb-f7e638d61cfd",
        "artist_name": "Wayne Reynolds",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/3/6390e641-0ecd-46ea-b6eb-f7e638d61cfd.jpg"
      },
      {
        "cardId": "card_sol_ring",
        "name": "Sol Ring",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "oracle_text": "{T}: Add {C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sol_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 122
        },
        "scryfall_card_id": "120e2b4b-afc7-4bf0-a09f-568e08f6bd8f",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg"
      },
      {
        "cardId": "card_the_one_ring",
        "name": "The One Ring",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 98,
        "image_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "oracle_text": "Indestructible\nWhen The One Ring enters, if you cast it, you gain protection from everything until your next turn.\nAt the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.\n{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_the_one_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 158
        },
        "scryfall_card_id": "93de9042-cc62-4ade-8d8d-68fdbc84bfae",
        "artist_name": "Veli Nyström",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg"
      },
      {
        "cardId": "card_precon_arcane_signet",
        "name": "Arcane Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_arcane_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 194
        },
        "scryfall_card_id": "7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg"
      },
      {
        "cardId": "card_precon_dimir_signet",
        "name": "Dimir Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/0/7/07095232-40ef-4ab3-86e3-847e5e9103df.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/7/07095232-40ef-4ab3-86e3-847e5e9103df.jpg",
        "oracle_text": "{1}, {T}: Add {U}{B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dimir_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 230
        },
        "scryfall_card_id": "07095232-40ef-4ab3-86e3-847e5e9103df",
        "artist_name": "Greg Hildebrandt",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/7/07095232-40ef-4ab3-86e3-847e5e9103df.jpg"
      },
      {
        "cardId": "card_precon_izzet_signet",
        "name": "Izzet Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/6/0/60b53d4e-56cb-4433-b8b5-5e67e5258dd5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/0/60b53d4e-56cb-4433-b8b5-5e67e5258dd5.jpg",
        "oracle_text": "{1}, {T}: Add {U}{R}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_izzet_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 266
        },
        "scryfall_card_id": "60b53d4e-56cb-4433-b8b5-5e67e5258dd5",
        "artist_name": "Raoul Vitale",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/0/60b53d4e-56cb-4433-b8b5-5e67e5258dd5.jpg"
      },
      {
        "cardId": "card_precon_rakdos_signet",
        "name": "Rakdos Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/a/f/afaf490c-70f4-4e9f-9cf5-176403215c31.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/f/afaf490c-70f4-4e9f-9cf5-176403215c31.jpg",
        "oracle_text": "{1}, {T}: Add {B}{R}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rakdos_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 302
        },
        "scryfall_card_id": "afaf490c-70f4-4e9f-9cf5-176403215c31",
        "artist_name": "Martina Pilcerova",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/f/afaf490c-70f4-4e9f-9cf5-176403215c31.jpg"
      },
      {
        "cardId": "card_precon_talisman_of_dominance",
        "name": "Talisman of Dominance",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/d/4/d46eb14b-bb67-48a7-822a-b49de6bd2e86.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/4/d46eb14b-bb67-48a7-822a-b49de6bd2e86.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {U} or {B}. This artifact deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_talisman_of_dominance_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 338
        },
        "scryfall_card_id": "d46eb14b-bb67-48a7-822a-b49de6bd2e86",
        "artist_name": "Mike Dringenberg",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/4/d46eb14b-bb67-48a7-822a-b49de6bd2e86.jpg"
      },
      {
        "cardId": "card_precon_talisman_of_indulgence",
        "name": "Talisman of Indulgence",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 1.6,
        "image_url": "https://cards.scryfall.io/normal/front/9/1/91c9ba12-cf68-4107-a2ec-7ed12d0e7016.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/1/91c9ba12-cf68-4107-a2ec-7ed12d0e7016.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {B} or {R}. This artifact deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_talisman_of_indulgence_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 374
        },
        "scryfall_card_id": "91c9ba12-cf68-4107-a2ec-7ed12d0e7016",
        "artist_name": "Mike Dringenberg",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/1/91c9ba12-cf68-4107-a2ec-7ed12d0e7016.jpg"
      },
      {
        "cardId": "card_precon_talisman_of_creativity",
        "name": "Talisman of Creativity",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 1.3,
        "image_url": "https://cards.scryfall.io/normal/front/2/4/248189cc-6177-43c1-9886-a4fa910b9353.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/4/248189cc-6177-43c1-9886-a4fa910b9353.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {U} or {R}. This artifact deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_talisman_of_creativity_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 410
        },
        "scryfall_card_id": "248189cc-6177-43c1-9886-a4fa910b9353",
        "artist_name": "Lindsey Look",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/4/248189cc-6177-43c1-9886-a4fa910b9353.jpg"
      },
      {
        "cardId": "card_blood_moon",
        "name": "Blood Moon",
        "mana_cost": "{2}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 14,
        "image_url": "https://cards.scryfall.io/normal/front/0/4/041591b9-8eae-4c47-97aa-bb0a59b3f6a4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/4/041591b9-8eae-4c47-97aa-bb0a59b3f6a4.jpg",
        "oracle_text": "Nonbasic lands are Mountains.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_blood_moon_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 446
        },
        "scryfall_card_id": "041591b9-8eae-4c47-97aa-bb0a59b3f6a4",
        "artist_name": "Tom Wänerstrand",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/4/041591b9-8eae-4c47-97aa-bb0a59b3f6a4.jpg"
      },
      {
        "cardId": "card_precon_waste_not",
        "name": "Waste Not",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 7.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/7/5737b4ac-1a0c-475c-bc0c-489bce302ff0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/7/5737b4ac-1a0c-475c-bc0c-489bce302ff0.jpg",
        "oracle_text": "Whenever an opponent discards a creature card, create a 2/2 black Zombie creature token.\nWhenever an opponent discards a land card, add {B}{B}.\nWhenever an opponent discards a noncreature, nonland card, draw a card.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_waste_not_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 482
        },
        "scryfall_card_id": "5737b4ac-1a0c-475c-bc0c-489bce302ff0",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/7/5737b4ac-1a0c-475c-bc0c-489bce302ff0.jpg"
      },
      {
        "cardId": "card_precon_megrim",
        "name": "Megrim",
        "mana_cost": "{2}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/e/1e5e400c-1319-4dbf-bbfb-c203c9289f62.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/e/1e5e400c-1319-4dbf-bbfb-c203c9289f62.jpg",
        "oracle_text": "Whenever an opponent discards a card, this enchantment deals 2 damage to that player.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_megrim_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 518
        },
        "scryfall_card_id": "1e5e400c-1319-4dbf-bbfb-c203c9289f62",
        "artist_name": "Nick Percival",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/e/1e5e400c-1319-4dbf-bbfb-c203c9289f62.jpg"
      },
      {
        "cardId": "card_command_tower",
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
        "image_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_command_tower_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 50
        },
        "scryfall_card_id": "bf5dafb0-4fb1-470d-85ce-88f3ae32340b",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg"
      },
      {
        "cardId": "card_scalding_tarn",
        "name": "Scalding Tarn",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 21,
        "image_url": "https://cards.scryfall.io/normal/front/5/a/5a985f59-2b4e-416d-8f11-46b9317199c5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/a/5a985f59-2b4e-416d-8f11-46b9317199c5.jpg",
        "oracle_text": "{T}, Pay 1 life, Sacrifice this land: Search your library for an Island or Mountain card, put it onto the battlefield, then shuffle.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_scalding_tarn_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 86
        },
        "scryfall_card_id": "5a985f59-2b4e-416d-8f11-46b9317199c5",
        "artist_name": "Ryan Yee",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/a/5a985f59-2b4e-416d-8f11-46b9317199c5.jpg"
      },
      {
        "cardId": "card_steam_vents",
        "name": "Steam Vents",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Island Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 17.5,
        "image_url": "https://cards.scryfall.io/normal/front/2/3/2349e6aa-5bbf-4250-a19a-321bd308ddcb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/3/2349e6aa-5bbf-4250-a19a-321bd308ddcb.jpg",
        "oracle_text": "({T}: Add {U} or {R}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_steam_vents_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 122
        },
        "scryfall_card_id": "2349e6aa-5bbf-4250-a19a-321bd308ddcb",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/3/2349e6aa-5bbf-4250-a19a-321bd308ddcb.jpg"
      },
      {
        "cardId": "card_precon_crumbling_necropolis",
        "name": "Crumbling Necropolis",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/4/7/478bc89c-ad53-41e8-9304-60837914c590.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/7/478bc89c-ad53-41e8-9304-60837914c590.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add {U}, {B}, or {R}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_crumbling_necropolis_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 158
        },
        "scryfall_card_id": "478bc89c-ad53-41e8-9304-60837914c590",
        "artist_name": "Volkan Baǵa",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/7/478bc89c-ad53-41e8-9304-60837914c590.jpg"
      },
      {
        "cardId": "card_precon_blood_crypt",
        "name": "Blood Crypt",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Swamp Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 15,
        "image_url": "https://cards.scryfall.io/normal/front/3/9/399f4d04-65ee-478d-9184-d33bb355e726.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/9/399f4d04-65ee-478d-9184-d33bb355e726.jpg",
        "oracle_text": "({T}: Add {B} or {R}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_blood_crypt_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 194
        },
        "scryfall_card_id": "399f4d04-65ee-478d-9184-d33bb355e726",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/9/399f4d04-65ee-478d-9184-d33bb355e726.jpg"
      },
      {
        "cardId": "card_precon_watery_grave",
        "name": "Watery Grave",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Island Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 16.5,
        "image_url": "https://cards.scryfall.io/normal/front/a/f/af6d2e24-9467-4aa6-8841-7716d051edf7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/f/af6d2e24-9467-4aa6-8841-7716d051edf7.jpg",
        "oracle_text": "({T}: Add {U} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_watery_grave_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 230
        },
        "scryfall_card_id": "af6d2e24-9467-4aa6-8841-7716d051edf7",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/f/af6d2e24-9467-4aa6-8841-7716d051edf7.jpg"
      },
      {
        "cardId": "card_precon_sulfur_falls",
        "name": "Sulfur Falls",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/2/b/2b20fa73-c6de-49c1-b3d0-6ebd543a00d0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/b/2b20fa73-c6de-49c1-b3d0-6ebd543a00d0.jpg",
        "oracle_text": "This land enters tapped unless you control an Island or a Mountain.\n{T}: Add {U} or {R}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sulfur_falls_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 266
        },
        "scryfall_card_id": "2b20fa73-c6de-49c1-b3d0-6ebd543a00d0",
        "artist_name": "Cliff Childs",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/b/2b20fa73-c6de-49c1-b3d0-6ebd543a00d0.jpg"
      },
      {
        "cardId": "card_precon_drowned_catacomb",
        "name": "Drowned Catacomb",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/4/a/4acb0f92-74be-40e8-b70e-61c4aaaeb47b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/a/4acb0f92-74be-40e8-b70e-61c4aaaeb47b.jpg",
        "oracle_text": "This land enters tapped unless you control an Island or a Swamp.\n{T}: Add {U} or {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_drowned_catacomb_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 302
        },
        "scryfall_card_id": "4acb0f92-74be-40e8-b70e-61c4aaaeb47b",
        "artist_name": "Jung Park",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/a/4acb0f92-74be-40e8-b70e-61c4aaaeb47b.jpg"
      },
      {
        "cardId": "card_precon_dragonskull_summit",
        "name": "Dragonskull Summit",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.3,
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b977c9f-1f2a-4b27-aba5-0ee9ebc422e2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b977c9f-1f2a-4b27-aba5-0ee9ebc422e2.jpg",
        "oracle_text": "This land enters tapped unless you control a Swamp or a Mountain.\n{T}: Add {B} or {R}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dragonskull_summit_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 338
        },
        "scryfall_card_id": "7b977c9f-1f2a-4b27-aba5-0ee9ebc422e2",
        "artist_name": "Jon Foster",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b977c9f-1f2a-4b27-aba5-0ee9ebc422e2.jpg"
      },
      {
        "cardId": "card_precon_exotic_orchard",
        "name": "Exotic Orchard",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "oracle_text": "{T}: Add one mana of any color that a land an opponent controls could produce.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_exotic_orchard_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 374
        },
        "scryfall_card_id": "cc14b1ee-5def-42df-8ef6-0d91dba39e3a",
        "artist_name": "Steven Belledin",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 410
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 446
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 482
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 518
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 554
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 590
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 626
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 662
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 698
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 734
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 770
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 806
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 842
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 878
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 914
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 950
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 986
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1022
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1058
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1094
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1130
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1166
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1202
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1238
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1274
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1310
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1346
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1382
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1418
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1454
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1490
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1526
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1562
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1598
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1634
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1670
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1706
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_13",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1742
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_14",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1778
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      }
    ],
    "piles": [
      {
        "id": "pile_commander",
        "title": "Commander Zone",
        "x": 40,
        "y": 50
      },
      {
        "id": "pile_creatures",
        "title": "Creatures",
        "x": 240,
        "y": 50
      },
      {
        "id": "pile_spells",
        "title": "Instants & Sorceries",
        "x": 480,
        "y": 50
      },
      {
        "id": "pile_permanents",
        "title": "Artifacts & Enchantments",
        "x": 720,
        "y": 50
      },
      {
        "id": "pile_lands",
        "title": "Mana Base",
        "x": 960,
        "y": 50
      }
    ],
    "totalCards": 100
  },
  {
    "id": "precon_velociramptor",
    "name": "Velociramptor",
    "setName": "The Lost Caverns of Ixalan",
    "setCode": "LCC",
    "releaseYear": 2023,
    "format": "Commander",
    "commanderName": "Pantlaza, Sun-Favored",
    "commanderCardId": "card_precon_pantlaza__sun_favored",
    "colors": [
      "R",
      "G",
      "W"
    ],
    "price_usd": 89.5,
    "coverArt": "https://cards.scryfall.io/art_crop/front/2/5/2524645e-b066-4351-885b-10faa8d819d7.jpg",
    "description": "Roar across Ixalan with a stampede of prehistoric apex predators, triggering Discover for free explosive spells whenever a Dinosaur enters.",
    "cards": [
      {
        "cardId": "card_precon_pantlaza__sun_favored",
        "name": "Pantlaza, Sun-Favored",
        "mana_cost": "{2}{R}{G}{W}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 14.5,
        "image_url": "https://cards.scryfall.io/normal/front/2/5/2524645e-b066-4351-885b-10faa8d819d7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/5/2524645e-b066-4351-885b-10faa8d819d7.jpg",
        "oracle_text": "Whenever Pantlaza or another Dinosaur you control enters, you may discover X, where X is that creature's toughness. Do this only once each turn. (Exile cards from the top of your library until you exile a nonland card with that mana value or less. Cast it without paying its mana cost or put it into your hand. Put the rest on the bottom in a random order.)",
        "colors": [
          "G",
          "R",
          "W"
        ],
        "count": 1,
        "isCommander": true,
        "isSideboard": false,
        "instanceId": "card_precon_pantlaza__sun_favored_0",
        "pileId": "pile_commander",
        "position": {
          "x": 40,
          "y": 50
        },
        "scryfall_card_id": "2524645e-b066-4351-885b-10faa8d819d7",
        "artist_name": "Sam Burley",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/5/2524645e-b066-4351-885b-10faa8d819d7.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_craterhoof",
        "name": "Craterhoof Behemoth",
        "mana_cost": "{5}{G}{G}{G}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Creature — Beast",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 35,
        "image_url": "https://cards.scryfall.io/normal/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "oracle_text": "Haste\nWhen this creature enters, creatures you control gain trample and get +X/+X until end of turn, where X is the number of creatures you control.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_craterhoof_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 50
        },
        "scryfall_card_id": "c34d66f5-e782-425c-9260-e8989a9cf50b",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_birds_of_par",
        "name": "Birds of Paradise",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Bird",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 6.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "oracle_text": "Flying\n{T}: Add one mana of any color.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_birds_of_par_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 86
        },
        "scryfall_card_id": "4c72e177-d95d-41df-91b3-4e489175b6aa",
        "artist_name": "Javier Charro",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "power": "0",
        "toughness": "1"
      },
      {
        "cardId": "card_ragavan",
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
        "image_url": "https://cards.scryfall.io/normal/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "oracle_text": "Whenever Ragavan deals combat damage to a player, create a Treasure token and exile the top card of that player's library. Until end of turn, you may cast that card.\nDash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_ragavan_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 122
        },
        "scryfall_card_id": "8d27e717-8bda-44dc-90b9-a6f7029c7b93",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "power": "2",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_ghalta__primal_hunger",
        "name": "Ghalta, Primal Hunger",
        "mana_cost": "{10}{G}{G}",
        "cmc": 12,
        "mana_value": 12,
        "type_line": "Legendary Creature — Elder Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 4.2,
        "image_url": "https://cards.scryfall.io/normal/front/b/7/b720a1bf-d4e5-4291-863d-b4a1c143dabb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/7/b720a1bf-d4e5-4291-863d-b4a1c143dabb.jpg",
        "oracle_text": "This spell costs {X} less to cast, where X is the total power of creatures you control.\nTrample (This creature can deal excess combat damage to the player or planeswalker it's attacking.)",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_ghalta__primal_hunger_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 158
        },
        "scryfall_card_id": "b720a1bf-d4e5-4291-863d-b4a1c143dabb",
        "artist_name": "Johann Bodin",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/7/b720a1bf-d4e5-4291-863d-b4a1c143dabb.jpg",
        "power": "12",
        "toughness": "12"
      },
      {
        "cardId": "card_precon_zacama__primal_calamity",
        "name": "Zacama, Primal Calamity",
        "mana_cost": "{6}{R}{G}{W}",
        "cmc": 9,
        "mana_value": 9,
        "type_line": "Legendary Creature — Elder Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 18,
        "image_url": "https://cards.scryfall.io/normal/front/e/5/e566f373-ba8e-4dbc-ab96-deb271979fcd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/5/e566f373-ba8e-4dbc-ab96-deb271979fcd.jpg",
        "oracle_text": "Reach, vigilance, trample\nWhen Zacama enters, if you cast it, untap all lands you control.\n{2}{R}: Zacama deals 3 damage to target creature.\n{2}{G}: Destroy target artifact or enchantment.\n{2}{W}: You gain 3 life.",
        "colors": [
          "G",
          "R",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_zacama__primal_calamity_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 194
        },
        "scryfall_card_id": "e566f373-ba8e-4dbc-ab96-deb271979fcd",
        "artist_name": "Yigit Koroglu",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/5/e566f373-ba8e-4dbc-ab96-deb271979fcd.jpg",
        "power": "9",
        "toughness": "9"
      },
      {
        "cardId": "card_precon_gishath__sun_s_avatar",
        "name": "Gishath, Sun's Avatar",
        "mana_cost": "{5}{R}{G}{W}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Legendary Creature — Dinosaur Avatar",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 12.5,
        "image_url": "https://cards.scryfall.io/normal/front/d/d/dd1e21f6-2314-469e-b80e-8678c960c09e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/d/dd1e21f6-2314-469e-b80e-8678c960c09e.jpg",
        "oracle_text": "Vigilance, trample, haste\nWhenever Gishath deals combat damage to a player, reveal that many cards from the top of your library. Put any number of Dinosaur creature cards from among them onto the battlefield and the rest on the bottom of your library in a random order.",
        "colors": [
          "G",
          "R",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_gishath__sun_s_avatar_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 230
        },
        "scryfall_card_id": "dd1e21f6-2314-469e-b80e-8678c960c09e",
        "artist_name": "Zack Stella",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/d/dd1e21f6-2314-469e-b80e-8678c960c09e.jpg",
        "power": "7",
        "toughness": "6"
      },
      {
        "cardId": "card_precon_etali__primal_storm",
        "name": "Etali, Primal Storm",
        "mana_cost": "{4}{R}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — Elder Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/c/6/c64a4f53-144c-400f-b7ec-eee913cb473b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/6/c64a4f53-144c-400f-b7ec-eee913cb473b.jpg",
        "oracle_text": "Whenever Etali attacks, exile the top card of each player's library, then you may cast any number of spells from among those cards without paying their mana costs.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_etali__primal_storm_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 266
        },
        "scryfall_card_id": "c64a4f53-144c-400f-b7ec-eee913cb473b",
        "artist_name": "Raymond Swanland",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/6/c64a4f53-144c-400f-b7ec-eee913cb473b.jpg",
        "power": "6",
        "toughness": "6"
      },
      {
        "cardId": "card_precon_ripjaw_raptor",
        "name": "Ripjaw Raptor",
        "mana_cost": "{2}{G}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/f/6/f678f9df-45fc-45ce-9c1b-69f70b632fb8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/6/f678f9df-45fc-45ce-9c1b-69f70b632fb8.jpg",
        "oracle_text": "Enrage — Whenever this creature is dealt damage, draw a card.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_ripjaw_raptor_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 302
        },
        "scryfall_card_id": "f678f9df-45fc-45ce-9c1b-69f70b632fb8",
        "artist_name": "Ryan Pancoast",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/6/f678f9df-45fc-45ce-9c1b-69f70b632fb8.jpg",
        "power": "4",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_regisaur_alpha",
        "name": "Regisaur Alpha",
        "mana_cost": "{3}{R}{G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc2eec06-261c-4cb3-bd8e-23aaf07db47d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc2eec06-261c-4cb3-bd8e-23aaf07db47d.jpg",
        "oracle_text": "Other Dinosaurs you control have haste.\nWhen this creature enters, create a 3/3 green Dinosaur creature token with trample.",
        "colors": [
          "G",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_regisaur_alpha_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 338
        },
        "scryfall_card_id": "dc2eec06-261c-4cb3-bd8e-23aaf07db47d",
        "artist_name": "Jonathan Kuo",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc2eec06-261c-4cb3-bd8e-23aaf07db47d.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_apex_altisaur",
        "name": "Apex Altisaur",
        "mana_cost": "{7}{G}{G}",
        "cmc": 9,
        "mana_value": 9,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 6.8,
        "image_url": "https://cards.scryfall.io/normal/front/5/f/5f8b022e-3e7a-40e6-99a0-53e5adbdafc5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/f/5f8b022e-3e7a-40e6-99a0-53e5adbdafc5.jpg",
        "oracle_text": "When this creature enters, it fights up to one target creature you don't control.\nEnrage — Whenever this creature is dealt damage, it fights up to one target creature you don't control.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_apex_altisaur_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 374
        },
        "scryfall_card_id": "5f8b022e-3e7a-40e6-99a0-53e5adbdafc5",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/f/5f8b022e-3e7a-40e6-99a0-53e5adbdafc5.jpg",
        "power": "10",
        "toughness": "10"
      },
      {
        "cardId": "card_precon_topiary_stomper",
        "name": "Topiary Stomper",
        "mana_cost": "{1}{G}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Plant Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 2.1,
        "image_url": "https://cards.scryfall.io/normal/front/a/2/a2b05aee-1d09-48c1-b766-d5e9e9c71796.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/2/a2b05aee-1d09-48c1-b766-d5e9e9c71796.jpg",
        "oracle_text": "Vigilance (Attacking doesn't cause this creature to tap.)\nWhen this creature enters, search your library for a basic land card, put it onto the battlefield tapped, then shuffle.\nThis creature can't attack or block unless you control seven or more lands.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_topiary_stomper_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 410
        },
        "scryfall_card_id": "a2b05aee-1d09-48c1-b766-d5e9e9c71796",
        "artist_name": "Robin Olausson",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/2/a2b05aee-1d09-48c1-b766-d5e9e9c71796.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_ranging_raptors",
        "name": "Ranging Raptors",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/0/8/08df7e63-65d6-4e42-8699-7510453d3100.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/8/08df7e63-65d6-4e42-8699-7510453d3100.jpg",
        "oracle_text": "Enrage — Whenever this creature is dealt damage, you may search your library for a basic land card, put it onto the battlefield tapped, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_ranging_raptors_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 446
        },
        "scryfall_card_id": "08df7e63-65d6-4e42-8699-7510453d3100",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/8/08df7e63-65d6-4e42-8699-7510453d3100.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_kinjalli_s_sunwing",
        "name": "Kinjalli's Sunwing",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.9,
        "image_url": "https://cards.scryfall.io/normal/front/b/8/b8a73273-64ac-4c90-a889-741db2fb06f3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/8/b8a73273-64ac-4c90-a889-741db2fb06f3.jpg",
        "oracle_text": "Flying\nCreatures your opponents control enter tapped.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kinjalli_s_sunwing_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 482
        },
        "scryfall_card_id": "b8a73273-64ac-4c90-a889-741db2fb06f3",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/8/b8a73273-64ac-4c90-a889-741db2fb06f3.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_otepec_huntmaster",
        "name": "Otepec Huntmaster",
        "mana_cost": "{1}{R}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Human Shaman",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/0/0/00a87f71-8dbe-44e1-b69b-a03f6ab62055.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/0/00a87f71-8dbe-44e1-b69b-a03f6ab62055.jpg",
        "oracle_text": "Dinosaur spells you cast cost {1} less to cast.\n{T}: Target Dinosaur gains haste until end of turn.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_otepec_huntmaster_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 518
        },
        "scryfall_card_id": "00a87f71-8dbe-44e1-b69b-a03f6ab62055",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/0/00a87f71-8dbe-44e1-b69b-a03f6ab62055.jpg",
        "power": "1",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_kinjalli_s_caller",
        "name": "Kinjalli's Sunwing",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/b/8/b8a73273-64ac-4c90-a889-741db2fb06f3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/8/b8a73273-64ac-4c90-a889-741db2fb06f3.jpg",
        "oracle_text": "Flying\nCreatures your opponents control enter tapped.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kinjalli_s_caller_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 554
        },
        "scryfall_card_id": "b8a73273-64ac-4c90-a889-741db2fb06f3",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/8/b8a73273-64ac-4c90-a889-741db2fb06f3.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_drover_of_the_mighty",
        "name": "Drover of the Mighty",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Human Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/0/1/013360b3-c335-46c0-abe3-b7e3760f62c9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/1/013360b3-c335-46c0-abe3-b7e3760f62c9.jpg",
        "oracle_text": "This creature gets +2/+2 as long as you control a Dinosaur.\n{T}: Add one mana of any color.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_drover_of_the_mighty_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 590
        },
        "scryfall_card_id": "013360b3-c335-46c0-abe3-b7e3760f62c9",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/1/013360b3-c335-46c0-abe3-b7e3760f62c9.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_quartzwood_crasher",
        "name": "Quartzwood Crasher",
        "mana_cost": "{2}{R}{R}{G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Dinosaur Beast",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/c/8/c8e4c609-19c9-433b-a852-7999e375ee4f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/8/c8e4c609-19c9-433b-a852-7999e375ee4f.jpg",
        "oracle_text": "Trample\nWhenever one or more creatures you control with trample deal combat damage to a player, create an X/X green Dinosaur Beast creature token with trample, where X is the amount of damage those creatures dealt to that player.",
        "colors": [
          "G",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_quartzwood_crasher_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 626
        },
        "scryfall_card_id": "c8e4c609-19c9-433b-a852-7999e375ee4f",
        "artist_name": "Antonio José Manzanedo",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/8/c8e4c609-19c9-433b-a852-7999e375ee4f.jpg",
        "power": "6",
        "toughness": "6"
      },
      {
        "cardId": "card_precon_wayward_swordtooth",
        "name": "Wayward Swordtooth",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 3.2,
        "image_url": "https://cards.scryfall.io/normal/front/1/d/1d98486a-bfbe-4144-b65c-c2e8e8e5a3ca.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/d/1d98486a-bfbe-4144-b65c-c2e8e8e5a3ca.jpg",
        "oracle_text": "Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)\nYou may play an additional land on each of your turns.\nThis creature can't attack or block unless you have the city's blessing.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wayward_swordtooth_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 662
        },
        "scryfall_card_id": "1d98486a-bfbe-4144-b65c-c2e8e8e5a3ca",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/d/1d98486a-bfbe-4144-b65c-c2e8e8e5a3ca.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_marauding_raptor",
        "name": "Marauding Raptor",
        "mana_cost": "{1}{R}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.7,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/64e4d2ee-e5e5-48e6-a7b8-9045dc8b10a7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/64e4d2ee-e5e5-48e6-a7b8-9045dc8b10a7.jpg",
        "oracle_text": "Creature spells you cast cost {1} less to cast.\nWhenever another creature you control enters, this creature deals 2 damage to it. If a Dinosaur is dealt damage this way, this creature gets +2/+0 until end of turn.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_marauding_raptor_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 698
        },
        "scryfall_card_id": "64e4d2ee-e5e5-48e6-a7b8-9045dc8b10a7",
        "artist_name": "Bayard Wu",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/64e4d2ee-e5e5-48e6-a7b8-9045dc8b10a7.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_bellowing_aegisaur",
        "name": "Bellowing Aegisaur",
        "mana_cost": "{5}{W}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/d/4/d468cfcc-7d53-4439-bfec-2c6c3fea2616.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/4/d468cfcc-7d53-4439-bfec-2c6c3fea2616.jpg",
        "oracle_text": "Enrage — Whenever this creature is dealt damage, put a +1/+1 counter on each other creature you control.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bellowing_aegisaur_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 734
        },
        "scryfall_card_id": "d468cfcc-7d53-4439-bfec-2c6c3fea2616",
        "artist_name": "Craig J Spearing",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/4/d468cfcc-7d53-4439-bfec-2c6c3fea2616.jpg",
        "power": "3",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_thrashing_brontodon",
        "name": "Thrashing Brontodon",
        "mana_cost": "{1}{G}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Dinosaur",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/d/3/d3a45c57-9dc5-418b-99f3-b770a94eea47.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/3/d3a45c57-9dc5-418b-99f3-b770a94eea47.jpg",
        "oracle_text": "{1}, Sacrifice this creature: Destroy target artifact or enchantment.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_thrashing_brontodon_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 770
        },
        "scryfall_card_id": "d3a45c57-9dc5-418b-99f3-b770a94eea47",
        "artist_name": "Jakub Kasper",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/3/d3a45c57-9dc5-418b-99f3-b770a94eea47.jpg",
        "power": "3",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_verdant_sun_s_avatar",
        "name": "Verdant Sun's Avatar",
        "mana_cost": "{5}{G}{G}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Creature — Dinosaur Avatar",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/f/8/f8fd0e28-2bb4-4529-bbfb-1d70a419a91b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/8/f8fd0e28-2bb4-4529-bbfb-1d70a419a91b.jpg",
        "oracle_text": "Whenever this creature or another creature you control enters, you gain life equal to that creature's toughness.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_verdant_sun_s_avatar_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 806
        },
        "scryfall_card_id": "f8fd0e28-2bb4-4529-bbfb-1d70a419a91b",
        "artist_name": "Izzy",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/8/f8fd0e28-2bb4-4529-bbfb-1d70a419a91b.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_wakening_sun_s_avatar",
        "name": "Wakening Sun's Avatar",
        "mana_cost": "{5}{W}{W}{W}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Creature — Dinosaur Avatar",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 3.1,
        "image_url": "https://cards.scryfall.io/normal/front/1/b/1becd3c5-c6cf-42ce-963f-aa91061c66d0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/b/1becd3c5-c6cf-42ce-963f-aa91061c66d0.jpg",
        "oracle_text": "When this creature enters, if you cast it from your hand, destroy all non-Dinosaur creatures.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wakening_sun_s_avatar_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 842
        },
        "scryfall_card_id": "1becd3c5-c6cf-42ce-963f-aa91061c66d0",
        "artist_name": "Tyler Jacobson",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/b/1becd3c5-c6cf-42ce-963f-aa91061c66d0.jpg",
        "power": "7",
        "toughness": "7"
      },
      {
        "cardId": "card_stp",
        "name": "Swords to Plowshares",
        "mana_cost": "{W}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.85,
        "image_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "oracle_text": "Exile target creature. Its controller gains life equal to its power.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_stp_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 50
        },
        "scryfall_card_id": "e136f064-459a-49b1-a501-9b935db11e35",
        "artist_name": "Sam Wolfe Connelly",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg"
      },
      {
        "cardId": "card_teferis_prot",
        "name": "Teferi's Protection",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 34,
        "image_url": "https://cards.scryfall.io/normal/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg",
        "oracle_text": "Until your next turn, your life total can't change and you gain protection from everything. All permanents you control phase out. (While they're phased out, they're treated as though they don't exist. They phase in before you untap during your untap step.)\nExile Teferi's Protection.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_teferis_prot_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 86
        },
        "scryfall_card_id": "b2baad7e-980b-4e4a-a1d1-3f6456b8baab",
        "artist_name": "Chase Stone",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg"
      },
      {
        "cardId": "card_precon_path_to_exile",
        "name": "Path to Exile",
        "mana_cost": "{W}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/2/0/20298a61-2739-4254-b102-51a2a74b5ddc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/0/20298a61-2739-4254-b102-51a2a74b5ddc.jpg",
        "oracle_text": "Exile target creature. Its controller may search their library for a basic land card, put that card onto the battlefield tapped, then shuffle.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_path_to_exile_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 122
        },
        "scryfall_card_id": "20298a61-2739-4254-b102-51a2a74b5ddc",
        "artist_name": "Chris Seaman",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/0/20298a61-2739-4254-b102-51a2a74b5ddc.jpg"
      },
      {
        "cardId": "card_precon_beast_within",
        "name": "Beast Within",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/4/4/44e63c67-f7ae-4481-a27d-648fd4e98560.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/4/44e63c67-f7ae-4481-a27d-648fd4e98560.jpg",
        "oracle_text": "Destroy target permanent. Its controller creates a 3/3 green Beast creature token.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_beast_within_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 158
        },
        "scryfall_card_id": "44e63c67-f7ae-4481-a27d-648fd4e98560",
        "artist_name": "Dave Allsop",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/4/44e63c67-f7ae-4481-a27d-648fd4e98560.jpg"
      },
      {
        "cardId": "card_precon_generous_gift",
        "name": "Generous Gift",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/4/7/47f44d5a-f3d6-4a9a-8bd3-b17a88565c51.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/7/47f44d5a-f3d6-4a9a-8bd3-b17a88565c51.jpg",
        "oracle_text": "Destroy target permanent. Its controller creates a 3/3 green Elephant creature token.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_generous_gift_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 194
        },
        "scryfall_card_id": "47f44d5a-f3d6-4a9a-8bd3-b17a88565c51",
        "artist_name": "Kev Walker",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/7/47f44d5a-f3d6-4a9a-8bd3-b17a88565c51.jpg"
      },
      {
        "cardId": "card_precon_boros_charm",
        "name": "Boros Charm",
        "mana_cost": "{R}{W}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 2.4,
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4cf1419c-11fa-46a1-89e0-11b14ec40fa7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4cf1419c-11fa-46a1-89e0-11b14ec40fa7.jpg",
        "oracle_text": "Choose one —\n• Boros Charm deals 4 damage to target player or planeswalker.\n• Permanents you control gain indestructible until end of turn.\n• Target creature gains double strike until end of turn.",
        "colors": [
          "R",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_boros_charm_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 230
        },
        "scryfall_card_id": "4cf1419c-11fa-46a1-89e0-11b14ec40fa7",
        "artist_name": "Zoltan Boros",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4cf1419c-11fa-46a1-89e0-11b14ec40fa7.jpg"
      },
      {
        "cardId": "card_precon_heroic_intervention",
        "name": "Heroic Intervention",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg",
        "oracle_text": "Permanents you control gain hexproof and indestructible until end of turn.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_heroic_intervention_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 266
        },
        "scryfall_card_id": "5fb701f6-bfad-4b43-9a0f-85496973d849",
        "artist_name": "Jack Kirby & Steve Ditko",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg"
      },
      {
        "cardId": "card_precon_return_of_the_wildspeaker",
        "name": "Return of the Wildspeaker",
        "mana_cost": "{4}{G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.6,
        "image_url": "https://cards.scryfall.io/normal/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg",
        "oracle_text": "Choose one —\n• Draw cards equal to the greatest power among non-Human creatures you control.\n• Non-Human creatures you control get +3/+3 until end of turn.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_return_of_the_wildspeaker_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 302
        },
        "scryfall_card_id": "2fa1dac5-51ba-403e-b48b-d2c0d23a8146",
        "artist_name": "Chris Rallis",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/f/2fa1dac5-51ba-403e-b48b-d2c0d23a8146.jpg"
      },
      {
        "cardId": "card_precon_cultivate",
        "name": "Cultivate",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "oracle_text": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cultivate_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 338
        },
        "scryfall_card_id": "96701694-eeff-42de-b1c7-84420ba0c198",
        "artist_name": "Néstor Ossandón Leal",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg"
      },
      {
        "cardId": "card_precon_kodama_s_reach",
        "name": "Kodama's Reach",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery — Arcane",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "common",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg",
        "oracle_text": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kodama_s_reach_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 374
        },
        "scryfall_card_id": "b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg"
      },
      {
        "cardId": "card_precon_farseek",
        "name": "Farseek",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/3/7/37d275d1-5ec7-4168-af2c-16b4e08aef08.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/7/37d275d1-5ec7-4168-af2c-16b4e08aef08.jpg",
        "oracle_text": "Search your library for a Plains, Island, Swamp, or Mountain card, put it onto the battlefield tapped, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_farseek_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 410
        },
        "scryfall_card_id": "37d275d1-5ec7-4168-af2c-16b4e08aef08",
        "artist_name": "Flavio Greco Paglia",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/7/37d275d1-5ec7-4168-af2c-16b4e08aef08.jpg"
      },
      {
        "cardId": "card_precon_rishkar_s_expertise",
        "name": "Rishkar's Expertise",
        "mana_cost": "{4}{G}{G}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 3.2,
        "image_url": "https://cards.scryfall.io/normal/front/9/5/9542c2ea-5ac9-400a-80f8-3486695f024e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/5/9542c2ea-5ac9-400a-80f8-3486695f024e.jpg",
        "oracle_text": "Draw cards equal to the greatest power among creatures you control.\nYou may cast a spell with mana value 5 or less from your hand without paying its mana cost.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rishkar_s_expertise_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 446
        },
        "scryfall_card_id": "9542c2ea-5ac9-400a-80f8-3486695f024e",
        "artist_name": "Magali Villeneuve",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/5/9542c2ea-5ac9-400a-80f8-3486695f024e.jpg"
      },
      {
        "cardId": "card_precon_blasphemous_act",
        "name": "Blasphemous Act",
        "mana_cost": "{8}{R}",
        "cmc": 9,
        "mana_value": 9,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 3.8,
        "image_url": "https://cards.scryfall.io/normal/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg",
        "oracle_text": "This spell costs {1} less to cast for each creature on the battlefield.\nBlasphemous Act deals 13 damage to each creature.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_blasphemous_act_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 482
        },
        "scryfall_card_id": "fc048207-502a-478c-9195-5e20382652af",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg"
      },
      {
        "cardId": "card_precon_chandra_s_ignition",
        "name": "Chandra's Ignition",
        "mana_cost": "{3}{R}{R}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 6.5,
        "image_url": "https://cards.scryfall.io/normal/front/7/d/7d4c90de-49aa-43ed-a18a-f7f96268e5eb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/d/7d4c90de-49aa-43ed-a18a-f7f96268e5eb.jpg",
        "oracle_text": "Target creature you control deals damage equal to its power to each other creature and each opponent.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_chandra_s_ignition_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 518
        },
        "scryfall_card_id": "7d4c90de-49aa-43ed-a18a-f7f96268e5eb",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/d/7d4c90de-49aa-43ed-a18a-f7f96268e5eb.jpg"
      },
      {
        "cardId": "card_sol_ring",
        "name": "Sol Ring",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "oracle_text": "{T}: Add {C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sol_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 50
        },
        "scryfall_card_id": "120e2b4b-afc7-4bf0-a09f-568e08f6bd8f",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg"
      },
      {
        "cardId": "card_precon_arcane_signet",
        "name": "Arcane Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_arcane_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 86
        },
        "scryfall_card_id": "7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg"
      },
      {
        "cardId": "card_precon_commander_s_sphere",
        "name": "Commander's Sphere",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.\nSacrifice this artifact: Draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_commander_s_sphere_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 122
        },
        "scryfall_card_id": "33c43f38-aa5f-47ec-8f09-1e722a0df698",
        "artist_name": "Ryan Alexander Lee",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg"
      },
      {
        "cardId": "card_precon_lifecrafter_s_bestiary",
        "name": "Lifecrafter's Bestiary",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/8/e/8e10b721-7fb8-4d4b-b1ad-f9eef6e02250.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/e/8e10b721-7fb8-4d4b-b1ad-f9eef6e02250.jpg",
        "oracle_text": "At the beginning of your upkeep, scry 1.\nWhenever you cast a creature spell, you may pay {G}. If you do, draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_lifecrafter_s_bestiary_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 158
        },
        "scryfall_card_id": "8e10b721-7fb8-4d4b-b1ad-f9eef6e02250",
        "artist_name": "Izzy",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/e/8e10b721-7fb8-4d4b-b1ad-f9eef6e02250.jpg"
      },
      {
        "cardId": "card_precon_herald_s_horn",
        "name": "Herald's Horn",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 4.5,
        "image_url": "https://cards.scryfall.io/normal/front/f/1/f1817508-e2bd-440e-98e2-f4282b40d713.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/1/f1817508-e2bd-440e-98e2-f4282b40d713.jpg",
        "oracle_text": "As this artifact enters, choose a creature type.\nCreature spells you cast of the chosen type cost {1} less to cast.\nAt the beginning of your upkeep, look at the top card of your library. If it's a creature card of the chosen type, you may reveal it and put it into your hand.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_herald_s_horn_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 194
        },
        "scryfall_card_id": "f1817508-e2bd-440e-98e2-f4282b40d713",
        "artist_name": "TSWCK",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/1/f1817508-e2bd-440e-98e2-f4282b40d713.jpg"
      },
      {
        "cardId": "card_precon_urza_s_incubator",
        "name": "Urza's Incubator",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 22,
        "image_url": "https://cards.scryfall.io/normal/front/9/4/94e10277-a935-4c78-b45f-52ab5ea0f95c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/4/94e10277-a935-4c78-b45f-52ab5ea0f95c.jpg",
        "oracle_text": "As this artifact enters, choose a creature type.\nCreature spells of the chosen type cost {2} less to cast.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_urza_s_incubator_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 230
        },
        "scryfall_card_id": "94e10277-a935-4c78-b45f-52ab5ea0f95c",
        "artist_name": "Pete Venters",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/4/94e10277-a935-4c78-b45f-52ab5ea0f95c.jpg"
      },
      {
        "cardId": "card_precon_rhythm_of_the_wild",
        "name": "Rhythm of the Wild",
        "mana_cost": "{1}{R}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "mythic",
        "price_usd": 3.2,
        "image_url": "https://cards.scryfall.io/normal/front/e/7/e7843a8a-a8d8-4236-a05d-287fad0a74b1.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/7/e7843a8a-a8d8-4236-a05d-287fad0a74b1.jpg",
        "oracle_text": "Creature spells you control can't be countered.\nNontoken creatures you control have riot. (They enter with your choice of a +1/+1 counter or haste.)",
        "colors": [
          "G",
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rhythm_of_the_wild_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 266
        },
        "scryfall_card_id": "e7843a8a-a8d8-4236-a05d-287fad0a74b1",
        "artist_name": "Steve Bissette & Jim Lawson",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/7/e7843a8a-a8d8-4236-a05d-287fad0a74b1.jpg"
      },
      {
        "cardId": "card_precon_elemental_bond",
        "name": "Elemental Bond",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "uncommon",
        "price_usd": 4.2,
        "image_url": "https://cards.scryfall.io/normal/front/7/1/7170ad9e-f43d-46e2-a9dd-97be31099c02.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/1/7170ad9e-f43d-46e2-a9dd-97be31099c02.jpg",
        "oracle_text": "Whenever a creature you control with power 3 or greater enters, draw a card.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_elemental_bond_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 302
        },
        "scryfall_card_id": "7170ad9e-f43d-46e2-a9dd-97be31099c02",
        "artist_name": "David Gaillet",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/1/7170ad9e-f43d-46e2-a9dd-97be31099c02.jpg"
      },
      {
        "cardId": "card_precon_garruk_s_uprising",
        "name": "Garruk's Uprising",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "uncommon",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/b/5/b58c4033-f764-42f6-966f-b7202a2babbf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/5/b58c4033-f764-42f6-966f-b7202a2babbf.jpg",
        "oracle_text": "When this enchantment enters, if you control a creature with power 4 or greater, draw a card.\nCreatures you control have trample. (Each of those creatures can deal excess combat damage to the player or planeswalker it's attacking.)\nWhenever a creature you control with power 4 or greater enters, draw a card.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_garruk_s_uprising_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 338
        },
        "scryfall_card_id": "b58c4033-f764-42f6-966f-b7202a2babbf",
        "artist_name": "Wisnu Tan",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/5/b58c4033-f764-42f6-966f-b7202a2babbf.jpg"
      },
      {
        "cardId": "card_precon_mirari_s_wake",
        "name": "Mirari's Wake",
        "mana_cost": "{3}{G}{W}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 7.5,
        "image_url": "https://cards.scryfall.io/normal/front/0/e/0e18504b-33f7-4cdc-916e-858cf804d8b2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/e/0e18504b-33f7-4cdc-916e-858cf804d8b2.jpg",
        "oracle_text": "Creatures you control get +1/+1.\nWhenever you tap a land for mana, add one mana of any type that land produced.",
        "colors": [
          "G",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_mirari_s_wake_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 374
        },
        "scryfall_card_id": "0e18504b-33f7-4cdc-916e-858cf804d8b2",
        "artist_name": "Volkan Baǵa",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/e/0e18504b-33f7-4cdc-916e-858cf804d8b2.jpg"
      },
      {
        "cardId": "card_command_tower",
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
        "image_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_command_tower_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 50
        },
        "scryfall_card_id": "bf5dafb0-4fb1-470d-85ce-88f3ae32340b",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg"
      },
      {
        "cardId": "card_precon_jungle_shrine",
        "name": "Jungle Shrine",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/5/e/5ef1aaec-b506-4126-b230-23c199372f81.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/e/5ef1aaec-b506-4126-b230-23c199372f81.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add {R}, {G}, or {W}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_jungle_shrine_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 86
        },
        "scryfall_card_id": "5ef1aaec-b506-4126-b230-23c199372f81",
        "artist_name": "Wayne Reynolds",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/e/5ef1aaec-b506-4126-b230-23c199372f81.jpg"
      },
      {
        "cardId": "card_precon_stomping_ground",
        "name": "Stomping Ground",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Mountain Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 13.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14.jpg",
        "oracle_text": "({T}: Add {R} or {G}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_stomping_ground_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 122
        },
        "scryfall_card_id": "4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14.jpg"
      },
      {
        "cardId": "card_precon_temple_garden",
        "name": "Temple Garden",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Forest Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 13,
        "image_url": "https://cards.scryfall.io/normal/front/b/1/b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/1/b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4.jpg",
        "oracle_text": "({T}: Add {G} or {W}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_temple_garden_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 158
        },
        "scryfall_card_id": "b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/1/b1c846f3-142d-43f0-aa9a-8fd5fbd5ada4.jpg"
      },
      {
        "cardId": "card_precon_sacred_foundry",
        "name": "Sacred Foundry",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Mountain Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 14.5,
        "image_url": "https://cards.scryfall.io/normal/front/3/3/33c519df-c6b1-4e32-92bc-8a67ae5cbaab.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/3/33c519df-c6b1-4e32-92bc-8a67ae5cbaab.jpg",
        "oracle_text": "({T}: Add {R} or {W}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sacred_foundry_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 194
        },
        "scryfall_card_id": "33c519df-c6b1-4e32-92bc-8a67ae5cbaab",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/3/33c519df-c6b1-4e32-92bc-8a67ae5cbaab.jpg"
      },
      {
        "cardId": "card_precon_exotic_orchard",
        "name": "Exotic Orchard",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "oracle_text": "{T}: Add one mana of any color that a land an opponent controls could produce.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_exotic_orchard_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 230
        },
        "scryfall_card_id": "cc14b1ee-5def-42df-8ef6-0d91dba39e3a",
        "artist_name": "Steven Belledin",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg"
      },
      {
        "cardId": "card_precon_cinder_glade",
        "name": "Cinder Glade",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Mountain Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/b/1b5d2e9c-dd93-49ae-9a03-77c13c5ec298.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/b/1b5d2e9c-dd93-49ae-9a03-77c13c5ec298.jpg",
        "oracle_text": "({T}: Add {R} or {G}.)\nThis land enters tapped unless you control two or more basic lands.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cinder_glade_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 266
        },
        "scryfall_card_id": "1b5d2e9c-dd93-49ae-9a03-77c13c5ec298",
        "artist_name": "Titus Lunter",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/b/1b5d2e9c-dd93-49ae-9a03-77c13c5ec298.jpg"
      },
      {
        "cardId": "card_precon_canopy_vista",
        "name": "Canopy Vista",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Forest Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/3/1/3125bf61-f1b8-4b97-96bc-2d2a3a32adbd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/1/3125bf61-f1b8-4b97-96bc-2d2a3a32adbd.jpg",
        "oracle_text": "({T}: Add {G} or {W}.)\nThis land enters tapped unless you control two or more basic lands.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_canopy_vista_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 302
        },
        "scryfall_card_id": "3125bf61-f1b8-4b97-96bc-2d2a3a32adbd",
        "artist_name": "Titus Lunter",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/1/3125bf61-f1b8-4b97-96bc-2d2a3a32adbd.jpg"
      },
      {
        "cardId": "card_precon_rootbound_crag",
        "name": "Rootbound Crag",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/5/d/5dfbf5cb-ce19-4124-9dad-522809487faa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/d/5dfbf5cb-ce19-4124-9dad-522809487faa.jpg",
        "oracle_text": "This land enters tapped unless you control a Mountain or a Forest.\n{T}: Add {R} or {G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rootbound_crag_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 338
        },
        "scryfall_card_id": "5dfbf5cb-ce19-4124-9dad-522809487faa",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/d/5dfbf5cb-ce19-4124-9dad-522809487faa.jpg"
      },
      {
        "cardId": "card_precon_sunpetal_grove",
        "name": "Sunpetal Grove",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.3,
        "image_url": "https://cards.scryfall.io/normal/front/9/f/9f4e8ead-8c82-4258-bc59-551f7a74e042.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/f/9f4e8ead-8c82-4258-bc59-551f7a74e042.jpg",
        "oracle_text": "This land enters tapped unless you control a Forest or a Plains.\n{T}: Add {G} or {W}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sunpetal_grove_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 374
        },
        "scryfall_card_id": "9f4e8ead-8c82-4258-bc59-551f7a74e042",
        "artist_name": "Jason Chan",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/f/9f4e8ead-8c82-4258-bc59-551f7a74e042.jpg"
      },
      {
        "cardId": "card_precon_clifftop_retreat",
        "name": "Clifftop Retreat",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/c/d/cd112d5c-102f-45a6-b26c-f80cc97d4df2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/d/cd112d5c-102f-45a6-b26c-f80cc97d4df2.jpg",
        "oracle_text": "This land enters tapped unless you control a Mountain or a Plains.\n{T}: Add {R} or {W}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_clifftop_retreat_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 410
        },
        "scryfall_card_id": "cd112d5c-102f-45a6-b26c-f80cc97d4df2",
        "artist_name": "Christine Choi",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/d/cd112d5c-102f-45a6-b26c-f80cc97d4df2.jpg"
      },
      {
        "cardId": "card_precon_path_of_ancestry",
        "name": "Path of Ancestry",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add one mana of any color in your commander's color identity. When that mana is spent to cast a creature spell that shares a creature type with your commander, scry 1. (Look at the top card of your library. You may put that card on the bottom.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_path_of_ancestry_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 446
        },
        "scryfall_card_id": "116ca4c6-394e-42d9-bbef-def35e7dbed5",
        "artist_name": "Andreas Rocha",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg"
      },
      {
        "cardId": "card_precon_rogue_s_passage",
        "name": "Rogue's Passage",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/9/f/9f7675e6-bde2-4490-9f7a-809f3f49d6fd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/f/9f7675e6-bde2-4490-9f7a-809f3f49d6fd.jpg",
        "oracle_text": "{T}: Add {C}.\n{4}, {T}: Target creature can't be blocked this turn.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rogue_s_passage_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 482
        },
        "scryfall_card_id": "9f7675e6-bde2-4490-9f7a-809f3f49d6fd",
        "artist_name": "Christine Choi",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/f/9f7675e6-bde2-4490-9f7a-809f3f49d6fd.jpg"
      },
      {
        "cardId": "card_precon_kessig_wolf_run",
        "name": "Kessig Wolf Run",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/4/a/4a8447fe-7368-470a-911a-1083ec6cc831.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/a/4a8447fe-7368-470a-911a-1083ec6cc831.jpg",
        "oracle_text": "{T}: Add {C}.\n{X}{R}{G}, {T}: Target creature gets +X/+0 and gains trample until end of turn.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kessig_wolf_run_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 518
        },
        "scryfall_card_id": "4a8447fe-7368-470a-911a-1083ec6cc831",
        "artist_name": "Eytan Zana",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/a/4a8447fe-7368-470a-911a-1083ec6cc831.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 554
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 590
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 626
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 662
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 698
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 734
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 770
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 806
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 842
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 878
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 914
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 950
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 986
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1022
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1058
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1094
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1130
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1166
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1202
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1238
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1274
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1310
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1346
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1382
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1418
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1454
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1490
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1526
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1562
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1598
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1634
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1670
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1706
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1742
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1778
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1814
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1850
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1886
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      }
    ],
    "piles": [
      {
        "id": "pile_commander",
        "title": "Commander Zone",
        "x": 40,
        "y": 50
      },
      {
        "id": "pile_creatures",
        "title": "Creatures",
        "x": 240,
        "y": 50
      },
      {
        "id": "pile_spells",
        "title": "Instants & Sorceries",
        "x": 480,
        "y": 50
      },
      {
        "id": "pile_permanents",
        "title": "Artifacts & Enchantments",
        "x": 720,
        "y": 50
      },
      {
        "id": "pile_lands",
        "title": "Mana Base",
        "x": 960,
        "y": 50
      }
    ],
    "totalCards": 100
  },
  {
    "id": "precon_eldrazi_incursion",
    "name": "Eldrazi Incursion",
    "setName": "Modern Horizons 3",
    "setCode": "M3C",
    "releaseYear": 2024,
    "format": "Commander",
    "commanderName": "Ulalek, Fused Atrocity",
    "commanderCardId": "card_precon_ulalek__fused_atrocity",
    "colors": [
      "C",
      "W",
      "U",
      "B",
      "R",
      "G"
    ],
    "price_usd": 125,
    "coverArt": "https://cards.scryfall.io/art_crop/front/f/d/fdad1b0e-d3cc-4d76-ae7e-fee12558cf2c.jpg",
    "description": "Unleash cosmic cosmic monstrosities from beyond the Blind Eternities. Pay colorless mana to duplicate every Eldrazi spell and ability you cast.",
    "cards": [
      {
        "cardId": "card_precon_ulalek__fused_atrocity",
        "name": "Ulalek, Fused Atrocity",
        "mana_cost": "{C/W}{C/U}{C/B}{C/R}{C/G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 22,
        "image_url": "https://cards.scryfall.io/normal/front/f/d/fdad1b0e-d3cc-4d76-ae7e-fee12558cf2c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/d/fdad1b0e-d3cc-4d76-ae7e-fee12558cf2c.jpg",
        "oracle_text": "Devoid (This card has no color.)\nWhenever you cast an Eldrazi spell, you may pay {C}{C}. If you do, copy all spells you control, then copy all other activated and triggered abilities you control. You may choose new targets for the copies. (Mana abilities can't be copied.)",
        "colors": [],
        "count": 1,
        "isCommander": true,
        "isSideboard": false,
        "instanceId": "card_precon_ulalek__fused_atrocity_0",
        "pileId": "pile_commander",
        "position": {
          "x": 40,
          "y": 50
        },
        "scryfall_card_id": "fdad1b0e-d3cc-4d76-ae7e-fee12558cf2c",
        "artist_name": "Alex Konstad",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/d/fdad1b0e-d3cc-4d76-ae7e-fee12558cf2c.jpg",
        "power": "2",
        "toughness": "5"
      },
      {
        "cardId": "card_the_one_ring",
        "name": "The One Ring",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 98,
        "image_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg",
        "oracle_text": "Indestructible\nWhen The One Ring enters, if you cast it, you gain protection from everything until your next turn.\nAt the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.\n{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_the_one_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 50
        },
        "scryfall_card_id": "93de9042-cc62-4ade-8d8d-68fdbc84bfae",
        "artist_name": "Veli Nyström",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/3/93de9042-cc62-4ade-8d8d-68fdbc84bfae.jpg"
      },
      {
        "cardId": "card_sol_ring",
        "name": "Sol Ring",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "oracle_text": "{T}: Add {C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sol_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 86
        },
        "scryfall_card_id": "120e2b4b-afc7-4bf0-a09f-568e08f6bd8f",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg"
      },
      {
        "cardId": "card_precon_zhulodok__void_gorger",
        "name": "Zhulodok, Void Gorger",
        "mana_cost": "{5}{C}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 16.5,
        "image_url": "https://cards.scryfall.io/normal/front/a/0/a015461d-4214-4feb-8b04-519c537759eb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/0/a015461d-4214-4feb-8b04-519c537759eb.jpg",
        "oracle_text": "Colorless spells you cast from your hand with mana value 7 or greater have \"Cascade, cascade.\" (When you cast one, exile cards from the top of your library until you exile a nonland card that costs less. You may cast it without paying its mana cost. Put the exiled cards on the bottom in a random order. Then do it again.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_zhulodok__void_gorger_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 50
        },
        "scryfall_card_id": "a015461d-4214-4feb-8b04-519c537759eb",
        "artist_name": "Lius Lasahido",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/0/a015461d-4214-4feb-8b04-519c537759eb.jpg",
        "power": "7",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_kozilek__the_great_distortion",
        "name": "Kozilek, the Great Distortion",
        "mana_cost": "{8}{C}{C}",
        "cmc": 10,
        "mana_value": 10,
        "type_line": "Legendary Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 14,
        "image_url": "https://cards.scryfall.io/normal/front/b/2/b22f99c9-87e8-4b72-8369-3fb2badbaf46.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/2/b22f99c9-87e8-4b72-8369-3fb2badbaf46.jpg",
        "oracle_text": "When you cast this spell, if you have fewer than seven cards in hand, draw cards equal to the difference.\nMenace\nDiscard a card with mana value X: Counter target spell with mana value X.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kozilek__the_great_distortion_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 86
        },
        "scryfall_card_id": "b22f99c9-87e8-4b72-8369-3fb2badbaf46",
        "artist_name": "Aleksi Briclot",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/2/b22f99c9-87e8-4b72-8369-3fb2badbaf46.jpg",
        "power": "12",
        "toughness": "12"
      },
      {
        "cardId": "card_precon_ulamog__the_ceaseless_hunger",
        "name": "Ulamog, the Ceaseless Hunger",
        "mana_cost": "{10}",
        "cmc": 10,
        "mana_value": 10,
        "type_line": "Legendary Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 38,
        "image_url": "https://cards.scryfall.io/normal/front/8/5/852da9d9-5c88-4375-a756-511c5df00053.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/5/852da9d9-5c88-4375-a756-511c5df00053.jpg",
        "oracle_text": "When you cast this spell, exile two target permanents.\nIndestructible\nWhenever Ulamog attacks, defending player exiles the top twenty cards of their library.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_ulamog__the_ceaseless_hunger_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 122
        },
        "scryfall_card_id": "852da9d9-5c88-4375-a756-511c5df00053",
        "artist_name": "Michael Komarck",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/5/852da9d9-5c88-4375-a756-511c5df00053.jpg",
        "power": "10",
        "toughness": "10"
      },
      {
        "cardId": "card_precon_sire_of_stagnation",
        "name": "Sire of Stagnation",
        "mana_cost": "{4}{U}{B}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 7.5,
        "image_url": "https://cards.scryfall.io/normal/front/d/6/d6252913-7b8e-4746-91e0-658ce13cdf18.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/6/d6252913-7b8e-4746-91e0-658ce13cdf18.jpg",
        "oracle_text": "Devoid (This card has no color.)\nWhenever a land an opponent controls enters, that player exiles the top two cards of their library and you draw two cards.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sire_of_stagnation_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 158
        },
        "scryfall_card_id": "d6252913-7b8e-4746-91e0-658ce13cdf18",
        "artist_name": "Tyler Jacobson",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/6/d6252913-7b8e-4746-91e0-658ce13cdf18.jpg",
        "power": "5",
        "toughness": "7"
      },
      {
        "cardId": "card_precon_oblivion_sower",
        "name": "Oblivion Sower",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/2/2/22e07a4d-8096-4532-bb00-e6e66f1c6843.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/2/22e07a4d-8096-4532-bb00-e6e66f1c6843.jpg",
        "oracle_text": "When you cast this spell, target opponent exiles the top four cards of their library, then you may put any number of land cards that player owns from exile onto the battlefield under your control.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_oblivion_sower_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 194
        },
        "scryfall_card_id": "22e07a4d-8096-4532-bb00-e6e66f1c6843",
        "artist_name": "Jaime Jones",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/2/22e07a4d-8096-4532-bb00-e6e66f1c6843.jpg",
        "power": "5",
        "toughness": "8"
      },
      {
        "cardId": "card_precon_drowner_of_hope",
        "name": "Drowner of Hope",
        "mana_cost": "{5}{U}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/0/f/0fd5b48c-6850-47d4-8106-297be6c8f708.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/f/0fd5b48c-6850-47d4-8106-297be6c8f708.jpg",
        "oracle_text": "Devoid (This card has no color.)\nWhen this creature enters, create two 1/1 colorless Eldrazi Scion creature tokens. They have \"Sacrifice this token: Add {C}.\"\nSacrifice an Eldrazi Scion: Tap target creature.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_drowner_of_hope_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 230
        },
        "scryfall_card_id": "0fd5b48c-6850-47d4-8106-297be6c8f708",
        "artist_name": "Tomasz Jedruszek",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/f/0fd5b48c-6850-47d4-8106-297be6c8f708.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_eldrazi_displacer",
        "name": "Eldrazi Displacer",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.6,
        "image_url": "https://cards.scryfall.io/normal/front/8/8/8860a10c-bd03-4886-bc6e-a50f400e1e7e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/8/8860a10c-bd03-4886-bc6e-a50f400e1e7e.jpg",
        "oracle_text": "Devoid (This card has no color.)\n{2}{C}: Exile another target creature, then return it to the battlefield tapped under its owner's control. ({C} represents colorless mana.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_eldrazi_displacer_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 266
        },
        "scryfall_card_id": "8860a10c-bd03-4886-bc6e-a50f400e1e7e",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/8/8860a10c-bd03-4886-bc6e-a50f400e1e7e.jpg",
        "power": "3",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_world_breaker",
        "name": "World Breaker",
        "mana_cost": "{6}{G}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/f/6/f6a1cc1b-6c49-44f4-a69d-f898ae4222b9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/6/f6a1cc1b-6c49-44f4-a69d-f898ae4222b9.jpg",
        "oracle_text": "Devoid (This card has no color.)\nWhen you cast this spell, exile target artifact, enchantment, or land.\nReach\n{2}{C}, Sacrifice a land: Return this card from your graveyard to your hand. ({C} represents colorless mana.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_world_breaker_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 302
        },
        "scryfall_card_id": "f6a1cc1b-6c49-44f4-a69d-f898ae4222b9",
        "artist_name": "Jaime Jones",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/6/f6a1cc1b-6c49-44f4-a69d-f898ae4222b9.jpg",
        "power": "5",
        "toughness": "7"
      },
      {
        "cardId": "card_precon_deepfathom_skulker",
        "name": "Deepfathom Skulker",
        "mana_cost": "{5}{U}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/4/9/496a22cc-36dd-4d4d-b887-8c4733a29870.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/9/496a22cc-36dd-4d4d-b887-8c4733a29870.jpg",
        "oracle_text": "Devoid (This card has no color.)\nWhenever a creature you control deals combat damage to a player, you may draw a card.\n{3}{C}: Target creature can't be blocked this turn. ({C} represents colorless mana.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_deepfathom_skulker_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 338
        },
        "scryfall_card_id": "496a22cc-36dd-4d4d-b887-8c4733a29870",
        "artist_name": "Joseph Meehan",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/9/496a22cc-36dd-4d4d-b887-8c4733a29870.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_endbringer",
        "name": "Endbringer",
        "mana_cost": "{5}{C}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.7,
        "image_url": "https://cards.scryfall.io/normal/front/6/b/6bba7509-db77-414f-926f-1f28a4117831.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/b/6bba7509-db77-414f-926f-1f28a4117831.jpg",
        "oracle_text": "Untap this creature during each other player's untap step.\n{T}: This creature deals 1 damage to any target.\n{C}, {T}: Target creature can't attack or block this turn.\n{C}{C}, {T}: Draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_endbringer_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 374
        },
        "scryfall_card_id": "6bba7509-db77-414f-926f-1f28a4117831",
        "artist_name": "Vincent Proce",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/b/6bba7509-db77-414f-926f-1f28a4117831.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_conduit_of_ruin",
        "name": "Conduit of Ruin",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 5.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/b/4bc855d3-817c-4748-a7f5-1533d8b0e930.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/b/4bc855d3-817c-4748-a7f5-1533d8b0e930.jpg",
        "oracle_text": "When you cast this spell, you may search your library for a colorless creature card with mana value 7 or greater, reveal it, then shuffle and put that card on top.\nThe first creature spell you cast each turn costs {2} less to cast.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_conduit_of_ruin_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 410
        },
        "scryfall_card_id": "4bc855d3-817c-4748-a7f5-1533d8b0e930",
        "artist_name": "Slawomir Maniak",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/b/4bc855d3-817c-4748-a7f5-1533d8b0e930.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_blight_herder",
        "name": "Blight Herder",
        "mana_cost": "{5}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Eldrazi Processor",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/4/7/478c3a74-ff78-4041-8137-93356d370ece.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/7/478c3a74-ff78-4041-8137-93356d370ece.jpg",
        "oracle_text": "When you cast this spell, you may put two cards your opponents own from exile into their owners' graveyards. If you do, create three 1/1 colorless Eldrazi Scion creature tokens. They have \"Sacrifice this token: Add {C}.\"",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_blight_herder_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 446
        },
        "scryfall_card_id": "478c3a74-ff78-4041-8137-93356d370ece",
        "artist_name": "Todd Lockwood",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/7/478c3a74-ff78-4041-8137-93356d370ece.jpg",
        "power": "4",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_sowing_mycospawn",
        "name": "Sowing Mycospawn",
        "mana_cost": "{3}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Eldrazi Fungus",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/c/d/cdfadb17-76ad-4d4d-9fa7-33c4b88b4c0a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/d/cdfadb17-76ad-4d4d-9fa7-33c4b88b4c0a.jpg",
        "oracle_text": "Devoid (This card has no color.)\nKicker {1}{C} (You may pay an additional {1}{C} as you cast this spell.)\nWhen you cast this spell, search your library for a land card, put it onto the battlefield, then shuffle.\nWhen you cast this spell, if it was kicked, exile target land.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sowing_mycospawn_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 482
        },
        "scryfall_card_id": "cdfadb17-76ad-4d4d-9fa7-33c4b88b4c0a",
        "artist_name": "Slawomir Maniak",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/d/cdfadb17-76ad-4d4d-9fa7-33c4b88b4c0a.jpg",
        "power": "3",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_glaring_fleshraker",
        "name": "Glaring Fleshraker",
        "mana_cost": "{2}{C}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Eldrazi Drone",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 4.2,
        "image_url": "https://cards.scryfall.io/normal/front/8/0/80c2a3c7-1486-4ff9-88ec-79ec67a437f8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/0/80c2a3c7-1486-4ff9-88ec-79ec67a437f8.jpg",
        "oracle_text": "Whenever you cast a colorless spell, create a 0/1 colorless Eldrazi Spawn creature token with \"Sacrifice this token: Add {C}.\"\nWhenever another colorless creature you control enters, this creature deals 1 damage to each opponent.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_glaring_fleshraker_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 518
        },
        "scryfall_card_id": "80c2a3c7-1486-4ff9-88ec-79ec67a437f8",
        "artist_name": "Raph Lomotan",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/0/80c2a3c7-1486-4ff9-88ec-79ec67a437f8.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_snapping_voidcraw",
        "name": "Snapping Voidcraw",
        "mana_cost": "{1}{G}{U}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Eldrazi Turtle",
        "main_types": [
          "Creature"
        ],
        "rarity": "common",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/9/1/9185371c-2dde-48ad-ab27-08be04b3c522.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/1/9185371c-2dde-48ad-ab27-08be04b3c522.jpg",
        "oracle_text": "Devoid (This card has no color.)\n{T}: Add {C}{C}.\n{3}{C}, {T}: Draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_snapping_voidcraw_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 554
        },
        "scryfall_card_id": "9185371c-2dde-48ad-ab27-08be04b3c522",
        "artist_name": "Camille Alquier",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/1/9185371c-2dde-48ad-ab27-08be04b3c522.jpg",
        "power": "1",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_eldrazi_linebreaker",
        "name": "Eldrazi Linebreaker",
        "mana_cost": "{1}{C}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/f/6/f67774a1-f5f8-4b7b-871d-88a1b5e57d27.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/6/f67774a1-f5f8-4b7b-871d-88a1b5e57d27.jpg",
        "oracle_text": "Devoid (This card has no color.)\nTrample\nAt the beginning of combat on your turn, target creature you control gains haste and gets +X/+0 until end of turn, where X is the number of Eldrazi you control.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_eldrazi_linebreaker_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 590
        },
        "scryfall_card_id": "f67774a1-f5f8-4b7b-871d-88a1b5e57d27",
        "artist_name": "Leonardo Santanna",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/6/f67774a1-f5f8-4b7b-871d-88a1b5e57d27.jpg",
        "power": "3",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_chittering_dispatcher",
        "name": "Chittering Dispatcher",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Eldrazi Drone",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/e/c/ec5fe7d0-b444-4488-b058-f3916e404cac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/c/ec5fe7d0-b444-4488-b058-f3916e404cac.jpg",
        "oracle_text": "Devoid (This card has no color.)\nMyriad\nWhen this creature leaves the battlefield, create a 0/1 colorless Eldrazi Spawn creature token with \"Sacrifice this token: Add {C}.\"",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_chittering_dispatcher_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 626
        },
        "scryfall_card_id": "ec5fe7d0-b444-4488-b058-f3916e404cac",
        "artist_name": "Jehan Choo",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/c/ec5fe7d0-b444-4488-b058-f3916e404cac.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_flayer_of_loyalties",
        "name": "Flayer of Loyalties",
        "mana_cost": "{8}{C}{C}",
        "cmc": 10,
        "mana_value": 10,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 11,
        "image_url": "https://cards.scryfall.io/normal/front/3/3/33f3ee0c-1e73-42b6-841d-0a878a80002a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/3/33f3ee0c-1e73-42b6-841d-0a878a80002a.jpg",
        "oracle_text": "When you cast this spell, gain control of target creature until end of turn. Untap that creature. Until end of turn, it has base power and toughness 10/10 and gains trample, annihilator 2, and haste.\nAnnihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)\nTrample",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_flayer_of_loyalties_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 662
        },
        "scryfall_card_id": "33f3ee0c-1e73-42b6-841d-0a878a80002a",
        "artist_name": "John Tedrick",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/3/33f3ee0c-1e73-42b6-841d-0a878a80002a.jpg",
        "power": "10",
        "toughness": "10"
      },
      {
        "cardId": "card_precon_artisan_of_kozilek",
        "name": "Artisan of Kozilek",
        "mana_cost": "{9}",
        "cmc": 9,
        "mana_value": 9,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/e/0/e0d37261-b0a4-49be-b682-3b6d5e8e6bb7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/0/e0d37261-b0a4-49be-b682-3b6d5e8e6bb7.jpg",
        "oracle_text": "When you cast this spell, you may return target creature card from your graveyard to the battlefield.\nAnnihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_artisan_of_kozilek_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 698
        },
        "scryfall_card_id": "e0d37261-b0a4-49be-b682-3b6d5e8e6bb7",
        "artist_name": "Jason Felix",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/0/e0d37261-b0a4-49be-b682-3b6d5e8e6bb7.jpg",
        "power": "10",
        "toughness": "9"
      },
      {
        "cardId": "card_precon_bane_of_bala_ged",
        "name": "Bane of Bala Ged",
        "mana_cost": "{7}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/3/7/3741e62a-4b86-46ff-a7df-a8ceaf3b9a0c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/7/3741e62a-4b86-46ff-a7df-a8ceaf3b9a0c.jpg",
        "oracle_text": "Whenever this creature attacks, defending player exiles two permanents they control.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bane_of_bala_ged_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 734
        },
        "scryfall_card_id": "3741e62a-4b86-46ff-a7df-a8ceaf3b9a0c",
        "artist_name": "Chase Stone",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/7/3741e62a-4b86-46ff-a7df-a8ceaf3b9a0c.jpg",
        "power": "7",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_ulamog_s_crusher",
        "name": "Ulamog's Crusher",
        "mana_cost": "{8}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Creature — Eldrazi",
        "main_types": [
          "Creature"
        ],
        "rarity": "common",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/6/9/699c0f6f-b26b-4741-8140-8a6030cad127.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/9/699c0f6f-b26b-4741-8140-8a6030cad127.jpg",
        "oracle_text": "Annihilator 2 (Whenever this creature attacks, defending player sacrifices two permanents of their choice.)\nThis creature attacks each combat if able.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_ulamog_s_crusher_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 770
        },
        "scryfall_card_id": "699c0f6f-b26b-4741-8140-8a6030cad127",
        "artist_name": "Todd Lockwood",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/9/699c0f6f-b26b-4741-8140-8a6030cad127.jpg",
        "power": "8",
        "toughness": "8"
      },
      {
        "cardId": "card_cyclonic_rift",
        "name": "Cyclonic Rift",
        "mana_cost": "{1}{U}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 36,
        "image_url": "https://cards.scryfall.io/normal/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg",
        "oracle_text": "Return target nonland permanent you don't control to its owner's hand.\nOverload {6}{U} (You may cast this spell for its overload cost. If you do, change \"target\" in its text to \"each.\")",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_cyclonic_rift_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 50
        },
        "scryfall_card_id": "6a6c1a21-5fe1-4329-9df8-cbb854464b2a",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/a/6a6c1a21-5fe1-4329-9df8-cbb854464b2a.jpg"
      },
      {
        "cardId": "card_force_of_will",
        "name": "Force of Will",
        "mana_cost": "{3}{U}{U}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 72,
        "image_url": "https://cards.scryfall.io/normal/front/5/3/53ed5673-728f-4da3-ad18-3bd72032e815.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/3/53ed5673-728f-4da3-ad18-3bd72032e815.jpg",
        "oracle_text": "You may pay 1 life and exile a blue card from your hand rather than pay this spell's mana cost.\nCounter target spell.",
        "colors": [
          "U"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_force_of_will_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 86
        },
        "scryfall_card_id": "53ed5673-728f-4da3-ad18-3bd72032e815",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/3/53ed5673-728f-4da3-ad18-3bd72032e815.jpg"
      },
      {
        "cardId": "card_stp",
        "name": "Swords to Plowshares",
        "mana_cost": "{W}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.85,
        "image_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "oracle_text": "Exile target creature. Its controller gains life equal to its power.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_stp_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 122
        },
        "scryfall_card_id": "e136f064-459a-49b1-a501-9b935db11e35",
        "artist_name": "Sam Wolfe Connelly",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg"
      },
      {
        "cardId": "card_precon_all_is_dust",
        "name": "All Is Dust",
        "mana_cost": "{7}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Kindred Sorcery — Eldrazi",
        "main_types": [
          "Kindred",
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 7.5,
        "image_url": "https://cards.scryfall.io/normal/front/c/0/c0c9f6dd-308e-4c91-8bcc-975d273a0a33.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/0/c0c9f6dd-308e-4c91-8bcc-975d273a0a33.jpg",
        "oracle_text": "Each player sacrifices all permanents they control that are one or more colors.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_all_is_dust_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 158
        },
        "scryfall_card_id": "c0c9f6dd-308e-4c91-8bcc-975d273a0a33",
        "artist_name": "Jason Felix",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/0/c0c9f6dd-308e-4c91-8bcc-975d273a0a33.jpg"
      },
      {
        "cardId": "card_precon_eldrazi_conscription",
        "name": "Eldrazi Conscription",
        "mana_cost": "{8}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Kindred Enchantment — Eldrazi Aura",
        "main_types": [
          "Kindred",
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 6.8,
        "image_url": "https://cards.scryfall.io/normal/front/e/4/e417eae0-6eaa-4c7c-84f0-a04917f0cb3b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/4/e417eae0-6eaa-4c7c-84f0-a04917f0cb3b.jpg",
        "oracle_text": "Enchant creature\nEnchanted creature gets +10/+10 and has trample and annihilator 2. (Whenever it attacks, defending player sacrifices two permanents of their choice.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_eldrazi_conscription_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 122
        },
        "scryfall_card_id": "e417eae0-6eaa-4c7c-84f0-a04917f0cb3b",
        "artist_name": "Jaime Jones",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/4/e417eae0-6eaa-4c7c-84f0-a04917f0cb3b.jpg"
      },
      {
        "cardId": "card_precon_skittering_invasion",
        "name": "Skittering Invasion",
        "mana_cost": "{7}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Kindred Sorcery — Eldrazi",
        "main_types": [
          "Kindred",
          "Sorcery"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/2/7/270f0e5b-2c46-4816-a195-cfce16570bde.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/7/270f0e5b-2c46-4816-a195-cfce16570bde.jpg",
        "oracle_text": "Create five 0/1 colorless Eldrazi Spawn creature tokens. They have \"Sacrifice this token: Add {C}.\"",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_skittering_invasion_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 194
        },
        "scryfall_card_id": "270f0e5b-2c46-4816-a195-cfce16570bde",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/7/270f0e5b-2c46-4816-a195-cfce16570bde.jpg"
      },
      {
        "cardId": "card_precon_not_of_this_world",
        "name": "Not of This World",
        "mana_cost": "{7}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Kindred Instant — Eldrazi",
        "main_types": [
          "Kindred",
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/f/c/fc263d06-d967-42a9-b696-94cb0c8a40e2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/c/fc263d06-d967-42a9-b696-94cb0c8a40e2.jpg",
        "oracle_text": "Counter target spell or ability that targets a permanent you control.\nThis spell costs {7} less to cast if it targets a spell or ability that targets a creature you control with power 7 or greater.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_not_of_this_world_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 230
        },
        "scryfall_card_id": "fc263d06-d967-42a9-b696-94cb0c8a40e2",
        "artist_name": "Izzy",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/c/fc263d06-d967-42a9-b696-94cb0c8a40e2.jpg"
      },
      {
        "cardId": "card_precon_scion_summoner",
        "name": "Scion Summoner",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Eldrazi Drone",
        "main_types": [
          "Creature"
        ],
        "rarity": "common",
        "price_usd": 0.15,
        "image_url": "https://cards.scryfall.io/normal/front/8/2/826a882e-c4bd-4132-b797-9e1aa2d0bce4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/2/826a882e-c4bd-4132-b797-9e1aa2d0bce4.jpg",
        "oracle_text": "Devoid (This card has no color.)\nWhen this creature enters, create a 1/1 colorless Eldrazi Scion creature token. It has \"Sacrifice this token: Add {C}.\" ({C} represents colorless mana.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_scion_summoner_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 806
        },
        "scryfall_card_id": "826a882e-c4bd-4132-b797-9e1aa2d0bce4",
        "artist_name": "Johann Bodin",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/2/826a882e-c4bd-4132-b797-9e1aa2d0bce4.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_spatial_contortion",
        "name": "Spatial Contortion",
        "mana_cost": "{1}{C}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 0.2,
        "image_url": "https://cards.scryfall.io/normal/front/a/c/acaee41d-5f7c-481d-8591-f9dc47c784e4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/c/acaee41d-5f7c-481d-8591-f9dc47c784e4.jpg",
        "oracle_text": "({C} represents colorless mana.)\nTarget creature gets +3/-3 until end of turn.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_spatial_contortion_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 266
        },
        "scryfall_card_id": "acaee41d-5f7c-481d-8591-f9dc47c784e4",
        "artist_name": "Joseph Meehan",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/c/acaee41d-5f7c-481d-8591-f9dc47c784e4.jpg"
      },
      {
        "cardId": "card_precon_warping_wail",
        "name": "Warping Wail",
        "mana_cost": "{1}{C}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 0.75,
        "image_url": "https://cards.scryfall.io/normal/front/8/2/829bc8c9-b031-4e45-a570-95b5f2ffdd86.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/2/829bc8c9-b031-4e45-a570-95b5f2ffdd86.jpg",
        "oracle_text": "({C} represents colorless mana.)\nChoose one —\n• Exile target creature with power or toughness 1 or less.\n• Counter target sorcery spell.\n• Create a 1/1 colorless Eldrazi Scion creature token. It has \"Sacrifice this token: Add {C}.\"",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_warping_wail_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 302
        },
        "scryfall_card_id": "829bc8c9-b031-4e45-a570-95b5f2ffdd86",
        "artist_name": "Jason Felix",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/2/829bc8c9-b031-4e45-a570-95b5f2ffdd86.jpg"
      },
      {
        "cardId": "card_precon_kozilek_s_return",
        "name": "Kozilek's Return",
        "mana_cost": "{2}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/7/2/72765559-0a78-4aa3-827e-cb4612720991.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/2/72765559-0a78-4aa3-827e-cb4612720991.jpg",
        "oracle_text": "Devoid (This card has no color.)\nKozilek's Return deals 2 damage to each creature.\nWhenever you cast an Eldrazi creature spell with mana value 7 or greater, you may exile this card from your graveyard. If you do, this card deals 5 damage to each creature.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kozilek_s_return_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 338
        },
        "scryfall_card_id": "72765559-0a78-4aa3-827e-cb4612720991",
        "artist_name": "Lius Lasahido",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/2/72765559-0a78-4aa3-827e-cb4612720991.jpg"
      },
      {
        "cardId": "card_precon_cultivate",
        "name": "Cultivate",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "oracle_text": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cultivate_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 374
        },
        "scryfall_card_id": "96701694-eeff-42de-b1c7-84420ba0c198",
        "artist_name": "Néstor Ossandón Leal",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg"
      },
      {
        "cardId": "card_precon_arcane_signet",
        "name": "Arcane Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_arcane_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 158
        },
        "scryfall_card_id": "7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg"
      },
      {
        "cardId": "card_precon_eldrazi_monument",
        "name": "Eldrazi Monument",
        "mana_cost": "{5}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 9.2,
        "image_url": "https://cards.scryfall.io/normal/front/d/5/d5439677-d3db-4083-8dd9-0d654016bd79.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/5/d5439677-d3db-4083-8dd9-0d654016bd79.jpg",
        "oracle_text": "Creatures you control get +1/+1 and have flying and indestructible.\nAt the beginning of your upkeep, sacrifice a creature. If you can't, sacrifice this artifact.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_eldrazi_monument_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 194
        },
        "scryfall_card_id": "d5439677-d3db-4083-8dd9-0d654016bd79",
        "artist_name": "Mark Tedin",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/5/d5439677-d3db-4083-8dd9-0d654016bd79.jpg"
      },
      {
        "cardId": "card_precon_worn_powerstone",
        "name": "Worn Powerstone",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.7,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/5227c107-04e7-4d7e-83d4-9d38c723b816.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/5227c107-04e7-4d7e-83d4-9d38c723b816.jpg",
        "oracle_text": "This artifact enters tapped.\n{T}: Add {C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_worn_powerstone_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 230
        },
        "scryfall_card_id": "5227c107-04e7-4d7e-83d4-9d38c723b816",
        "artist_name": "Henry G. Higginbotham",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/5227c107-04e7-4d7e-83d4-9d38c723b816.jpg"
      },
      {
        "cardId": "card_precon_hedron_archive",
        "name": "Hedron Archive",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/6/7/677bf9ff-4e4b-495d-b56a-ed0f26c469ca.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/7/677bf9ff-4e4b-495d-b56a-ed0f26c469ca.jpg",
        "oracle_text": "{T}: Add {C}{C}.\n{2}, {T}, Sacrifice this artifact: Draw two cards.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_hedron_archive_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 266
        },
        "scryfall_card_id": "677bf9ff-4e4b-495d-b56a-ed0f26c469ca",
        "artist_name": "Craig J Spearing",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/7/677bf9ff-4e4b-495d-b56a-ed0f26c469ca.jpg"
      },
      {
        "cardId": "card_precon_dreamstone_hedron",
        "name": "Dreamstone Hedron",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/0/c/0c47168a-fb41-43e7-b878-b564d82b5644.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/c/0c47168a-fb41-43e7-b878-b564d82b5644.jpg",
        "oracle_text": "{T}: Add {C}{C}{C}.\n{3}, {T}, Sacrifice this artifact: Draw three cards.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dreamstone_hedron_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 302
        },
        "scryfall_card_id": "0c47168a-fb41-43e7-b878-b564d82b5644",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/c/0c47168a-fb41-43e7-b878-b564d82b5644.jpg"
      },
      {
        "cardId": "card_precon_basalt_monolith",
        "name": "Basalt Monolith",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/9/9/99f4fa97-acf5-4091-b4f3-1e3441cd099b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/9/99f4fa97-acf5-4091-b4f3-1e3441cd099b.jpg",
        "oracle_text": "This artifact doesn't untap during your untap step.\n{T}: Add {C}{C}{C}.\n{3}: Untap this artifact.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_basalt_monolith_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 338
        },
        "scryfall_card_id": "99f4fa97-acf5-4091-b4f3-1e3441cd099b",
        "artist_name": "Yeong-Hao Han",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/9/99f4fa97-acf5-4091-b4f3-1e3441cd099b.jpg"
      },
      {
        "cardId": "card_precon_mind_stone",
        "name": "Mind Stone",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/1/7/174e631f-f024-41fd-8660-7cc8708ee3a2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/7/174e631f-f024-41fd-8660-7cc8708ee3a2.jpg",
        "oracle_text": "{T}: Add {C}.\n{1}, {T}, Sacrifice this artifact: Draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_mind_stone_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 374
        },
        "scryfall_card_id": "174e631f-f024-41fd-8660-7cc8708ee3a2",
        "artist_name": "Jason Felix",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/7/174e631f-f024-41fd-8660-7cc8708ee3a2.jpg"
      },
      {
        "cardId": "card_precon_thought_vessel",
        "name": "Thought Vessel",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/c/d/cdaa22df-e071-4b2a-aa42-0334ff7bd662.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/d/cdaa22df-e071-4b2a-aa42-0334ff7bd662.jpg",
        "oracle_text": "You have no maximum hand size.\n{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_thought_vessel_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 410
        },
        "scryfall_card_id": "cdaa22df-e071-4b2a-aa42-0334ff7bd662",
        "artist_name": "Milivoj Ćeran",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/d/cdaa22df-e071-4b2a-aa42-0334ff7bd662.jpg"
      },
      {
        "cardId": "card_precon_urza_s_incubator",
        "name": "Urza's Incubator",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 22,
        "image_url": "https://cards.scryfall.io/normal/front/9/4/94e10277-a935-4c78-b45f-52ab5ea0f95c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/4/94e10277-a935-4c78-b45f-52ab5ea0f95c.jpg",
        "oracle_text": "As this artifact enters, choose a creature type.\nCreature spells of the chosen type cost {2} less to cast.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_urza_s_incubator_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 446
        },
        "scryfall_card_id": "94e10277-a935-4c78-b45f-52ab5ea0f95c",
        "artist_name": "Pete Venters",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/4/94e10277-a935-4c78-b45f-52ab5ea0f95c.jpg"
      },
      {
        "cardId": "card_precon_forsaken_monument",
        "name": "Forsaken Monument",
        "mana_cost": "{5}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 7,
        "image_url": "https://cards.scryfall.io/normal/front/c/a/ca7e891b-a302-4c8b-897a-fa17e64156df.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/a/ca7e891b-a302-4c8b-897a-fa17e64156df.jpg",
        "oracle_text": "Colorless creatures you control get +2/+2.\nWhenever you tap a permanent for {C}, add an additional {C}.\nWhenever you cast a colorless spell, you gain 2 life.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forsaken_monument_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 482
        },
        "scryfall_card_id": "ca7e891b-a302-4c8b-897a-fa17e64156df",
        "artist_name": "Piotr Dura",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/a/ca7e891b-a302-4c8b-897a-fa17e64156df.jpg"
      },
      {
        "cardId": "card_command_tower",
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
        "image_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_command_tower_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 50
        },
        "scryfall_card_id": "bf5dafb0-4fb1-470d-85ce-88f3ae32340b",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg"
      },
      {
        "cardId": "card_precon_eldrazi_temple",
        "name": "Eldrazi Temple",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 6.8,
        "image_url": "https://cards.scryfall.io/normal/front/0/1/010abd40-3f9c-44bc-8570-d539750c3cd7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/1/010abd40-3f9c-44bc-8570-d539750c3cd7.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {C}{C}. Spend this mana only to cast colorless Eldrazi spells or activate abilities of colorless Eldrazi.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_eldrazi_temple_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 86
        },
        "scryfall_card_id": "010abd40-3f9c-44bc-8570-d539750c3cd7",
        "artist_name": "Calder Moore",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/1/010abd40-3f9c-44bc-8570-d539750c3cd7.jpg"
      },
      {
        "cardId": "card_precon_eye_of_ugin",
        "name": "Eye of Ugin",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Legendary Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 14.5,
        "image_url": "https://cards.scryfall.io/normal/front/9/2/927596bc-4c9f-404a-97f2-89db53826f6b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/2/927596bc-4c9f-404a-97f2-89db53826f6b.jpg",
        "oracle_text": "Colorless Eldrazi spells you cast cost {2} less to cast.\n{7}, {T}: Search your library for a colorless creature card, reveal it, put it into your hand, then shuffle.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_eye_of_ugin_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 122
        },
        "scryfall_card_id": "927596bc-4c9f-404a-97f2-89db53826f6b",
        "artist_name": "Daniel Ljunggren",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/2/927596bc-4c9f-404a-97f2-89db53826f6b.jpg"
      },
      {
        "cardId": "card_precon_urza_s_tower",
        "name": "Urza's Tower",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Urza's Tower",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.7,
        "image_url": "https://cards.scryfall.io/normal/front/8/e/8ed85655-fc59-4a57-bcf9-75e1899dff78.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/e/8ed85655-fc59-4a57-bcf9-75e1899dff78.jpg",
        "oracle_text": "{T}: Add {C}. If you control an Urza's Mine and an Urza's Power-Plant, add {C}{C}{C} instead.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_urza_s_tower_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 158
        },
        "scryfall_card_id": "8ed85655-fc59-4a57-bcf9-75e1899dff78",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/e/8ed85655-fc59-4a57-bcf9-75e1899dff78.jpg"
      },
      {
        "cardId": "card_precon_urza_s_power_plant",
        "name": "Urza's Power Plant",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Urza's Power-Plant",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/9/4/94896e0b-859c-47e4-bf27-35ed37b841e0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/4/94896e0b-859c-47e4-bf27-35ed37b841e0.jpg",
        "oracle_text": "{T}: Add {C}. If you control an Urza's Mine and an Urza's Tower, add {C}{C} instead.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_urza_s_power_plant_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 194
        },
        "scryfall_card_id": "94896e0b-859c-47e4-bf27-35ed37b841e0",
        "artist_name": "Mark Tedin",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/4/94896e0b-859c-47e4-bf27-35ed37b841e0.jpg"
      },
      {
        "cardId": "card_precon_urza_s_mine",
        "name": "Urza's Mine",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Urza's Mine",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/d/d/ddf85792-470b-4b42-99ac-9cb43a575523.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/d/ddf85792-470b-4b42-99ac-9cb43a575523.jpg",
        "oracle_text": "{T}: Add {C}. If you control an Urza's Power-Plant and an Urza's Tower, add {C}{C} instead.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_urza_s_mine_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 230
        },
        "scryfall_card_id": "ddf85792-470b-4b42-99ac-9cb43a575523",
        "artist_name": "Anson Maddocks",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/d/ddf85792-470b-4b42-99ac-9cb43a575523.jpg"
      },
      {
        "cardId": "card_precon_sanctum_of_ugin",
        "name": "Sanctum of Ugin",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/8/7/87d6accb-d885-4e9a-842d-b31a48805f43.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/7/87d6accb-d885-4e9a-842d-b31a48805f43.jpg",
        "oracle_text": "{T}: Add {C}.\nWhenever you cast a colorless spell with mana value 7 or greater, you may sacrifice this land. If you do, search your library for a colorless creature card, reveal it, put it into your hand, then shuffle.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sanctum_of_ugin_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 266
        },
        "scryfall_card_id": "87d6accb-d885-4e9a-842d-b31a48805f43",
        "artist_name": "James Paick",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/7/87d6accb-d885-4e9a-842d-b31a48805f43.jpg"
      },
      {
        "cardId": "card_precon_shrine_of_the_forsaken_gods",
        "name": "Shrine of the Forsaken Gods",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/9/d/9da2af9a-28c4-4edd-95c4-cc09c2de4adc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/d/9da2af9a-28c4-4edd-95c4-cc09c2de4adc.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {C}{C}. Spend this mana only to cast colorless spells. Activate only if you control seven or more lands.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_shrine_of_the_forsaken_gods_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 302
        },
        "scryfall_card_id": "9da2af9a-28c4-4edd-95c4-cc09c2de4adc",
        "artist_name": "Daniel Ljunggren",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/d/9da2af9a-28c4-4edd-95c4-cc09c2de4adc.jpg"
      },
      {
        "cardId": "card_precon_spire_of_industry",
        "name": "Spire of Industry",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/4/7/47b550aa-5304-491e-b486-58a6258986b7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/7/47b550aa-5304-491e-b486-58a6258986b7.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}, Pay 1 life: Add one mana of any color. Activate only if you control an artifact.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_spire_of_industry_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 338
        },
        "scryfall_card_id": "47b550aa-5304-491e-b486-58a6258986b7",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/7/47b550aa-5304-491e-b486-58a6258986b7.jpg"
      },
      {
        "cardId": "card_precon_cascading_cataracts",
        "name": "Cascading Cataracts",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/f/7/f74406a2-61f5-4ee4-bfea-8ba74f186e91.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/7/f74406a2-61f5-4ee4-bfea-8ba74f186e91.jpg",
        "oracle_text": "Indestructible\n{T}: Add {C}.\n{5}, {T}: Add five mana in any combination of colors.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cascading_cataracts_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 374
        },
        "scryfall_card_id": "f74406a2-61f5-4ee4-bfea-8ba74f186e91",
        "artist_name": "Andrew Mar",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/7/f74406a2-61f5-4ee4-bfea-8ba74f186e91.jpg"
      },
      {
        "cardId": "card_precon_exotic_orchard",
        "name": "Exotic Orchard",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg",
        "oracle_text": "{T}: Add one mana of any color that a land an opponent controls could produce.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_exotic_orchard_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 410
        },
        "scryfall_card_id": "cc14b1ee-5def-42df-8ef6-0d91dba39e3a",
        "artist_name": "Steven Belledin",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/c/cc14b1ee-5def-42df-8ef6-0d91dba39e3a.jpg"
      },
      {
        "cardId": "card_precon_tomb_of_the_spirit_dragon",
        "name": "Tomb of the Spirit Dragon",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/e/b/eb6be7ab-8fad-4606-b623-f2188219d60b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/b/eb6be7ab-8fad-4606-b623-f2188219d60b.jpg",
        "oracle_text": "{T}: Add {C}.\n{2}, {T}: You gain 1 life for each colorless creature you control.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_tomb_of_the_spirit_dragon_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 446
        },
        "scryfall_card_id": "eb6be7ab-8fad-4606-b623-f2188219d60b",
        "artist_name": "Sam Burley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/b/eb6be7ab-8fad-4606-b623-f2188219d60b.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 482
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 518
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 554
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 590
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 626
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 662
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 698
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 734
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 770
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 806
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 842
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 878
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 914
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_13",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 950
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_14",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 986
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_precon_wastes",
        "name": "Wastes",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg",
        "oracle_text": "{T}: Add {C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wastes_15",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1022
        },
        "scryfall_card_id": "643d0ee1-016c-4ea8-b469-3599ae7532e6",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/643d0ee1-016c-4ea8-b469-3599ae7532e6.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1058
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1094
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1130
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1166
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_island",
        "name": "Island",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Island",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg",
        "oracle_text": "({T}: Add {U}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_island_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1202
        },
        "scryfall_card_id": "dc3dd97a-7082-4059-9c27-f25929f819ac",
        "artist_name": "Mark Poole",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dc3dd97a-7082-4059-9c27-f25929f819ac.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1238
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1274
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1310
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1346
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1382
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1418
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1454
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1490
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1526
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1562
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1598
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1634
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1670
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1706
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1742
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1778
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1814
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1850
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1886
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1922
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1958
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      }
    ],
    "piles": [
      {
        "id": "pile_commander",
        "title": "Commander Zone",
        "x": 40,
        "y": 50
      },
      {
        "id": "pile_creatures",
        "title": "Creatures",
        "x": 240,
        "y": 50
      },
      {
        "id": "pile_spells",
        "title": "Instants & Sorceries",
        "x": 480,
        "y": 50
      },
      {
        "id": "pile_permanents",
        "title": "Artifacts & Enchantments",
        "x": 720,
        "y": 50
      },
      {
        "id": "pile_lands",
        "title": "Mana Base",
        "x": 960,
        "y": 50
      }
    ],
    "totalCards": 100
  },
  {
    "id": "precon_animated_army",
    "name": "Animated Army",
    "setName": "Bloomburrow",
    "setCode": "BLC",
    "releaseYear": 2024,
    "format": "Commander",
    "commanderName": "Bello, Bard of the Brambles",
    "commanderCardId": "card_precon_bello__bard_of_the_brambles",
    "colors": [
      "R",
      "G"
    ],
    "price_usd": 58,
    "coverArt": "https://cards.scryfall.io/art_crop/front/3/1/31e4b7a1-b377-49d2-a92e-4bcb0db35f16.jpg",
    "description": "Transform non-equipment artifacts and enchantments into indestructible 4/4 Elementals that draw cards on combat damage during your turn.",
    "cards": [
      {
        "cardId": "card_precon_bello__bard_of_the_brambles",
        "name": "Bello, Bard of the Brambles",
        "mana_cost": "{1}{R}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Raccoon Bard",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 9.5,
        "image_url": "https://cards.scryfall.io/normal/front/3/1/31e4b7a1-b377-49d2-a92e-4bcb0db35f16.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/1/31e4b7a1-b377-49d2-a92e-4bcb0db35f16.jpg",
        "oracle_text": "During your turn, each non-Equipment artifact and non-Aura enchantment you control with mana value 4 or greater is a 4/4 Elemental creature in addition to its other types and has indestructible, haste, and \"Whenever this creature deals combat damage to a player, draw a card.\"",
        "colors": [
          "G",
          "R"
        ],
        "count": 1,
        "isCommander": true,
        "isSideboard": false,
        "instanceId": "card_precon_bello__bard_of_the_brambles_0",
        "pileId": "pile_commander",
        "position": {
          "x": 40,
          "y": 50
        },
        "scryfall_card_id": "31e4b7a1-b377-49d2-a92e-4bcb0db35f16",
        "artist_name": "Slawomir Maniak",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/1/31e4b7a1-b377-49d2-a92e-4bcb0db35f16.jpg",
        "power": "3",
        "toughness": "3"
      },
      {
        "cardId": "card_birds_of_par",
        "name": "Birds of Paradise",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Bird",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 6.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "oracle_text": "Flying\n{T}: Add one mana of any color.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_birds_of_par_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 50
        },
        "scryfall_card_id": "4c72e177-d95d-41df-91b3-4e489175b6aa",
        "artist_name": "Javier Charro",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4c72e177-d95d-41df-91b3-4e489175b6aa.jpg",
        "power": "0",
        "toughness": "1"
      },
      {
        "cardId": "card_ragavan",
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
        "image_url": "https://cards.scryfall.io/normal/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "oracle_text": "Whenever Ragavan deals combat damage to a player, create a Treasure token and exile the top card of that player's library. Until end of turn, you may cast that card.\nDash {1}{R} (You may cast this spell for its dash cost. If you do, it gains haste, and it's returned from the battlefield to its owner's hand at the beginning of the next end step.)",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_ragavan_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 86
        },
        "scryfall_card_id": "8d27e717-8bda-44dc-90b9-a6f7029c7b93",
        "artist_name": "Simon Dominic",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/d/8d27e717-8bda-44dc-90b9-a6f7029c7b93.jpg",
        "power": "2",
        "toughness": "1"
      },
      {
        "cardId": "card_craterhoof",
        "name": "Craterhoof Behemoth",
        "mana_cost": "{5}{G}{G}{G}",
        "cmc": 8,
        "mana_value": 8,
        "type_line": "Creature — Beast",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 35,
        "image_url": "https://cards.scryfall.io/normal/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "oracle_text": "Haste\nWhen this creature enters, creatures you control gain trample and get +X/+X until end of turn, where X is the number of creatures you control.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_craterhoof_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 122
        },
        "scryfall_card_id": "c34d66f5-e782-425c-9260-e8989a9cf50b",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/3/c34d66f5-e782-425c-9260-e8989a9cf50b.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_goreclaw__terror_of_qal_sisma",
        "name": "Goreclaw, Terror of Qal Sisma",
        "mana_cost": "{3}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Bear",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/a/5/a5f3fddf-a82e-4297-8ee5-458981700d9e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/5/a5f3fddf-a82e-4297-8ee5-458981700d9e.jpg",
        "oracle_text": "Creature spells you cast with power 4 or greater cost {2} less to cast.\nWhenever Goreclaw attacks, each creature you control with power 4 or greater gets +1/+1 and gains trample until end of turn.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_goreclaw__terror_of_qal_sisma_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 158
        },
        "scryfall_card_id": "a5f3fddf-a82e-4297-8ee5-458981700d9e",
        "artist_name": "Domenico Cava",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/5/a5f3fddf-a82e-4297-8ee5-458981700d9e.jpg",
        "power": "4",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_surrak_and_goreclaw",
        "name": "Surrak and Goreclaw",
        "mana_cost": "{4}{G}{G}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Creature — Human Bear",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/2/2/22f0a911-5a48-4da4-bb02-950babaead2c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/2/22f0a911-5a48-4da4-bb02-950babaead2c.jpg",
        "oracle_text": "Trample\nOther creatures you control have trample.\nWhenever another nontoken creature you control enters, put a +1/+1 counter on it. It gains haste until end of turn.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_surrak_and_goreclaw_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 194
        },
        "scryfall_card_id": "22f0a911-5a48-4da4-bb02-950babaead2c",
        "artist_name": "Lucas Graciano",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/2/22f0a911-5a48-4da4-bb02-950babaead2c.jpg",
        "power": "6",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_llanowar_elves",
        "name": "Llanowar Elves",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Elf Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/0/9/09a6cc7d-b3d7-428c-8b31-0c5691c43c32.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/9/09a6cc7d-b3d7-428c-8b31-0c5691c43c32.jpg",
        "oracle_text": "{T}: Add {G}.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_llanowar_elves_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 230
        },
        "scryfall_card_id": "09a6cc7d-b3d7-428c-8b31-0c5691c43c32",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/9/09a6cc7d-b3d7-428c-8b31-0c5691c43c32.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_elvish_mystic",
        "name": "Elvish Mystic",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Elf Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/c/b/cb622402-8be8-4eb9-9ed5-9489e45a0fdf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/b/cb622402-8be8-4eb9-9ed5-9489e45a0fdf.jpg",
        "oracle_text": "{T}: Add {G}.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_elvish_mystic_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 266
        },
        "scryfall_card_id": "cb622402-8be8-4eb9-9ed5-9489e45a0fdf",
        "artist_name": "Winona Nelson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/b/cb622402-8be8-4eb9-9ed5-9489e45a0fdf.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_fyndhorn_elves",
        "name": "Fyndhorn Elves",
        "mana_cost": "{G}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Elf Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/5/8/586986d4-0782-4c73-a928-90d7e5519d05.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/8/586986d4-0782-4c73-a928-90d7e5519d05.jpg",
        "oracle_text": "{T}: Add {G}.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_fyndhorn_elves_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 302
        },
        "scryfall_card_id": "586986d4-0782-4c73-a928-90d7e5519d05",
        "artist_name": "Julie Dillon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/8/586986d4-0782-4c73-a928-90d7e5519d05.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_sakura_tribe_elder",
        "name": "Sakura-Tribe Elder",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Snake Shaman",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/b/f/bf0b01ab-c846-459b-8d6f-7e5cb75a5d26.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/f/bf0b01ab-c846-459b-8d6f-7e5cb75a5d26.jpg",
        "oracle_text": "Sacrifice this creature: Search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sakura_tribe_elder_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 338
        },
        "scryfall_card_id": "bf0b01ab-c846-459b-8d6f-7e5cb75a5d26",
        "artist_name": "Victor Adame Minguez",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/f/bf0b01ab-c846-459b-8d6f-7e5cb75a5d26.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_beast_whisperer",
        "name": "Beast Whisperer",
        "mana_cost": "{2}{G}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Elf Druid",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 2.4,
        "image_url": "https://cards.scryfall.io/normal/front/9/1/91b11e18-e29b-4b3b-a37b-91ef52c1c7b3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/1/91b11e18-e29b-4b3b-a37b-91ef52c1c7b3.jpg",
        "oracle_text": "Whenever you cast a creature spell, draw a card.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_beast_whisperer_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 374
        },
        "scryfall_card_id": "91b11e18-e29b-4b3b-a37b-91ef52c1c7b3",
        "artist_name": "Pete Venters",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/1/91b11e18-e29b-4b3b-a37b-91ef52c1c7b3.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_wood_elves",
        "name": "Wood Elves",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Elf Scout",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/d/e/de62160b-3a29-48ed-9dfc-fd1464147f35.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/e/de62160b-3a29-48ed-9dfc-fd1464147f35.jpg",
        "oracle_text": "When this creature enters, search your library for a Forest card, put that card onto the battlefield, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_wood_elves_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 410
        },
        "scryfall_card_id": "de62160b-3a29-48ed-9dfc-fd1464147f35",
        "artist_name": "Rebecca Guay",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/e/de62160b-3a29-48ed-9dfc-fd1464147f35.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_burnished_hart",
        "name": "Burnished Hart",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact Creature — Elk",
        "main_types": [
          "Artifact",
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/64f949db-07bd-4842-bc01-438158e640a8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/64f949db-07bd-4842-bc01-438158e640a8.jpg",
        "oracle_text": "{3}, Sacrifice this creature: Search your library for up to two basic land cards, put them onto the battlefield tapped, then shuffle.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_burnished_hart_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 50
        },
        "scryfall_card_id": "64f949db-07bd-4842-bc01-438158e640a8",
        "artist_name": "Yeong-Hao Han",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/64f949db-07bd-4842-bc01-438158e640a8.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_solemn_simulacrum",
        "name": "Solemn Simulacrum",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Artifact Creature — Golem",
        "main_types": [
          "Artifact",
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/d/c/dceabd88-d8e0-4e19-a625-e8c5b1a2a33a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/c/dceabd88-d8e0-4e19-a625-e8c5b1a2a33a.jpg",
        "oracle_text": "When this creature enters, you may search your library for a basic land card, put that card onto the battlefield tapped, then shuffle.\nWhen this creature dies, you may draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_solemn_simulacrum_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 86
        },
        "scryfall_card_id": "dceabd88-d8e0-4e19-a625-e8c5b1a2a33a",
        "artist_name": "Randy Gallegos",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/c/dceabd88-d8e0-4e19-a625-e8c5b1a2a33a.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_sol_ring",
        "name": "Sol Ring",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "oracle_text": "{T}: Add {C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sol_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 122
        },
        "scryfall_card_id": "120e2b4b-afc7-4bf0-a09f-568e08f6bd8f",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg"
      },
      {
        "cardId": "card_precon_arcane_signet",
        "name": "Arcane Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_arcane_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 158
        },
        "scryfall_card_id": "7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg"
      },
      {
        "cardId": "card_precon_gruul_signet",
        "name": "Gruul Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/8/0/8035ddec-abe3-4ccc-807b-21a3bb3578af.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/0/8035ddec-abe3-4ccc-807b-21a3bb3578af.jpg",
        "oracle_text": "{1}, {T}: Add {R}{G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_gruul_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 194
        },
        "scryfall_card_id": "8035ddec-abe3-4ccc-807b-21a3bb3578af",
        "artist_name": "Efrem Palacios",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/0/8035ddec-abe3-4ccc-807b-21a3bb3578af.jpg"
      },
      {
        "cardId": "card_precon_talisman_of_impulse",
        "name": "Talisman of Impulse",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 1.3,
        "image_url": "https://cards.scryfall.io/normal/front/4/1/4116fe25-dc81-4a57-8ce6-4cbcfe28ae81.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/1/4116fe25-dc81-4a57-8ce6-4cbcfe28ae81.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {R} or {G}. This artifact deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_talisman_of_impulse_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 230
        },
        "scryfall_card_id": "4116fe25-dc81-4a57-8ce6-4cbcfe28ae81",
        "artist_name": "Mike Dringenberg",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/1/4116fe25-dc81-4a57-8ce6-4cbcfe28ae81.jpg"
      },
      {
        "cardId": "card_precon_gilded_lotus",
        "name": "Gilded Lotus",
        "mana_cost": "{5}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 2.1,
        "image_url": "https://cards.scryfall.io/normal/front/8/7/8737ee71-d1c1-4977-a509-c2c121f7ac4c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/7/8737ee71-d1c1-4977-a509-c2c121f7ac4c.jpg",
        "oracle_text": "{T}: Add three mana of any one color.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_gilded_lotus_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 266
        },
        "scryfall_card_id": "8737ee71-d1c1-4977-a509-c2c121f7ac4c",
        "artist_name": "Merlin G.G",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/7/8737ee71-d1c1-4977-a509-c2c121f7ac4c.jpg"
      },
      {
        "cardId": "card_precon_hedron_archive",
        "name": "Hedron Archive",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/6/7/677bf9ff-4e4b-495d-b56a-ed0f26c469ca.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/7/677bf9ff-4e4b-495d-b56a-ed0f26c469ca.jpg",
        "oracle_text": "{T}: Add {C}{C}.\n{2}, {T}, Sacrifice this artifact: Draw two cards.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_hedron_archive_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 302
        },
        "scryfall_card_id": "677bf9ff-4e4b-495d-b56a-ed0f26c469ca",
        "artist_name": "Craig J Spearing",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/7/677bf9ff-4e4b-495d-b56a-ed0f26c469ca.jpg"
      },
      {
        "cardId": "card_precon_dreamstone_hedron",
        "name": "Dreamstone Hedron",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/0/c/0c47168a-fb41-43e7-b878-b564d82b5644.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/c/0c47168a-fb41-43e7-b878-b564d82b5644.jpg",
        "oracle_text": "{T}: Add {C}{C}{C}.\n{3}, {T}, Sacrifice this artifact: Draw three cards.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dreamstone_hedron_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 338
        },
        "scryfall_card_id": "0c47168a-fb41-43e7-b878-b564d82b5644",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/c/0c47168a-fb41-43e7-b878-b564d82b5644.jpg"
      },
      {
        "cardId": "card_precon_thran_dynamo",
        "name": "Thran Dynamo",
        "mana_cost": "{4}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 2.8,
        "image_url": "https://cards.scryfall.io/normal/front/f/e/fe8120f4-392c-492d-a6db-47576f02328f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/e/fe8120f4-392c-492d-a6db-47576f02328f.jpg",
        "oracle_text": "{T}: Add {C}{C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_thran_dynamo_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 374
        },
        "scryfall_card_id": "fe8120f4-392c-492d-a6db-47576f02328f",
        "artist_name": "Ron Spears",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/e/fe8120f4-392c-492d-a6db-47576f02328f.jpg"
      },
      {
        "cardId": "card_precon_mind_s_eye",
        "name": "Mind's Eye",
        "mana_cost": "{5}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 4.2,
        "image_url": "https://cards.scryfall.io/normal/front/f/d/fdac5c59-f148-4037-8cf3-30a09ba8339c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/d/fdac5c59-f148-4037-8cf3-30a09ba8339c.jpg",
        "oracle_text": "Whenever an opponent draws a card, you may pay {1}. If you do, draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_mind_s_eye_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 410
        },
        "scryfall_card_id": "fdac5c59-f148-4037-8cf3-30a09ba8339c",
        "artist_name": "Karl Kopinski",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/d/fdac5c59-f148-4037-8cf3-30a09ba8339c.jpg"
      },
      {
        "cardId": "card_precon_staff_of_nin",
        "name": "Staff of Nin",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/6/9/69b7381a-ec4a-4f1b-b81c-bdf9f9d64f31.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/9/69b7381a-ec4a-4f1b-b81c-bdf9f9d64f31.jpg",
        "oracle_text": "At the beginning of your upkeep, draw a card.\n{T}: This artifact deals 1 damage to any target.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_staff_of_nin_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 446
        },
        "scryfall_card_id": "69b7381a-ec4a-4f1b-b81c-bdf9f9d64f31",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/9/69b7381a-ec4a-4f1b-b81c-bdf9f9d64f31.jpg"
      },
      {
        "cardId": "card_precon_the_immortal_sun",
        "name": "The Immortal Sun",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Legendary Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "mythic",
        "price_usd": 18,
        "image_url": "https://cards.scryfall.io/normal/front/5/e/5e92b0d5-b171-4096-b1bb-65755db73b73.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/e/5e92b0d5-b171-4096-b1bb-65755db73b73.jpg",
        "oracle_text": "Players can't activate planeswalkers' loyalty abilities.\nAt the beginning of your draw step, draw an additional card.\nSpells you cast cost {1} less to cast.\nCreatures you control get +1/+1.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_the_immortal_sun_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 482
        },
        "scryfall_card_id": "5e92b0d5-b171-4096-b1bb-65755db73b73",
        "artist_name": "Kieran Yanner",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/e/5e92b0d5-b171-4096-b1bb-65755db73b73.jpg"
      },
      {
        "cardId": "card_precon_coveted_jewel",
        "name": "Coveted Jewel",
        "mana_cost": "{6}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 0.65,
        "image_url": "https://cards.scryfall.io/normal/front/f/8/f83ed433-fae3-4fa5-acad-bb8a5b535ce3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/8/f83ed433-fae3-4fa5-acad-bb8a5b535ce3.jpg",
        "oracle_text": "When this artifact enters, draw three cards.\n{T}: Add three mana of any one color.\nWhenever one or more creatures an opponent controls attack you and aren't blocked, that player draws three cards and gains control of this artifact. Untap it.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_coveted_jewel_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 518
        },
        "scryfall_card_id": "f83ed433-fae3-4fa5-acad-bb8a5b535ce3",
        "artist_name": "Jason A. Engle",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/8/f83ed433-fae3-4fa5-acad-bb8a5b535ce3.jpg"
      },
      {
        "cardId": "card_precon_unnatural_growth",
        "name": "Unnatural Growth",
        "mana_cost": "{1}{G}{G}{G}{G}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "mythic",
        "price_usd": 4.5,
        "image_url": "https://cards.scryfall.io/normal/front/6/b/6b30090a-17b1-4e4d-a70c-bd232b5b3316.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/b/6b30090a-17b1-4e4d-a70c-bd232b5b3316.jpg",
        "oracle_text": "At the beginning of each combat, double the power and toughness of each creature you control until end of turn.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_unnatural_growth_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 554
        },
        "scryfall_card_id": "6b30090a-17b1-4e4d-a70c-bd232b5b3316",
        "artist_name": "Alex Ross",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/b/6b30090a-17b1-4e4d-a70c-bd232b5b3316.jpg"
      },
      {
        "cardId": "card_precon_berserkers__onslaught",
        "name": "Berserkers' Onslaught",
        "mana_cost": "{3}{R}{R}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/ee571a78-16b2-40ba-92b2-87c1bf4b39bc.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/ee571a78-16b2-40ba-92b2-87c1bf4b39bc.jpg",
        "oracle_text": "Attacking creatures you control have double strike.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_berserkers__onslaught_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 590
        },
        "scryfall_card_id": "ee571a78-16b2-40ba-92b2-87c1bf4b39bc",
        "artist_name": "Zoltan Boros",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/ee571a78-16b2-40ba-92b2-87c1bf4b39bc.jpg"
      },
      {
        "cardId": "card_precon_garruk_s_uprising",
        "name": "Garruk's Uprising",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "uncommon",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/b/5/b58c4033-f764-42f6-966f-b7202a2babbf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/5/b58c4033-f764-42f6-966f-b7202a2babbf.jpg",
        "oracle_text": "When this enchantment enters, if you control a creature with power 4 or greater, draw a card.\nCreatures you control have trample. (Each of those creatures can deal excess combat damage to the player or planeswalker it's attacking.)\nWhenever a creature you control with power 4 or greater enters, draw a card.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_garruk_s_uprising_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 626
        },
        "scryfall_card_id": "b58c4033-f764-42f6-966f-b7202a2babbf",
        "artist_name": "Wisnu Tan",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/5/b58c4033-f764-42f6-966f-b7202a2babbf.jpg"
      },
      {
        "cardId": "card_precon_warstorm_surge",
        "name": "Warstorm Surge",
        "mana_cost": "{5}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/0/9/09b7729f-31ba-42d3-97b4-c8f8a13de264.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/9/09b7729f-31ba-42d3-97b4-c8f8a13de264.jpg",
        "oracle_text": "Whenever a creature you control enters, it deals damage equal to its power to any target.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_warstorm_surge_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 662
        },
        "scryfall_card_id": "09b7729f-31ba-42d3-97b4-c8f8a13de264",
        "artist_name": "Raymond Swanland",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/9/09b7729f-31ba-42d3-97b4-c8f8a13de264.jpg"
      },
      {
        "cardId": "card_precon_sunbird_s_invocation",
        "name": "Sunbird's Invocation",
        "mana_cost": "{5}{R}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/5/1512eddf-7a24-4f0a-967f-85e51cc08907.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/5/1512eddf-7a24-4f0a-967f-85e51cc08907.jpg",
        "oracle_text": "Whenever you cast a spell from your hand, reveal the top X cards of your library, where X is that spell's mana value. You may cast a spell with mana value X or less from among cards revealed this way without paying its mana cost. Put the rest on the bottom of your library in a random order.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_sunbird_s_invocation_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 698
        },
        "scryfall_card_id": "1512eddf-7a24-4f0a-967f-85e51cc08907",
        "artist_name": "Jorge Jacinto",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/5/1512eddf-7a24-4f0a-967f-85e51cc08907.jpg"
      },
      {
        "cardId": "card_precon_outpost_siege",
        "name": "Outpost Siege",
        "mana_cost": "{3}{R}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/8/8/880f6602-f335-4ad8-9e2f-f32b6d715f72.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/8/880f6602-f335-4ad8-9e2f-f32b6d715f72.jpg",
        "oracle_text": "As this enchantment enters, choose Khans or Dragons.\n• Khans — At the beginning of your upkeep, exile the top card of your library. Until end of turn, you may play that card.\n• Dragons — Whenever a creature you control leaves the battlefield, this enchantment deals 1 damage to any target.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_outpost_siege_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 734
        },
        "scryfall_card_id": "880f6602-f335-4ad8-9e2f-f32b6d715f72",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/8/880f6602-f335-4ad8-9e2f-f32b6d715f72.jpg"
      },
      {
        "cardId": "card_precon_greater_good",
        "name": "Greater Good",
        "mana_cost": "{2}{G}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 5.2,
        "image_url": "https://cards.scryfall.io/normal/front/9/6/96bd83fe-ae97-4c5c-9e1e-3c48f624b24b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/6/96bd83fe-ae97-4c5c-9e1e-3c48f624b24b.jpg",
        "oracle_text": "Sacrifice a creature: Draw cards equal to the sacrificed creature's power, then discard three cards.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_greater_good_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 770
        },
        "scryfall_card_id": "96bd83fe-ae97-4c5c-9e1e-3c48f624b24b",
        "artist_name": "Mathias Kollros",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/6/96bd83fe-ae97-4c5c-9e1e-3c48f624b24b.jpg"
      },
      {
        "cardId": "card_precon_lurking_predators",
        "name": "Lurking Predators",
        "mana_cost": "{4}{G}{G}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 4.8,
        "image_url": "https://cards.scryfall.io/normal/front/6/d/6dd20d13-3c80-4585-b57b-9219ae7f1acb.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/d/6dd20d13-3c80-4585-b57b-9219ae7f1acb.jpg",
        "oracle_text": "Whenever an opponent casts a spell, reveal the top card of your library. If it's a creature card, put it onto the battlefield. Otherwise, you may put that card on the bottom of your library.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_lurking_predators_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 806
        },
        "scryfall_card_id": "6dd20d13-3c80-4585-b57b-9219ae7f1acb",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/d/6dd20d13-3c80-4585-b57b-9219ae7f1acb.jpg"
      },
      {
        "cardId": "card_precon_beast_within",
        "name": "Beast Within",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/4/4/44e63c67-f7ae-4481-a27d-648fd4e98560.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/4/44e63c67-f7ae-4481-a27d-648fd4e98560.jpg",
        "oracle_text": "Destroy target permanent. Its controller creates a 3/3 green Beast creature token.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_beast_within_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 50
        },
        "scryfall_card_id": "44e63c67-f7ae-4481-a27d-648fd4e98560",
        "artist_name": "Dave Allsop",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/4/44e63c67-f7ae-4481-a27d-648fd4e98560.jpg"
      },
      {
        "cardId": "card_precon_chaos_warp",
        "name": "Chaos Warp",
        "mana_cost": "{2}{R}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.25,
        "image_url": "https://cards.scryfall.io/normal/front/f/6/f690eaac-11ce-4588-859e-5152b4b06b5b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/6/f690eaac-11ce-4588-859e-5152b4b06b5b.jpg",
        "oracle_text": "The owner of target permanent shuffles it into their library, then reveals the top card of their library. If it's a permanent card, they put it onto the battlefield.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_chaos_warp_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 86
        },
        "scryfall_card_id": "f690eaac-11ce-4588-859e-5152b4b06b5b",
        "artist_name": "Trevor Claxton",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/6/f690eaac-11ce-4588-859e-5152b4b06b5b.jpg"
      },
      {
        "cardId": "card_precon_heroic_intervention",
        "name": "Heroic Intervention",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg",
        "oracle_text": "Permanents you control gain hexproof and indestructible until end of turn.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_heroic_intervention_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 122
        },
        "scryfall_card_id": "5fb701f6-bfad-4b43-9a0f-85496973d849",
        "artist_name": "Jack Kirby & Steve Ditko",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/f/5fb701f6-bfad-4b43-9a0f-85496973d849.jpg"
      },
      {
        "cardId": "card_precon_blasphemous_act",
        "name": "Blasphemous Act",
        "mana_cost": "{8}{R}",
        "cmc": 9,
        "mana_value": 9,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 3.8,
        "image_url": "https://cards.scryfall.io/normal/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg",
        "oracle_text": "This spell costs {1} less to cast for each creature on the battlefield.\nBlasphemous Act deals 13 damage to each creature.",
        "colors": [
          "R"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_blasphemous_act_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 158
        },
        "scryfall_card_id": "fc048207-502a-478c-9195-5e20382652af",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/c/fc048207-502a-478c-9195-5e20382652af.jpg"
      },
      {
        "cardId": "card_precon_cultivate",
        "name": "Cultivate",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg",
        "oracle_text": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cultivate_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 194
        },
        "scryfall_card_id": "96701694-eeff-42de-b1c7-84420ba0c198",
        "artist_name": "Néstor Ossandón Leal",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/6/96701694-eeff-42de-b1c7-84420ba0c198.jpg"
      },
      {
        "cardId": "card_precon_kodama_s_reach",
        "name": "Kodama's Reach",
        "mana_cost": "{2}{G}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery — Arcane",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "common",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg",
        "oracle_text": "Search your library for up to two basic land cards, reveal those cards, put one onto the battlefield tapped and the other into your hand, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kodama_s_reach_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 230
        },
        "scryfall_card_id": "b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/5/b5ee6a4c-511e-4c0f-9f36-0e31c5dd793d.jpg"
      },
      {
        "cardId": "card_precon_nature_s_lore",
        "name": "Nature's Lore",
        "mana_cost": "{1}{G}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "common",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/3/430ab1e8-0fb9-48ed-8a49-b151b660de6a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/3/430ab1e8-0fb9-48ed-8a49-b151b660de6a.jpg",
        "oracle_text": "Search your library for a Forest card, put that card onto the battlefield, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_nature_s_lore_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 266
        },
        "scryfall_card_id": "430ab1e8-0fb9-48ed-8a49-b151b660de6a",
        "artist_name": "Terese Nielsen",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/3/430ab1e8-0fb9-48ed-8a49-b151b660de6a.jpg"
      },
      {
        "cardId": "card_precon_skyshroud_claim",
        "name": "Skyshroud Claim",
        "mana_cost": "{3}{G}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "common",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/8/6/860c0808-3ec1-4182-bf83-783720a02780.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/6/860c0808-3ec1-4182-bf83-783720a02780.jpg",
        "oracle_text": "Search your library for up to two Forest cards, put them onto the battlefield, then shuffle.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_skyshroud_claim_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 302
        },
        "scryfall_card_id": "860c0808-3ec1-4182-bf83-783720a02780",
        "artist_name": "Anna Steinbauer",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/6/860c0808-3ec1-4182-bf83-783720a02780.jpg"
      },
      {
        "cardId": "card_precon_rishkar_s_expertise",
        "name": "Rishkar's Expertise",
        "mana_cost": "{4}{G}{G}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 3.2,
        "image_url": "https://cards.scryfall.io/normal/front/9/5/9542c2ea-5ac9-400a-80f8-3486695f024e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/5/9542c2ea-5ac9-400a-80f8-3486695f024e.jpg",
        "oracle_text": "Draw cards equal to the greatest power among creatures you control.\nYou may cast a spell with mana value 5 or less from your hand without paying its mana cost.",
        "colors": [
          "G"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rishkar_s_expertise_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 338
        },
        "scryfall_card_id": "9542c2ea-5ac9-400a-80f8-3486695f024e",
        "artist_name": "Magali Villeneuve",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/5/9542c2ea-5ac9-400a-80f8-3486695f024e.jpg"
      },
      {
        "cardId": "card_command_tower",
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
        "image_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_command_tower_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 50
        },
        "scryfall_card_id": "bf5dafb0-4fb1-470d-85ce-88f3ae32340b",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg"
      },
      {
        "cardId": "card_precon_stomping_ground",
        "name": "Stomping Ground",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Mountain Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 13.5,
        "image_url": "https://cards.scryfall.io/normal/front/4/c/4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/c/4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14.jpg",
        "oracle_text": "({T}: Add {R} or {G}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_stomping_ground_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 86
        },
        "scryfall_card_id": "4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14",
        "artist_name": "Min Yum",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/c/4c5e0fa3-63db-4b1e-bc15-dcb0ae80db14.jpg"
      },
      {
        "cardId": "card_precon_rootbound_crag",
        "name": "Rootbound Crag",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/5/d/5dfbf5cb-ce19-4124-9dad-522809487faa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/d/5dfbf5cb-ce19-4124-9dad-522809487faa.jpg",
        "oracle_text": "This land enters tapped unless you control a Mountain or a Forest.\n{T}: Add {R} or {G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rootbound_crag_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 122
        },
        "scryfall_card_id": "5dfbf5cb-ce19-4124-9dad-522809487faa",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/d/5dfbf5cb-ce19-4124-9dad-522809487faa.jpg"
      },
      {
        "cardId": "card_precon_karplusan_forest",
        "name": "Karplusan Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.8,
        "image_url": "https://cards.scryfall.io/normal/front/3/c/3c7740b9-f2a9-40fc-b865-ce040f947212.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/c/3c7740b9-f2a9-40fc-b865-ce040f947212.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {R} or {G}. This land deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_karplusan_forest_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 158
        },
        "scryfall_card_id": "3c7740b9-f2a9-40fc-b865-ce040f947212",
        "artist_name": "Nicola Leonard",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/c/3c7740b9-f2a9-40fc-b865-ce040f947212.jpg"
      },
      {
        "cardId": "card_precon_spire_garden",
        "name": "Spire Garden",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 5.2,
        "image_url": "https://cards.scryfall.io/normal/front/6/4/64943615-7543-4acd-a884-22ece8f0ed3e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/4/64943615-7543-4acd-a884-22ece8f0ed3e.jpg",
        "oracle_text": "This land enters tapped unless you have two or more opponents.\n{T}: Add {R} or {G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_spire_garden_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 194
        },
        "scryfall_card_id": "64943615-7543-4acd-a884-22ece8f0ed3e",
        "artist_name": "Darek Zabrocki",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/4/64943615-7543-4acd-a884-22ece8f0ed3e.jpg"
      },
      {
        "cardId": "card_precon_game_trail",
        "name": "Game Trail",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/4/d/4d0376e3-a1ae-4935-b392-2cb4ccd0d9a7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/d/4d0376e3-a1ae-4935-b392-2cb4ccd0d9a7.jpg",
        "oracle_text": "As this land enters, you may reveal a Mountain or Forest card from your hand. If you don't, this land enters tapped.\n{T}: Add {R} or {G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_game_trail_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 230
        },
        "scryfall_card_id": "4d0376e3-a1ae-4935-b392-2cb4ccd0d9a7",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/d/4d0376e3-a1ae-4935-b392-2cb4ccd0d9a7.jpg"
      },
      {
        "cardId": "card_precon_cinder_glade",
        "name": "Cinder Glade",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Mountain Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/b/1b5d2e9c-dd93-49ae-9a03-77c13c5ec298.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/b/1b5d2e9c-dd93-49ae-9a03-77c13c5ec298.jpg",
        "oracle_text": "({T}: Add {R} or {G}.)\nThis land enters tapped unless you control two or more basic lands.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cinder_glade_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 266
        },
        "scryfall_card_id": "1b5d2e9c-dd93-49ae-9a03-77c13c5ec298",
        "artist_name": "Titus Lunter",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/b/1b5d2e9c-dd93-49ae-9a03-77c13c5ec298.jpg"
      },
      {
        "cardId": "card_precon_mossfire_valley",
        "name": "Mossfire Valley",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/4/f/4f29515c-8554-404a-b3a2-3d868659b687.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/f/4f29515c-8554-404a-b3a2-3d868659b687.jpg",
        "oracle_text": "{1}, {T}: Add {R}{G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_mossfire_valley_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 302
        },
        "scryfall_card_id": "4f29515c-8554-404a-b3a2-3d868659b687",
        "artist_name": "Sarah Finnigan",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/f/4f29515c-8554-404a-b3a2-3d868659b687.jpg"
      },
      {
        "cardId": "card_precon_temple_of_abandon",
        "name": "Temple of Abandon",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/1/f/1f539604-8847-45c7-9934-532583c42eab.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/f/1f539604-8847-45c7-9934-532583c42eab.jpg",
        "oracle_text": "This land enters tapped.\nWhen this land enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)\n{T}: Add {R} or {G}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_temple_of_abandon_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 338
        },
        "scryfall_card_id": "1f539604-8847-45c7-9934-532583c42eab",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/f/1f539604-8847-45c7-9934-532583c42eab.jpg"
      },
      {
        "cardId": "card_precon_rogue_s_passage",
        "name": "Rogue's Passage",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/9/f/9f7675e6-bde2-4490-9f7a-809f3f49d6fd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/f/9f7675e6-bde2-4490-9f7a-809f3f49d6fd.jpg",
        "oracle_text": "{T}: Add {C}.\n{4}, {T}: Target creature can't be blocked this turn.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_rogue_s_passage_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 374
        },
        "scryfall_card_id": "9f7675e6-bde2-4490-9f7a-809f3f49d6fd",
        "artist_name": "Christine Choi",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/f/9f7675e6-bde2-4490-9f7a-809f3f49d6fd.jpg"
      },
      {
        "cardId": "card_precon_kessig_wolf_run",
        "name": "Kessig Wolf Run",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/4/a/4a8447fe-7368-470a-911a-1083ec6cc831.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/a/4a8447fe-7368-470a-911a-1083ec6cc831.jpg",
        "oracle_text": "{T}: Add {C}.\n{X}{R}{G}, {T}: Target creature gets +X/+0 and gains trample until end of turn.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kessig_wolf_run_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 410
        },
        "scryfall_card_id": "4a8447fe-7368-470a-911a-1083ec6cc831",
        "artist_name": "Eytan Zana",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/a/4a8447fe-7368-470a-911a-1083ec6cc831.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 446
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 482
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 518
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 554
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 590
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 626
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 662
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 698
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 734
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 770
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 806
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 842
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 878
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_13",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 914
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_14",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 950
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_15",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 986
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_16",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1022
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_17",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1058
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_18",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1094
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_19",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1130
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_20",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1166
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_mountain",
        "name": "Mountain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Mountain",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg",
        "oracle_text": "({T}: Add {R}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_mountain_21",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1202
        },
        "scryfall_card_id": "c5a93b1c-51aa-483c-b33b-76b5a74a067d",
        "artist_name": "Heather Hudson",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5a93b1c-51aa-483c-b33b-76b5a74a067d.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1238
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1274
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1310
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1346
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1382
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1418
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1454
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1490
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1526
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1562
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1598
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1634
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1670
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_13",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1706
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_14",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1742
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_15",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1778
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_16",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1814
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_17",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1850
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_18",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1886
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_19",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1922
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_20",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1958
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_21",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1994
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_22",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 2030
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      },
      {
        "cardId": "card_precon_forest",
        "name": "Forest",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Forest",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg",
        "oracle_text": "({T}: Add {G}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_forest_23",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 2066
        },
        "scryfall_card_id": "df5d894f-ead3-4077-94a0-765b1159a34a",
        "artist_name": "Pat Lewis",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/f/df5d894f-ead3-4077-94a0-765b1159a34a.jpg"
      }
    ],
    "piles": [
      {
        "id": "pile_commander",
        "title": "Commander Zone",
        "x": 40,
        "y": 50
      },
      {
        "id": "pile_creatures",
        "title": "Creatures",
        "x": 240,
        "y": 50
      },
      {
        "id": "pile_spells",
        "title": "Instants & Sorceries",
        "x": 480,
        "y": 50
      },
      {
        "id": "pile_permanents",
        "title": "Artifacts & Enchantments",
        "x": 720,
        "y": 50
      },
      {
        "id": "pile_lands",
        "title": "Mana Base",
        "x": 960,
        "y": 50
      }
    ],
    "totalCards": 100
  },
  {
    "id": "precon_blood_rites",
    "name": "Blood Rites",
    "setName": "The Lost Caverns of Ixalan",
    "setCode": "LCC",
    "releaseYear": 2023,
    "format": "Commander",
    "commanderName": "Clavileño, First of the Blessed",
    "commanderCardId": "card_precon_clavileno__first_of_the_blessed",
    "colors": [
      "W",
      "B"
    ],
    "price_usd": 54,
    "coverArt": "https://cards.scryfall.io/art_crop/front/9/f/9f55b648-b1ec-407a-a0c7-7647755793d1.jpg",
    "description": "Sacrifice devout vampire zealots to draw cards and resurrect them as 4/3 flying Demon Vampire horrors.",
    "cards": [
      {
        "cardId": "card_precon_clavile_o__first_of_the_blessed",
        "name": "Clavileño, First of the Blessed",
        "mana_cost": "{1}{W}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Vampire Cleric",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 4.5,
        "image_url": "https://cards.scryfall.io/normal/front/9/f/9f55b648-b1ec-407a-a0c7-7647755793d1.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/f/9f55b648-b1ec-407a-a0c7-7647755793d1.jpg",
        "oracle_text": "Whenever you attack, target attacking Vampire that isn't a Demon becomes a Demon in addition to its other types. It gains \"When this creature dies, draw a card and create a tapped 4/3 white and black Vampire Demon creature token with flying.\"",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": true,
        "isSideboard": false,
        "instanceId": "card_precon_clavile_o__first_of_the_blessed_0",
        "pileId": "pile_commander",
        "position": {
          "x": 40,
          "y": 50
        },
        "scryfall_card_id": "9f55b648-b1ec-407a-a0c7-7647755793d1",
        "artist_name": "Matt Stewart",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/f/9f55b648-b1ec-407a-a0c7-7647755793d1.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_sheoldred",
        "name": "Sheoldred, the Apocalypse",
        "mana_cost": "{2}{B}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Phyrexian Praetor",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 78,
        "image_url": "https://cards.scryfall.io/normal/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "oracle_text": "Deathtouch\nWhenever you draw a card, you gain 2 life.\nWhenever an opponent draws a card, they lose 2 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sheoldred_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 50
        },
        "scryfall_card_id": "c68629ff-72b3-40a2-b578-cddb6ddb4ccf",
        "artist_name": "Nicky Barkla",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/6/c68629ff-72b3-40a2-b578-cddb6ddb4ccf.jpg",
        "power": "4",
        "toughness": "5"
      },
      {
        "cardId": "card_esper_sentinel",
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
        "image_url": "https://cards.scryfall.io/normal/front/8/b/8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/b/8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032.jpg",
        "oracle_text": "Whenever an opponent casts their first noncreature spell each turn, draw a card unless that player pays {X}, where X is this creature's power.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_esper_sentinel_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 50
        },
        "scryfall_card_id": "8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/b/8b5a916f-a6f2-4e89-b38f-7e5bc0c2e032.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_thoughtseize",
        "name": "Thoughtseize",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "mythic",
        "price_usd": 16.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/e/5e85d5db-ced3-406d-90d2-e506a9332468.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/e/5e85d5db-ced3-406d-90d2-e506a9332468.jpg",
        "oracle_text": "Target player reveals their hand. You choose a nonland card from it. That player discards that card. You lose 2 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_thoughtseize_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 50
        },
        "scryfall_card_id": "5e85d5db-ced3-406d-90d2-e506a9332468",
        "artist_name": "William Tempest",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/e/5e85d5db-ced3-406d-90d2-e506a9332468.jpg"
      },
      {
        "cardId": "card_precon_elenda__the_dusk_rose",
        "name": "Elenda, the Dusk Rose",
        "mana_cost": "{2}{W}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Legendary Creature — Vampire Knight",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 4.5,
        "image_url": "https://cards.scryfall.io/normal/front/7/8/783d4f17-ce50-41f8-a6e7-29eb2ee143f0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/8/783d4f17-ce50-41f8-a6e7-29eb2ee143f0.jpg",
        "oracle_text": "Lifelink\nWhenever another creature dies, put a +1/+1 counter on Elenda.\nWhen Elenda dies, create X 1/1 white Vampire creature tokens with lifelink, where X is Elenda's power.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_elenda__the_dusk_rose_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 86
        },
        "scryfall_card_id": "783d4f17-ce50-41f8-a6e7-29eb2ee143f0",
        "artist_name": "Chris Rahn",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/8/783d4f17-ce50-41f8-a6e7-29eb2ee143f0.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_vito__thorn_of_the_dusk_rose",
        "name": "Vito, Thorn of the Dusk Rose",
        "mana_cost": "{2}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Vampire Cleric",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 4.1,
        "image_url": "https://cards.scryfall.io/normal/front/0/e/0e2c92c5-5f6f-4512-ae51-428b08a34fa2.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/e/0e2c92c5-5f6f-4512-ae51-428b08a34fa2.jpg",
        "oracle_text": "Whenever you gain life, target opponent loses that much life.\n{3}{B}{B}: Creatures you control gain lifelink until end of turn.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_vito__thorn_of_the_dusk_rose_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 122
        },
        "scryfall_card_id": "0e2c92c5-5f6f-4512-ae51-428b08a34fa2",
        "artist_name": "Lie Setiawan",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/e/0e2c92c5-5f6f-4512-ae51-428b08a34fa2.jpg",
        "power": "1",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_cordial_vampire",
        "name": "Cordial Vampire",
        "mana_cost": "{B}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Vampire",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 3.2,
        "image_url": "https://cards.scryfall.io/normal/front/a/9/a90a1c44-ee0f-4c12-bfaf-6f371bcce167.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/9/a90a1c44-ee0f-4c12-bfaf-6f371bcce167.jpg",
        "oracle_text": "Whenever this creature or another creature dies, put a +1/+1 counter on each Vampire you control.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cordial_vampire_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 158
        },
        "scryfall_card_id": "a90a1c44-ee0f-4c12-bfaf-6f371bcce167",
        "artist_name": "Winona Nelson",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/9/a90a1c44-ee0f-4c12-bfaf-6f371bcce167.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_captivating_vampire",
        "name": "Captivating Vampire",
        "mana_cost": "{1}{B}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Vampire",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/f/9/f99b0735-cc3c-48dc-a7ad-b7d9eea45e54.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/9/f99b0735-cc3c-48dc-a7ad-b7d9eea45e54.jpg",
        "oracle_text": "Other Vampire creatures you control get +1/+1.\nTap five untapped Vampires you control: Gain control of target creature. It becomes a Vampire in addition to its other types.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_captivating_vampire_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 194
        },
        "scryfall_card_id": "f99b0735-cc3c-48dc-a7ad-b7d9eea45e54",
        "artist_name": "Eric Deschamps",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/9/f99b0735-cc3c-48dc-a7ad-b7d9eea45e54.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_dusk_legion_lieutenant",
        "name": "Legion Lieutenant",
        "mana_cost": "{W}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Vampire Knight",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/3/3/33f7ff99-65d6-4e97-bdfa-b6e6eac0588f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/3/33f7ff99-65d6-4e97-bdfa-b6e6eac0588f.jpg",
        "oracle_text": "Other Vampires you control get +1/+1.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dusk_legion_lieutenant_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 230
        },
        "scryfall_card_id": "33f7ff99-65d6-4e97-bdfa-b6e6eac0588f",
        "artist_name": "Zezhou Chen",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/3/33f7ff99-65d6-4e97-bdfa-b6e6eac0588f.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_drana__liberator_of_malakir",
        "name": "Drana, Liberator of Malakir",
        "mana_cost": "{1}{B}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Legendary Creature — Vampire Ally",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/d/3/d3f6ed18-eb6f-4d07-8660-cf7c074c87cd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/3/d3f6ed18-eb6f-4d07-8660-cf7c074c87cd.jpg",
        "oracle_text": "Flying, first strike\nWhenever Drana deals combat damage to a player, put a +1/+1 counter on each attacking creature you control.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_drana__liberator_of_malakir_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 266
        },
        "scryfall_card_id": "d3f6ed18-eb6f-4d07-8660-cf7c074c87cd",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/3/d3f6ed18-eb6f-4d07-8660-cf7c074c87cd.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_champion_of_dusk",
        "name": "Champion of Dusk",
        "mana_cost": "{3}{B}{B}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Creature — Vampire Knight",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 0.65,
        "image_url": "https://cards.scryfall.io/normal/front/a/0/a0009f87-532b-4b75-b9ce-fb9d93c7671f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/0/a0009f87-532b-4b75-b9ce-fb9d93c7671f.jpg",
        "oracle_text": "When this creature enters, you draw X cards and you lose X life, where X is the number of Vampires you control.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_champion_of_dusk_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 302
        },
        "scryfall_card_id": "a0009f87-532b-4b75-b9ce-fb9d93c7671f",
        "artist_name": "Josh Hass",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/0/a0009f87-532b-4b75-b9ce-fb9d93c7671f.jpg",
        "power": "4",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_twilight_prophet",
        "name": "Twilight Prophet",
        "mana_cost": "{2}{B}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Vampire Cleric",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 7.2,
        "image_url": "https://cards.scryfall.io/normal/front/9/b/9bb7516a-37e3-484b-9c6b-f730f42c8941.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/b/9bb7516a-37e3-484b-9c6b-f730f42c8941.jpg",
        "oracle_text": "Flying\nAscend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)\nAt the beginning of your upkeep, if you have the city's blessing, reveal the top card of your library and put it into your hand. Each opponent loses X life and you gain X life, where X is that card's mana value.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_twilight_prophet_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 338
        },
        "scryfall_card_id": "9bb7516a-37e3-484b-9c6b-f730f42c8941",
        "artist_name": "Seb McKinnon",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/b/9bb7516a-37e3-484b-9c6b-f730f42c8941.jpg",
        "power": "2",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_vampire_nighthawk",
        "name": "Vampire Nighthawk",
        "mana_cost": "{1}{B}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Vampire Shaman",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/c/9/c98ccdac-3c6f-464f-962d-73fd4b8c597f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/9/c98ccdac-3c6f-464f-962d-73fd4b8c597f.jpg",
        "oracle_text": "Flying\nDeathtouch (Any amount of damage this deals to a creature is enough to destroy it.)\nLifelink (Damage dealt by this creature also causes you to gain that much life.)",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_vampire_nighthawk_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 374
        },
        "scryfall_card_id": "c98ccdac-3c6f-464f-962d-73fd4b8c597f",
        "artist_name": "Jason Chan",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/9/c98ccdac-3c6f-464f-962d-73fd4b8c597f.jpg",
        "power": "2",
        "toughness": "3"
      },
      {
        "cardId": "card_precon_crossway_troublemakers",
        "name": "Crossway Troublemakers",
        "mana_cost": "{5}{B}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Creature — Vampire",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 3.8,
        "image_url": "https://cards.scryfall.io/normal/front/9/5/95ef4f86-9b96-4181-9442-44adce180984.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/5/95ef4f86-9b96-4181-9442-44adce180984.jpg",
        "oracle_text": "Attacking Vampires you control have deathtouch and lifelink. (Any amount of damage they deal to a creature is enough to destroy it. Damage dealt by those creatures also causes their controller to gain that much life.)\nWhenever a Vampire you control dies, you may pay 2 life. If you do, draw a card.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_crossway_troublemakers_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 410
        },
        "scryfall_card_id": "95ef4f86-9b96-4181-9442-44adce180984",
        "artist_name": "Aaron J. Riley",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/5/95ef4f86-9b96-4181-9442-44adce180984.jpg",
        "power": "5",
        "toughness": "5"
      },
      {
        "cardId": "card_precon_legion_lieutenant",
        "name": "Legion Lieutenant",
        "mana_cost": "{W}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Vampire Knight",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/3/3/33f7ff99-65d6-4e97-bdfa-b6e6eac0588f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/3/33f7ff99-65d6-4e97-bdfa-b6e6eac0588f.jpg",
        "oracle_text": "Other Vampires you control get +1/+1.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_legion_lieutenant_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 446
        },
        "scryfall_card_id": "33f7ff99-65d6-4e97-bdfa-b6e6eac0588f",
        "artist_name": "Zezhou Chen",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/3/33f7ff99-65d6-4e97-bdfa-b6e6eac0588f.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_charismatic_conqueror",
        "name": "Charismatic Conqueror",
        "mana_cost": "{1}{W}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Vampire Soldier",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 14.5,
        "image_url": "https://cards.scryfall.io/normal/front/a/a/aa65e964-8ca5-4e56-b770-b50cddbc7365.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/a/aa65e964-8ca5-4e56-b770-b50cddbc7365.jpg",
        "oracle_text": "Vigilance\nWhenever an artifact or creature an opponent controls enters untapped, they may tap that permanent. If they don't, you create a 1/1 white Vampire creature token with lifelink.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_charismatic_conqueror_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 482
        },
        "scryfall_card_id": "aa65e964-8ca5-4e56-b770-b50cddbc7365",
        "artist_name": "Bram Sels",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/a/aa65e964-8ca5-4e56-b770-b50cddbc7365.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_bloodletter_of_aclazotz",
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
        "image_url": "https://cards.scryfall.io/normal/front/d/4/d4f6027a-003a-4f9d-929a-0b6da1fa42c9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/4/d4f6027a-003a-4f9d-929a-0b6da1fa42c9.jpg",
        "oracle_text": "Flying\nIf an opponent would lose life during your turn, they lose twice that much life instead. (Damage causes loss of life.)",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bloodletter_of_aclazotz_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 518
        },
        "scryfall_card_id": "d4f6027a-003a-4f9d-929a-0b6da1fa42c9",
        "artist_name": "Antonio José Manzanedo",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/4/d4f6027a-003a-4f9d-929a-0b6da1fa42c9.jpg",
        "power": "2",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_preacher_of_the_schism",
        "name": "Preacher of the Schism",
        "mana_cost": "{2}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Creature — Vampire Cleric",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 4.8,
        "image_url": "https://cards.scryfall.io/normal/front/a/e/ae85a6fd-0376-4416-b189-ced1599944ff.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/e/ae85a6fd-0376-4416-b189-ced1599944ff.jpg",
        "oracle_text": "Deathtouch\nWhenever this creature attacks the player with the most life or tied for most life, create a 1/1 white Vampire creature token with lifelink.\nWhenever this creature attacks while you have the most life or are tied for most life, you draw a card and you lose 1 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_preacher_of_the_schism_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 554
        },
        "scryfall_card_id": "ae85a6fd-0376-4416-b189-ced1599944ff",
        "artist_name": "Zara Alfonso",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/e/ae85a6fd-0376-4416-b189-ced1599944ff.jpg",
        "power": "2",
        "toughness": "4"
      },
      {
        "cardId": "card_precon_carmen__cruel_skymarcher",
        "name": "Carmen, Cruel Skymarcher",
        "mana_cost": "{3}{W}{B}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Legendary Creature — Vampire Soldier",
        "main_types": [
          "Creature"
        ],
        "rarity": "mythic",
        "price_usd": 2.8,
        "image_url": "https://cards.scryfall.io/normal/front/c/0/c0e07f8a-5290-47c4-a93d-0c3a14afebd3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/0/c0e07f8a-5290-47c4-a93d-0c3a14afebd3.jpg",
        "oracle_text": "Flying\nWhenever a player sacrifices a permanent, put a +1/+1 counter on Carmen and you gain 1 life.\nWhenever Carmen attacks, return up to one target permanent card with mana value less than or equal to Carmen's power from your graveyard to the battlefield.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_carmen__cruel_skymarcher_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 590
        },
        "scryfall_card_id": "c0e07f8a-5290-47c4-a93d-0c3a14afebd3",
        "artist_name": "Randy Vargas",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/0/c0e07f8a-5290-47c4-a93d-0c3a14afebd3.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_cruel_celebrant",
        "name": "Cruel Celebrant",
        "mana_cost": "{W}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Vampire",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.9,
        "image_url": "https://cards.scryfall.io/normal/front/9/a/9a5c8f08-19f2-4511-9f79-dcc4633eba07.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/a/9a5c8f08-19f2-4511-9f79-dcc4633eba07.jpg",
        "oracle_text": "Whenever this creature or another creature or planeswalker you control dies, each opponent loses 1 life and you gain 1 life.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_cruel_celebrant_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 626
        },
        "scryfall_card_id": "9a5c8f08-19f2-4511-9f79-dcc4633eba07",
        "artist_name": "Bastien L. Deharme",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/a/9a5c8f08-19f2-4511-9f79-dcc4633eba07.jpg",
        "power": "1",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_blood_artist",
        "name": "Blood Artist",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Creature — Vampire",
        "main_types": [
          "Creature"
        ],
        "rarity": "rare",
        "price_usd": 2.4,
        "image_url": "https://cards.scryfall.io/normal/front/8/a/8a5b65ed-250c-42a6-84c0-ac06662ca5ed.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/a/8a5b65ed-250c-42a6-84c0-ac06662ca5ed.jpg",
        "oracle_text": "Whenever this creature or another creature dies, target player loses 1 life and you gain 1 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_blood_artist_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 662
        },
        "scryfall_card_id": "8a5b65ed-250c-42a6-84c0-ac06662ca5ed",
        "artist_name": "Joshua Howard",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/a/8a5b65ed-250c-42a6-84c0-ac06662ca5ed.jpg",
        "power": "0",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_falkenrath_noble",
        "name": "Falkenrath Noble",
        "mana_cost": "{3}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Creature — Vampire Noble",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.2,
        "image_url": "https://cards.scryfall.io/normal/front/6/8/68ddf467-23e0-40a1-922f-0531cb471301.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/8/68ddf467-23e0-40a1-922f-0531cb471301.jpg",
        "oracle_text": "Flying\nWhenever this creature or another creature dies, target player loses 1 life and you gain 1 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_falkenrath_noble_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 698
        },
        "scryfall_card_id": "68ddf467-23e0-40a1-922f-0531cb471301",
        "artist_name": "Slawomir Maniak",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/8/68ddf467-23e0-40a1-922f-0531cb471301.jpg",
        "power": "2",
        "toughness": "2"
      },
      {
        "cardId": "card_precon_indulgent_aristocrat",
        "name": "Indulgent Aristocrat",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Vampire Noble",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/0/7/07015524-874f-4856-a5c1-3148bd126886.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/7/07015524-874f-4856-a5c1-3148bd126886.jpg",
        "oracle_text": "Lifelink\n{2}, Sacrifice a creature: Put a +1/+1 counter on each Vampire you control.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_indulgent_aristocrat_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 734
        },
        "scryfall_card_id": "07015524-874f-4856-a5c1-3148bd126886",
        "artist_name": "Anna Steinbauer",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/7/07015524-874f-4856-a5c1-3148bd126886.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_viscera_seer",
        "name": "Viscera Seer",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Creature — Vampire Wizard",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.5,
        "image_url": "https://cards.scryfall.io/normal/front/b/0/b058dfcc-e7ef-4950-8615-ab496fe16715.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/0/b058dfcc-e7ef-4950-8615-ab496fe16715.jpg",
        "oracle_text": "Sacrifice a creature: Scry 1. (Look at the top card of your library. You may put that card on the bottom.)",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_viscera_seer_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 770
        },
        "scryfall_card_id": "b058dfcc-e7ef-4950-8615-ab496fe16715",
        "artist_name": "John Stanko",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/0/b058dfcc-e7ef-4950-8615-ab496fe16715.jpg",
        "power": "1",
        "toughness": "1"
      },
      {
        "cardId": "card_precon_bartolom__del_presidio",
        "name": "Bartolomé del Presidio",
        "mana_cost": "{W}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Legendary Creature — Vampire Knight",
        "main_types": [
          "Creature"
        ],
        "rarity": "uncommon",
        "price_usd": 0.6,
        "image_url": "https://cards.scryfall.io/normal/front/6/9/690ccdc7-6c43-4902-9d11-2f07b7a36b11.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/9/690ccdc7-6c43-4902-9d11-2f07b7a36b11.jpg",
        "oracle_text": "Sacrifice another creature or artifact: Put a +1/+1 counter on Bartolomé del Presidio.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bartolom__del_presidio_0",
        "pileId": "pile_creatures",
        "position": {
          "x": 240,
          "y": 806
        },
        "scryfall_card_id": "690ccdc7-6c43-4902-9d11-2f07b7a36b11",
        "artist_name": "Randy Gallegos",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/9/690ccdc7-6c43-4902-9d11-2f07b7a36b11.jpg",
        "power": "2",
        "toughness": "1"
      },
      {
        "cardId": "card_stp",
        "name": "Swords to Plowshares",
        "mana_cost": "{W}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 1.85,
        "image_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg",
        "oracle_text": "Exile target creature. Its controller gains life equal to its power.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_stp_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 86
        },
        "scryfall_card_id": "e136f064-459a-49b1-a501-9b935db11e35",
        "artist_name": "Sam Wolfe Connelly",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/1/e136f064-459a-49b1-a501-9b935db11e35.jpg"
      },
      {
        "cardId": "card_teferis_prot",
        "name": "Teferi's Protection",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 34,
        "image_url": "https://cards.scryfall.io/normal/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg",
        "oracle_text": "Until your next turn, your life total can't change and you gain protection from everything. All permanents you control phase out. (While they're phased out, they're treated as though they don't exist. They phase in before you untap during your untap step.)\nExile Teferi's Protection.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_teferis_prot_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 122
        },
        "scryfall_card_id": "b2baad7e-980b-4e4a-a1d1-3f6456b8baab",
        "artist_name": "Chase Stone",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/2/b2baad7e-980b-4e4a-a1d1-3f6456b8baab.jpg"
      },
      {
        "cardId": "card_demonic_tutor",
        "name": "Demonic Tutor",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 38,
        "image_url": "https://cards.scryfall.io/normal/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg",
        "oracle_text": "Search your library for a card, put that card into your hand, then shuffle.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_demonic_tutor_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 158
        },
        "scryfall_card_id": "b7d77e0b-c918-4a16-94e2-e9f8cf709217",
        "artist_name": "Daarken",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/7/b7d77e0b-c918-4a16-94e2-e9f8cf709217.jpg"
      },
      {
        "cardId": "card_wrath_of_god",
        "name": "Wrath of God",
        "mana_cost": "{2}{W}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 3.25,
        "image_url": "https://cards.scryfall.io/normal/front/1/0/10c5810f-83f6-43bf-8ece-047be42d7d58.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/0/10c5810f-83f6-43bf-8ece-047be42d7d58.jpg",
        "oracle_text": "Destroy all creatures. They can't be regenerated.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_wrath_of_god_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 194
        },
        "scryfall_card_id": "10c5810f-83f6-43bf-8ece-047be42d7d58",
        "artist_name": "Ron Spencer",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/0/10c5810f-83f6-43bf-8ece-047be42d7d58.jpg"
      },
      {
        "cardId": "card_precon_anguished_unmaking",
        "name": "Anguished Unmaking",
        "mana_cost": "{1}{W}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "mythic",
        "price_usd": 3.5,
        "image_url": "https://cards.scryfall.io/normal/front/c/0/c03cc4a3-a526-4811-871e-290ae5bbe424.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/0/c03cc4a3-a526-4811-871e-290ae5bbe424.jpg",
        "oracle_text": "Exile target nonland permanent. You lose 3 life.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_anguished_unmaking_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 230
        },
        "scryfall_card_id": "c03cc4a3-a526-4811-871e-290ae5bbe424",
        "artist_name": "Arik Roper",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/0/c03cc4a3-a526-4811-871e-290ae5bbe424.jpg"
      },
      {
        "cardId": "card_precon_utter_end",
        "name": "Utter End",
        "mana_cost": "{2}{W}{B}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/1/8/1819a0af-0775-431d-9637-13f8f10830f5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/8/1819a0af-0775-431d-9637-13f8f10830f5.jpg",
        "oracle_text": "Exile target nonland permanent.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_utter_end_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 266
        },
        "scryfall_card_id": "1819a0af-0775-431d-9637-13f8f10830f5",
        "artist_name": "Nicholas Gregory",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/8/1819a0af-0775-431d-9637-13f8f10830f5.jpg"
      },
      {
        "cardId": "card_precon_mortify",
        "name": "Mortify",
        "mana_cost": "{1}{W}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/a/3/a36a42b0-8216-4c99-a85f-22a520f31fd4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/3/a36a42b0-8216-4c99-a85f-22a520f31fd4.jpg",
        "oracle_text": "Destroy target creature or enchantment.",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_mortify_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 302
        },
        "scryfall_card_id": "a36a42b0-8216-4c99-a85f-22a520f31fd4",
        "artist_name": "Brian Snõddy",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/3/a36a42b0-8216-4c99-a85f-22a520f31fd4.jpg"
      },
      {
        "cardId": "card_precon_village_rites",
        "name": "Village Rites",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "common",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/f/9/f990e5c1-7df4-4eaf-a01b-67f858064e5e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/9/f990e5c1-7df4-4eaf-a01b-67f858064e5e.jpg",
        "oracle_text": "As an additional cost to cast this spell, sacrifice a creature.\nDraw two cards.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_village_rites_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 338
        },
        "scryfall_card_id": "f990e5c1-7df4-4eaf-a01b-67f858064e5e",
        "artist_name": "Igor Kieryluk",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/9/f990e5c1-7df4-4eaf-a01b-67f858064e5e.jpg"
      },
      {
        "cardId": "card_precon_corrupted_conviction",
        "name": "Corrupted Conviction",
        "mana_cost": "{B}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "common",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/8/0/8046f892-3317-4ef7-9cf7-97b9060540c8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/8/0/8046f892-3317-4ef7-9cf7-97b9060540c8.jpg",
        "oracle_text": "As an additional cost to cast this spell, sacrifice a creature.\nDraw two cards.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_corrupted_conviction_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 374
        },
        "scryfall_card_id": "8046f892-3317-4ef7-9cf7-97b9060540c8",
        "artist_name": "Inkognit",
        "cdn_url": "https://cards.scryfall.io/normal/front/8/0/8046f892-3317-4ef7-9cf7-97b9060540c8.jpg"
      },
      {
        "cardId": "card_precon_return_to_dust",
        "name": "Return to Dust",
        "mana_cost": "{2}{W}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Instant",
        "main_types": [
          "Instant"
        ],
        "rarity": "uncommon",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/2/6/269b8ff6-9c8c-4a93-b0e9-db44d95da2bd.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/6/269b8ff6-9c8c-4a93-b0e9-db44d95da2bd.jpg",
        "oracle_text": "Exile target artifact or enchantment. If you cast this spell during your main phase, you may exile up to one other target artifact or enchantment.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_return_to_dust_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 410
        },
        "scryfall_card_id": "269b8ff6-9c8c-4a93-b0e9-db44d95da2bd",
        "artist_name": "Wayne Reynolds",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/6/269b8ff6-9c8c-4a93-b0e9-db44d95da2bd.jpg"
      },
      {
        "cardId": "card_precon_austere_command",
        "name": "Austere Command",
        "mana_cost": "{4}{W}{W}",
        "cmc": 6,
        "mana_value": 6,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "special",
        "price_usd": 1.4,
        "image_url": "https://cards.scryfall.io/normal/front/d/b/dbbf55bc-6bb3-458a-8cf0-1f603bb2acb3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/b/dbbf55bc-6bb3-458a-8cf0-1f603bb2acb3.jpg",
        "oracle_text": "Choose two —\n• Destroy all artifacts.\n• Destroy all enchantments.\n• Destroy all creatures with mana value 3 or less.\n• Destroy all creatures with mana value 4 or greater.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_austere_command_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 446
        },
        "scryfall_card_id": "dbbf55bc-6bb3-458a-8cf0-1f603bb2acb3",
        "artist_name": "Richard Wright",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/b/dbbf55bc-6bb3-458a-8cf0-1f603bb2acb3.jpg"
      },
      {
        "cardId": "card_precon_kindred_dominance",
        "name": "Kindred Dominance",
        "mana_cost": "{5}{B}{B}",
        "cmc": 7,
        "mana_value": 7,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/9/7/9794115a-5509-4d9a-b119-d2b61942e87b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/7/9794115a-5509-4d9a-b119-d2b61942e87b.jpg",
        "oracle_text": "Choose a creature type. Destroy all creatures that aren't of the chosen type.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_kindred_dominance_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 482
        },
        "scryfall_card_id": "9794115a-5509-4d9a-b119-d2b61942e87b",
        "artist_name": "Bram Sels",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/7/9794115a-5509-4d9a-b119-d2b61942e87b.jpg"
      },
      {
        "cardId": "card_precon_pact_of_the_serpent",
        "name": "Pact of the Serpent",
        "mana_cost": "{1}{B}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 0.8,
        "image_url": "https://cards.scryfall.io/normal/front/c/5/c5b3d118-ba4b-4a93-92a2-cd763de49d29.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/5/c5b3d118-ba4b-4a93-92a2-cd763de49d29.jpg",
        "oracle_text": "Choose a creature type. Target player draws X cards and loses X life, where X is the number of creatures they control of the chosen type.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_pact_of_the_serpent_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 518
        },
        "scryfall_card_id": "c5b3d118-ba4b-4a93-92a2-cd763de49d29",
        "artist_name": "Donato Giancola",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/5/c5b3d118-ba4b-4a93-92a2-cd763de49d29.jpg"
      },
      {
        "cardId": "card_precon_night_s_whisper",
        "name": "Night's Whisper",
        "mana_cost": "{1}{B}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "rare",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/e/9/e93b0c9a-e8dc-4b08-a8cc-79c1c2c36441.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/9/e93b0c9a-e8dc-4b08-a8cc-79c1c2c36441.jpg",
        "oracle_text": "You draw two cards and lose 2 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_night_s_whisper_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 554
        },
        "scryfall_card_id": "e93b0c9a-e8dc-4b08-a8cc-79c1c2c36441",
        "artist_name": "John Severin Brassell",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/9/e93b0c9a-e8dc-4b08-a8cc-79c1c2c36441.jpg"
      },
      {
        "cardId": "card_precon_read_the_bones",
        "name": "Read the Bones",
        "mana_cost": "{2}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Sorcery",
        "main_types": [
          "Sorcery"
        ],
        "rarity": "common",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/0/9/0975e578-cd4e-43fa-800c-c38e6cd1248a.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/9/0975e578-cd4e-43fa-800c-c38e6cd1248a.jpg",
        "oracle_text": "Scry 2, then draw two cards. You lose 2 life. (To scry 2, look at the top two cards of your library, then put any number of them on the bottom and the rest on top in any order.)",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_read_the_bones_0",
        "pileId": "pile_spells",
        "position": {
          "x": 480,
          "y": 590
        },
        "scryfall_card_id": "0975e578-cd4e-43fa-800c-c38e6cd1248a",
        "artist_name": "Lars Grant-West",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/9/0975e578-cd4e-43fa-800c-c38e6cd1248a.jpg"
      },
      {
        "cardId": "card_sol_ring",
        "name": "Sol Ring",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg",
        "oracle_text": "{T}: Add {C}{C}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_sol_ring_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 86
        },
        "scryfall_card_id": "120e2b4b-afc7-4bf0-a09f-568e08f6bd8f",
        "artist_name": "Mike Bierek",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/2/120e2b4b-afc7-4bf0-a09f-568e08f6bd8f.jpg"
      },
      {
        "cardId": "card_precon_arcane_signet",
        "name": "Arcane Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.85,
        "image_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_arcane_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 122
        },
        "scryfall_card_id": "7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8",
        "artist_name": "Dan Murayama Scott",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/b/7b4b3e1c-1dc4-46d9-9234-f9d1d2ebb8f8.jpg"
      },
      {
        "cardId": "card_precon_orzhov_signet",
        "name": "Orzhov Signet",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 0.45,
        "image_url": "https://cards.scryfall.io/normal/front/e/6/e6240f5f-33c4-4236-81ae-8de3eb4c6eb9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/6/e6240f5f-33c4-4236-81ae-8de3eb4c6eb9.jpg",
        "oracle_text": "{1}, {T}: Add {W}{B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_orzhov_signet_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 158
        },
        "scryfall_card_id": "e6240f5f-33c4-4236-81ae-8de3eb4c6eb9",
        "artist_name": "Greg Hildebrandt",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/6/e6240f5f-33c4-4236-81ae-8de3eb4c6eb9.jpg"
      },
      {
        "cardId": "card_precon_talisman_of_hierarchy",
        "name": "Talisman of Hierarchy",
        "mana_cost": "{2}",
        "cmc": 2,
        "mana_value": 2,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 1.25,
        "image_url": "https://cards.scryfall.io/normal/front/5/1/511a42f1-2ed0-4d8b-a081-ec39700e4121.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/1/511a42f1-2ed0-4d8b-a081-ec39700e4121.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {W} or {B}. This artifact deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_talisman_of_hierarchy_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 194
        },
        "scryfall_card_id": "511a42f1-2ed0-4d8b-a081-ec39700e4121",
        "artist_name": "Lindsey Look",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/1/511a42f1-2ed0-4d8b-a081-ec39700e4121.jpg"
      },
      {
        "cardId": "card_precon_commander_s_sphere",
        "name": "Commander's Sphere",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.\nSacrifice this artifact: Draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_commander_s_sphere_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 230
        },
        "scryfall_card_id": "33c43f38-aa5f-47ec-8f09-1e722a0df698",
        "artist_name": "Ryan Alexander Lee",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/3/33c43f38-aa5f-47ec-8f09-1e722a0df698.jpg"
      },
      {
        "cardId": "card_precon_skullclamp",
        "name": "Skullclamp",
        "mana_cost": "{1}",
        "cmc": 1,
        "mana_value": 1,
        "type_line": "Artifact — Equipment",
        "main_types": [
          "Artifact"
        ],
        "rarity": "uncommon",
        "price_usd": 5.5,
        "image_url": "https://cards.scryfall.io/normal/front/5/5/55318397-de3c-47ea-a088-72a24df5c8fa.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/5/55318397-de3c-47ea-a088-72a24df5c8fa.jpg",
        "oracle_text": "Equipped creature gets +1/-1.\nWhenever equipped creature dies, draw two cards.\nEquip {1}",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_skullclamp_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 266
        },
        "scryfall_card_id": "55318397-de3c-47ea-a088-72a24df5c8fa",
        "artist_name": "Luca Zontini",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/5/55318397-de3c-47ea-a088-72a24df5c8fa.jpg"
      },
      {
        "cardId": "card_precon_herald_s_horn",
        "name": "Herald's Horn",
        "mana_cost": "{3}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 4.5,
        "image_url": "https://cards.scryfall.io/normal/front/f/1/f1817508-e2bd-440e-98e2-f4282b40d713.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/1/f1817508-e2bd-440e-98e2-f4282b40d713.jpg",
        "oracle_text": "As this artifact enters, choose a creature type.\nCreature spells you cast of the chosen type cost {1} less to cast.\nAt the beginning of your upkeep, look at the top card of your library. If it's a creature card of the chosen type, you may reveal it and put it into your hand.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_herald_s_horn_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 302
        },
        "scryfall_card_id": "f1817508-e2bd-440e-98e2-f4282b40d713",
        "artist_name": "TSWCK",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/1/f1817508-e2bd-440e-98e2-f4282b40d713.jpg"
      },
      {
        "cardId": "card_precon_vanquisher_s_banner",
        "name": "Vanquisher's Banner",
        "mana_cost": "{5}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Artifact",
        "main_types": [
          "Artifact"
        ],
        "rarity": "rare",
        "price_usd": 4.2,
        "image_url": "https://cards.scryfall.io/normal/front/a/5/a5b7aaea-c0d4-475c-818a-6cff35538a86.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/5/a5b7aaea-c0d4-475c-818a-6cff35538a86.jpg",
        "oracle_text": "As this artifact enters, choose a creature type.\nCreatures you control of the chosen type get +1/+1.\nWhenever you cast a creature spell of the chosen type, draw a card.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_vanquisher_s_banner_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 338
        },
        "scryfall_card_id": "a5b7aaea-c0d4-475c-818a-6cff35538a86",
        "artist_name": "Milivoj Ćeran",
        "cdn_url": "https://cards.scryfall.io/normal/front/a/5/a5b7aaea-c0d4-475c-818a-6cff35538a86.jpg"
      },
      {
        "cardId": "card_smothering_tithe",
        "name": "Smothering Tithe",
        "mana_cost": "{3}{W}",
        "cmc": 4,
        "mana_value": 4,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 22,
        "image_url": "https://cards.scryfall.io/normal/front/2/4/24921817-36fe-4a2d-86e7-d3749bb8da32.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/4/24921817-36fe-4a2d-86e7-d3749bb8da32.jpg",
        "oracle_text": "Whenever an opponent draws a card, that player may pay {2}. If the player doesn't, you create a Treasure token. (It's an artifact with \"{T}, Sacrifice this token: Add one mana of any color.\")",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_smothering_tithe_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 374
        },
        "scryfall_card_id": "24921817-36fe-4a2d-86e7-d3749bb8da32",
        "artist_name": "Aurore Folny",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/4/24921817-36fe-4a2d-86e7-d3749bb8da32.jpg"
      },
      {
        "cardId": "card_precon_radiant_destiny",
        "name": "Radiant Destiny",
        "mana_cost": "{2}{W}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 1.1,
        "image_url": "https://cards.scryfall.io/normal/front/7/c/7c2ba82b-8bf5-49d2-a2e0-ee9fc0de7eb0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/7/c/7c2ba82b-8bf5-49d2-a2e0-ee9fc0de7eb0.jpg",
        "oracle_text": "Ascend (If you control ten or more permanents, you get the city's blessing for the rest of the game.)\nAs this enchantment enters, choose a creature type.\nCreatures you control of the chosen type get +1/+1. As long as you have the city's blessing, they also have vigilance.",
        "colors": [
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_radiant_destiny_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 410
        },
        "scryfall_card_id": "7c2ba82b-8bf5-49d2-a2e0-ee9fc0de7eb0",
        "artist_name": "Emrah Elmasli",
        "cdn_url": "https://cards.scryfall.io/normal/front/7/c/7c2ba82b-8bf5-49d2-a2e0-ee9fc0de7eb0.jpg"
      },
      {
        "cardId": "card_precon_etchings_of_the_chosen",
        "name": "Etchings of the Chosen",
        "mana_cost": "{1}{W}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "uncommon",
        "price_usd": 0.4,
        "image_url": "https://cards.scryfall.io/normal/front/2/e/2e1da79b-4392-47cc-ade9-776827695276.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/2/e/2e1da79b-4392-47cc-ade9-776827695276.jpg",
        "oracle_text": "As this enchantment enters, choose a creature type.\nCreatures you control of the chosen type get +1/+1.\n{1}, Sacrifice a creature of the chosen type: Target creature you control gains indestructible until end of turn. (Damage and effects that say \"destroy\" don't destroy it.)",
        "colors": [
          "B",
          "W"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_etchings_of_the_chosen_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 446
        },
        "scryfall_card_id": "2e1da79b-4392-47cc-ade9-776827695276",
        "artist_name": "Chuck Lukacs",
        "cdn_url": "https://cards.scryfall.io/normal/front/2/e/2e1da79b-4392-47cc-ade9-776827695276.jpg"
      },
      {
        "cardId": "card_precon_black_market_connections",
        "name": "Black Market Connections",
        "mana_cost": "{2}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 18,
        "image_url": "https://cards.scryfall.io/normal/front/9/b/9bac8176-d0db-4397-820d-acbdd3264377.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/b/9bac8176-d0db-4397-820d-acbdd3264377.jpg",
        "oracle_text": "At the beginning of your first main phase, choose one or more —\n• Sell Contraband — Create a Treasure token. You lose 1 life.\n• Buy Information — Draw a card. You lose 2 life.\n• Hire a Mercenary — Create a 3/2 colorless Shapeshifter creature token with changeling. You lose 3 life. (It is every creature type.)",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_black_market_connections_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 482
        },
        "scryfall_card_id": "9bac8176-d0db-4397-820d-acbdd3264377",
        "artist_name": "Filipe Pagliuso",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/b/9bac8176-d0db-4397-820d-acbdd3264377.jpg"
      },
      {
        "cardId": "card_precon_phyrexian_arena",
        "name": "Phyrexian Arena",
        "mana_cost": "{1}{B}{B}",
        "cmc": 3,
        "mana_value": 3,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 2.2,
        "image_url": "https://cards.scryfall.io/normal/front/b/4/b4142d3b-9c17-4a26-949e-3fc3e600fd1c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/4/b4142d3b-9c17-4a26-949e-3fc3e600fd1c.jpg",
        "oracle_text": "At the beginning of your upkeep, you draw a card and lose 1 life.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_phyrexian_arena_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 518
        },
        "scryfall_card_id": "b4142d3b-9c17-4a26-949e-3fc3e600fd1c",
        "artist_name": "Vincent Proce",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/4/b4142d3b-9c17-4a26-949e-3fc3e600fd1c.jpg"
      },
      {
        "cardId": "card_precon_dictate_of_erebos",
        "name": "Dictate of Erebos",
        "mana_cost": "{3}{B}{B}",
        "cmc": 5,
        "mana_value": 5,
        "type_line": "Enchantment",
        "main_types": [
          "Enchantment"
        ],
        "rarity": "rare",
        "price_usd": 8.5,
        "image_url": "https://cards.scryfall.io/normal/front/9/f/9f06db70-95f9-41eb-8e5f-8bc56fd34c09.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/f/9f06db70-95f9-41eb-8e5f-8bc56fd34c09.jpg",
        "oracle_text": "Flash\nWhenever a creature you control dies, each opponent sacrifices a creature of their choice.",
        "colors": [
          "B"
        ],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_dictate_of_erebos_0",
        "pileId": "pile_permanents",
        "position": {
          "x": 720,
          "y": 554
        },
        "scryfall_card_id": "9f06db70-95f9-41eb-8e5f-8bc56fd34c09",
        "artist_name": "Michael C. Hayes",
        "cdn_url": "https://cards.scryfall.io/normal/front/9/f/9f06db70-95f9-41eb-8e5f-8bc56fd34c09.jpg"
      },
      {
        "cardId": "card_command_tower",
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
        "image_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg",
        "oracle_text": "{T}: Add one mana of any color in your commander's color identity.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_command_tower_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 50
        },
        "scryfall_card_id": "bf5dafb0-4fb1-470d-85ce-88f3ae32340b",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/b/f/bf5dafb0-4fb1-470d-85ce-88f3ae32340b.jpg"
      },
      {
        "cardId": "card_precon_godless_shrine",
        "name": "Godless Shrine",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land — Plains Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 14.5,
        "image_url": "https://cards.scryfall.io/normal/front/d/b/db192c30-d28a-431c-ba46-1e3d9d3da3f4.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/b/db192c30-d28a-431c-ba46-1e3d9d3da3f4.jpg",
        "oracle_text": "({T}: Add {W} or {B}.)\nAs this land enters, you may pay 2 life. If you don't, it enters tapped.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_godless_shrine_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 86
        },
        "scryfall_card_id": "db192c30-d28a-431c-ba46-1e3d9d3da3f4",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/b/db192c30-d28a-431c-ba46-1e3d9d3da3f4.jpg"
      },
      {
        "cardId": "card_precon_isolated_chapel",
        "name": "Isolated Chapel",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.6,
        "image_url": "https://cards.scryfall.io/normal/front/4/e/4e1ad9b1-f59c-4990-a43f-1a705f09bae7.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/4/e/4e1ad9b1-f59c-4990-a43f-1a705f09bae7.jpg",
        "oracle_text": "This land enters tapped unless you control a Plains or a Swamp.\n{T}: Add {W} or {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_isolated_chapel_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 122
        },
        "scryfall_card_id": "4e1ad9b1-f59c-4990-a43f-1a705f09bae7",
        "artist_name": "Cliff Childs",
        "cdn_url": "https://cards.scryfall.io/normal/front/4/e/4e1ad9b1-f59c-4990-a43f-1a705f09bae7.jpg"
      },
      {
        "cardId": "card_precon_caves_of_koilos",
        "name": "Caves of Koilos",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.7,
        "image_url": "https://cards.scryfall.io/normal/front/6/8/68ed4c64-8998-4686-b5d4-e9735e0c1a76.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/8/68ed4c64-8998-4686-b5d4-e9735e0c1a76.jpg",
        "oracle_text": "{T}: Add {C}.\n{T}: Add {W} or {B}. This land deals 1 damage to you.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_caves_of_koilos_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 158
        },
        "scryfall_card_id": "68ed4c64-8998-4686-b5d4-e9735e0c1a76",
        "artist_name": "Jim Nelson",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/8/68ed4c64-8998-4686-b5d4-e9735e0c1a76.jpg"
      },
      {
        "cardId": "card_precon_vault_of_champions",
        "name": "Vault of Champions",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 7.8,
        "image_url": "https://cards.scryfall.io/normal/front/0/e/0e144ae1-500d-4485-b476-5783b14380d9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/0/e/0e144ae1-500d-4485-b476-5783b14380d9.jpg",
        "oracle_text": "This land enters tapped unless you have two or more opponents.\n{T}: Add {W} or {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_vault_of_champions_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 194
        },
        "scryfall_card_id": "0e144ae1-500d-4485-b476-5783b14380d9",
        "artist_name": "Cliff Childs",
        "cdn_url": "https://cards.scryfall.io/normal/front/0/e/0e144ae1-500d-4485-b476-5783b14380d9.jpg"
      },
      {
        "cardId": "card_precon_concealed_courtyard",
        "name": "Concealed Courtyard",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.5,
        "image_url": "https://cards.scryfall.io/normal/front/c/8/c8769e97-aee8-4466-a9d7-0f4245ae4a97.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/c/8/c8769e97-aee8-4466-a9d7-0f4245ae4a97.jpg",
        "oracle_text": "This land enters tapped unless you control two or fewer other lands.\n{T}: Add {W} or {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_concealed_courtyard_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 230
        },
        "scryfall_card_id": "c8769e97-aee8-4466-a9d7-0f4245ae4a97",
        "artist_name": "Jung Park",
        "cdn_url": "https://cards.scryfall.io/normal/front/c/8/c8769e97-aee8-4466-a9d7-0f4245ae4a97.jpg"
      },
      {
        "cardId": "card_precon_shineshadow_snarl",
        "name": "Shineshadow Snarl",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.35,
        "image_url": "https://cards.scryfall.io/normal/front/d/6/d661c65d-eab3-47d7-8ca7-a9ddda2f6406.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/6/d661c65d-eab3-47d7-8ca7-a9ddda2f6406.jpg",
        "oracle_text": "As this land enters, you may reveal a Plains or Swamp card from your hand. If you don't, this land enters tapped.\n{T}: Add {W} or {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_shineshadow_snarl_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 266
        },
        "scryfall_card_id": "d661c65d-eab3-47d7-8ca7-a9ddda2f6406",
        "artist_name": "Sam Burley",
        "cdn_url": "https://cards.scryfall.io/normal/front/d/6/d661c65d-eab3-47d7-8ca7-a9ddda2f6406.jpg"
      },
      {
        "cardId": "card_precon_temple_of_silence",
        "name": "Temple of Silence",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.3,
        "image_url": "https://cards.scryfall.io/normal/front/f/b/fbf1b2c3-88ee-4b9b-b589-aa9cd9236117.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/b/fbf1b2c3-88ee-4b9b-b589-aa9cd9236117.jpg",
        "oracle_text": "This land enters tapped.\nWhen this land enters, scry 1. (Look at the top card of your library. You may put that card on the bottom.)\n{T}: Add {W} or {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_temple_of_silence_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 302
        },
        "scryfall_card_id": "fbf1b2c3-88ee-4b9b-b589-aa9cd9236117",
        "artist_name": "Adam Paquette",
        "cdn_url": "https://cards.scryfall.io/normal/front/f/b/fbf1b2c3-88ee-4b9b-b589-aa9cd9236117.jpg"
      },
      {
        "cardId": "card_precon_fetid_heath",
        "name": "Fetid Heath",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "mythic",
        "price_usd": 2.8,
        "image_url": "https://cards.scryfall.io/normal/front/3/7/37ea1750-ea12-4c10-9306-3d1c9e951e3e.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/3/7/37ea1750-ea12-4c10-9306-3d1c9e951e3e.jpg",
        "oracle_text": "{T}: Add {C}.\n{W/B}, {T}: Add {W}{W}, {W}{B}, or {B}{B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_fetid_heath_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 338
        },
        "scryfall_card_id": "37ea1750-ea12-4c10-9306-3d1c9e951e3e",
        "artist_name": "Christine Choi",
        "cdn_url": "https://cards.scryfall.io/normal/front/3/7/37ea1750-ea12-4c10-9306-3d1c9e951e3e.jpg"
      },
      {
        "cardId": "card_precon_path_of_ancestry",
        "name": "Path of Ancestry",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 0.25,
        "image_url": "https://cards.scryfall.io/normal/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg",
        "oracle_text": "This land enters tapped.\n{T}: Add one mana of any color in your commander's color identity. When that mana is spent to cast a creature spell that shares a creature type with your commander, scry 1. (Look at the top card of your library. You may put that card on the bottom.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_path_of_ancestry_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 374
        },
        "scryfall_card_id": "116ca4c6-394e-42d9-bbef-def35e7dbed5",
        "artist_name": "Andreas Rocha",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/1/116ca4c6-394e-42d9-bbef-def35e7dbed5.jpg"
      },
      {
        "cardId": "card_precon_bojuka_bog",
        "name": "Bojuka Bog",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 1.2,
        "image_url": "https://cards.scryfall.io/normal/front/1/f/1fb27179-9fc2-4114-9ba7-a0eeb6628eb9.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/f/1fb27179-9fc2-4114-9ba7-a0eeb6628eb9.jpg",
        "oracle_text": "This land enters tapped.\nWhen this land enters, exile target player's graveyard.\n{T}: Add {B}.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_bojuka_bog_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 410
        },
        "scryfall_card_id": "1fb27179-9fc2-4114-9ba7-a0eeb6628eb9",
        "artist_name": "Howard Lyon",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/f/1fb27179-9fc2-4114-9ba7-a0eeb6628eb9.jpg"
      },
      {
        "cardId": "card_precon_castle_locthwain",
        "name": "Castle Locthwain",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 2.8,
        "image_url": "https://cards.scryfall.io/normal/front/1/9/195383c1-4723-40b0-ba53-298dfd8e30d0.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/9/195383c1-4723-40b0-ba53-298dfd8e30d0.jpg",
        "oracle_text": "This land enters tapped unless you control a Swamp.\n{T}: Add {B}.\n{1}{B}{B}, {T}: Draw a card, then you lose life equal to the number of cards in your hand.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_castle_locthwain_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 446
        },
        "scryfall_card_id": "195383c1-4723-40b0-ba53-298dfd8e30d0",
        "artist_name": "Titus Lunter",
        "cdn_url": "https://cards.scryfall.io/normal/front/1/9/195383c1-4723-40b0-ba53-298dfd8e30d0.jpg"
      },
      {
        "cardId": "card_precon_vault_of_the_archangel",
        "name": "Vault of the Archangel",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Land",
        "main_types": [
          "Land"
        ],
        "rarity": "rare",
        "price_usd": 1.9,
        "image_url": "https://cards.scryfall.io/normal/front/6/e/6efbe3db-5d38-4807-9348-0204fa5a7681.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/e/6efbe3db-5d38-4807-9348-0204fa5a7681.jpg",
        "oracle_text": "{T}: Add {C}.\n{2}{W}{B}, {T}: Creatures you control gain deathtouch and lifelink until end of turn.",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_vault_of_the_archangel_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 482
        },
        "scryfall_card_id": "6efbe3db-5d38-4807-9348-0204fa5a7681",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/6/e/6efbe3db-5d38-4807-9348-0204fa5a7681.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 518
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 554
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 590
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 626
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 662
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 698
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 734
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 770
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 806
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 842
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 878
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 914
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 950
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_13",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 986
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_14",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1022
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_plains",
        "name": "Plains",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Plains",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg",
        "oracle_text": "({T}: Add {W}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_plains_15",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1058
        },
        "scryfall_card_id": "52ce85a5-1a3e-41a6-8a2c-ac9f78286af3",
        "artist_name": "John Avon",
        "cdn_url": "https://cards.scryfall.io/normal/front/5/2/52ce85a5-1a3e-41a6-8a2c-ac9f78286af3.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_0",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1094
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_1",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1130
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_2",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1166
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_3",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1202
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_4",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1238
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_5",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1274
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_6",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1310
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_7",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1346
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_8",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1382
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_9",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1418
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_10",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1454
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_11",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1490
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_12",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1526
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_13",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1562
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_14",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1598
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_15",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1634
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      },
      {
        "cardId": "card_precon_swamp",
        "name": "Swamp",
        "mana_cost": "",
        "cmc": 0,
        "mana_value": 0,
        "type_line": "Basic Land — Swamp",
        "main_types": [
          "Land"
        ],
        "rarity": "common",
        "price_usd": 0.1,
        "image_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "art_crop_url": "https://cards.scryfall.io/art_crop/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg",
        "oracle_text": "({T}: Add {B}.)",
        "colors": [],
        "count": 1,
        "isCommander": false,
        "isSideboard": false,
        "instanceId": "card_precon_swamp_16",
        "pileId": "pile_lands",
        "position": {
          "x": 960,
          "y": 1670
        },
        "scryfall_card_id": "eec94164-0c4e-4be6-984c-2070576aae5c",
        "artist_name": "Noah Bradley",
        "cdn_url": "https://cards.scryfall.io/normal/front/e/e/eec94164-0c4e-4be6-984c-2070576aae5c.jpg"
      }
    ],
    "piles": [
      {
        "id": "pile_commander",
        "title": "Commander Zone",
        "x": 40,
        "y": 50
      },
      {
        "id": "pile_creatures",
        "title": "Creatures",
        "x": 240,
        "y": 50
      },
      {
        "id": "pile_spells",
        "title": "Instants & Sorceries",
        "x": 480,
        "y": 50
      },
      {
        "id": "pile_permanents",
        "title": "Artifacts & Enchantments",
        "x": 720,
        "y": 50
      },
      {
        "id": "pile_lands",
        "title": "Mana Base",
        "x": 960,
        "y": 50
      }
    ],
    "totalCards": 100
  }
];

if (typeof window !== 'undefined') {
  window.PRECON_DECKS = PRECON_DECKS;
}
