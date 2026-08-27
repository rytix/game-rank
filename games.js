/* ============================================================
   GAMES DATA — a lista de jogos (editável)
   ------------------------------------------------------------
   Campos de cada item:
     id    -> identificador único (nome do jogo com hífens)
     name  -> nome completo exibido na página
     score -> nota de 0 a 100
     tier  -> categoria: "gold" | "purple" | "blue" | "green" | "orange"
     cover -> link da imagem de capa (https://... ou caminho local)
              use null quando não houver capa: a página mostra
              um placeholder estilizado com a cor da categoria
     lowest -> (opcional) true para destacar a menor nota
   ============================================================ */

const GAMES_DATA = [
  // ---------- MELHORES NOTAS (gold) ----------
  { id: "kingdom-come-deliverance-ii", name: "Kingdom Come Deliverance II", score: 92, tier: "gold",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1771300/library_600x900_2x.jpg" },
  { id: "cyberpunk-2077", name: "Cyberpunk 2077 + DLCs", score: 92, tier: "gold",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/library_600x900_2x.jpg" },

  // ---------- EXCELENTES (purple) ----------
  { id: "resident-evil-9-requiem", name: "Resident Evil 9 Requiem", score: 91, tier: "purple",
    cover: "covers/resident-evil-requiem.jpg" },
  { id: "pragmata", name: "Pragmata", score: 88, tier: "purple",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3357650/e32e168b25ed68a0cf6264c220c07e96c2abfb56/header.jpg?t=1777351016" },
  { id: "007-first-light", name: "007 First Light", score: 84, tier: "purple",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3768760/6646220d04fce26fc441f589e8f98d66c9e33b9c/header_alt_assets_2.jpg?t=1786116490" },
  { id: "doom-the-dark-ages", name: "Doom: The Dark Ages", score: 84, tier: "purple",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/3017860/library_600x900_2x.jpg" },

  // ---------- 8,0 – 9,0 (blue) ----------
  { id: "divinity-original-sin-2", name: "Divinity Original Sin 2", score: 83, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/435150/library_600x900_2x.jpg" },
  { id: "slay-the-spire-2", name: "Slay the Spire 2 (Early Access)", score: 85, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/2868840/library_600x900_2x.jpg" },
  { id: "nioh-3", name: "Nioh 3", score: 80, tier: "blue",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3681010/a21264e9fd476dcb2901c2432b598107d024c5a8/header.jpg?t=1772090941" },
  { id: "dragons-dogma-2", name: "Dragons Dogma 2", score: 80, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/2054970/library_600x900_2x.jpg" },
  { id: "replaced", name: "Replaced", score: 80, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1663850/library_600x900_2x.jpg" },
  { id: "mafia-the-old-country", name: "Mafia: The Old Country", score: 81, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1941540/library_600x900_2x.jpg" },
  { id: "granblue-relink", name: "Granblue Relink", score: 78, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/881020/library_600x900_2x.jpg" },
  { id: "alan-wake-2", name: "Alan Wake 2", score: 83, tier: "blue",
    cover: "covers/alan-wake-2.jpg" },
  { id: "halo-campaign-evolved", name: "Halo Campaign Evolved", score: 84, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1064221/header.jpg" },
  { id: "max-payne-3", name: "Max Payne 3", score: 81, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/204100/library_600x900_2x.jpg" },
  { id: "control", name: "Control", score: 82, tier: "blue",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/870780/library_600x900_2x.jpg" },
  { id: "batman-lego", name: "Batman Lego", score: 81, tier: "blue",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215200/a07a9a6c0c9c1225f5b260b4f29fe40e6f099f6b/header.jpg?t=1783025238" },

  // ---------- 7,0 – 7,9 (green) ----------
  { id: "lost-soul-aside", name: "Lost Soul Aside", score: 79, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/3378960/library_600x900_2x.jpg" },
  { id: "no-rest-for-the-wicked", name: "No Rest For The Wicked", score: 78, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1371980/library_600x900_2x.jpg" },
  { id: "lords-of-the-fallen", name: "Lords Of The Fallen", score: 79, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1501750/library_600x900_2x.jpg" },
  { id: "a-plague-tale-requiem", name: "A Plague Tale Requiem", score: 75, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1182900/library_600x900_2x.jpg" },
  { id: "sombier-echoes", name: "Sombier Echoes", score: 75, tier: "green", cover: null },
  { id: "rise-of-the-ronin", name: "Rise Of The Ronin", score: 75, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1340990/library_600x900_2x.jpg" },
  { id: "solatria", name: "Solatria", score: 75, tier: "green", cover: null },
  { id: "grime-2", name: "Grime 2", score: 77, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/2529790/library_600x900_2x.jpg" },
  { id: "mask-of-souls", name: "Mask of Souls", score: 77, tier: "green", cover: null },
  { id: "my-memories-1", name: "My Memories 1", score: 80, tier: "green", cover: null },
  { id: "crimson-desert", name: "Crimson Desert", score: 79, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/3321460/library_600x900_2x.jpg" },
  { id: "realm-of-ink", name: "Realm of Ink", score: 78, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/2597080/library_600x900_2x.jpg" },
  { id: "blazblue-central-fiction", name: "Blazblue Central Fiction", score: 78, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/586140/library_600x900_2x.jpg" },
  { id: "before-i-wake", name: "Before I Wake", score: 78, tier: "green", cover: null },
  { id: "hunters-moon", name: "Hunters Moon", score: 78, tier: "green",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3877790/df6367440896cf0f36829da7e6b687aa4f872c1f/header.jpg?t=1786819723" },
  { id: "monster-hunter-wilds", name: "Monster Hunter Wilds", score: 78, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/2246340/library_600x900_2x.jpg" },
  { id: "shardwing", name: "Shardwing", score: 77, tier: "green", cover: null },
  { id: "constraint", name: "Constraint", score: 74, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/2156350/library_600x900_2x.jpg" },
  { id: "ghost-of-yotei", name: "Ghost of Yotei", score: 76, tier: "green",
    cover: "covers/ghost-of-yotei.png" },
  { id: "dragon-age-the-veilguard", name: "Dragon Age: The Veilguard", score: 70, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1845910/library_600x900_2x.jpg" },
  { id: "iron-moon", name: "Iron Moon", score: 75, tier: "green", cover: null },
  { id: "steelrising", name: "Steelrising", score: 75, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1283400/library_600x900_2x.jpg" },
  { id: "akatori", name: "Akatori", score: 71, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1442520/library_600x900_2x.jpg" },
  { id: "kaze-and-the-wild-masks", name: "Kaze and The Wild Masks", score: 74, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/829280/library_600x900_2x.jpg" },
  { id: "gears-5", name: "Gears 5", score: 73, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1097840/library_600x900_2x.jpg" },
  { id: "the-devil-within", name: "The Devil Within", score: 74, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1802880/library_600x900_2x.jpg" },
  { id: "mortal-shell", name: "Mortal Shell", score: 78, tier: "green",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1110910/library_600x900_2x.jpg" },

  // ---------- ABAIXO DE 7,0 (orange) ----------
  { id: "echoes-of-the-end", name: "Echoes of the End", score: 65, tier: "orange",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2821610/229f5bb97d16bdf1af96ac5436f70aa4215ed69d/header.jpg?t=1771578630" },
  { id: "samson", name: "Samson", score: 50, tier: "orange",
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3634520/139e0f223c1c0cb4f2e763c41ae7fe6e4e3e59a2/header.jpg?t=1785835536" },
  { id: "infiniveania", name: "Infiniveania", score: 63, tier: "orange", cover: null },
  { id: "forza-horizon-5", name: "Forza Horizon 5", score: 60, tier: "orange",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/library_600x900_2x.jpg" },
  { id: "ff-7-r", name: "FF 7 R", score: 75, tier: "orange",
    cover: "https://cdn.cloudflare.steamstatic.com/steam/apps/1462040/library_600x900_2x.jpg" },
  { id: "beast-of-reincarnation", name: "Beast of Reincarnation", score: 30, tier: "orange", lowest: true,
    cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2001760/d068139fe039e26a6a9d9f57ac5d89785b984d33/header.jpg?t=1786337922" },
];
