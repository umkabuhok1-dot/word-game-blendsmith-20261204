// BLENDSMITH word list: real English portmanteaus (blends), each with the
// words it was forged from, a plain clue for the blend, and a difficulty tier.
// Every entry was checked by hand: the blend really is made from its parts
// (a prefix of the first word fused to a suffix of the last word).

// One blend: parts = the source words, blend = the fused word, clue = what
// the blend means, tier = 1 (everyday) | 2 (familiar) | 3 (obscure).
export const BLENDS = [
  // ---- tier 1: everyday blends ----
  { parts: ['smoke', 'fog'], blend: 'smog', clue: 'hazy air pollution over a city', tier: 1 },
  { parts: ['breakfast', 'lunch'], blend: 'brunch', clue: 'a late-morning meal', tier: 1 },
  { parts: ['spoon', 'fork'], blend: 'spork', clue: 'a spoon with fork tines', tier: 1 },
  { parts: ['motor', 'hotel'], blend: 'motel', clue: 'a roadside hotel for drivers', tier: 1 },
  { parts: ['web', 'log'], blend: 'blog', clue: 'an online journal', tier: 1 },
  { parts: ['emotion', 'icon'], blend: 'emoticon', clue: 'a typed smiley, like :-)', tier: 1 },
  { parts: ['chuckle', 'snort'], blend: 'chortle', clue: 'a joyful snorting laugh', tier: 1 },
  { parts: ['guess', 'estimate'], blend: 'guesstimate', clue: 'a rough guess', tier: 1 },
  { parts: ['friend', 'enemy'], blend: 'frenemy', clue: 'a friend who acts like an enemy', tier: 1 },
  { parts: ['hungry', 'angry'], blend: 'hangry', clue: 'angry because you are hungry', tier: 1 },
  { parts: ['stay', 'vacation'], blend: 'staycation', clue: 'a holiday spent at home', tier: 1 },
  { parts: ['romantic', 'comedy'], blend: 'romcom', clue: 'a funny love-story film', tier: 1 },
  { parts: ['situation', 'comedy'], blend: 'sitcom', clue: 'a comedy TV series', tier: 1 },
  { parts: ['simultaneous', 'broadcast'], blend: 'simulcast', clue: 'aired on several channels at once', tier: 1 },
  { parts: ['television', 'marathon'], blend: 'telethon', clue: 'a long charity TV broadcast', tier: 1 },
  { parts: ['glamour', 'camping'], blend: 'glamping', clue: 'luxury camping', tier: 1 },
  { parts: ['chill', 'relax'], blend: 'chillax', clue: 'to calm down and relax', tier: 1 },
  { parts: ['giant', 'enormous'], blend: 'ginormous', clue: 'extremely huge', tier: 1 },
  { parts: ['work', 'alcoholic'], blend: 'workaholic', clue: 'someone addicted to working', tier: 1 },
  { parts: ['shop', 'alcoholic'], blend: 'shopaholic', clue: 'someone addicted to shopping', tier: 1 },
  { parts: ['cybernetic', 'organism'], blend: 'cyborg', clue: 'part human, part machine', tier: 1 },
  { parts: ['camera', 'recorder'], blend: 'camcorder', clue: 'a video camera that records', tier: 1 },
  { parts: ['phone', 'tablet'], blend: 'phablet', clue: 'a phone almost as big as a tablet', tier: 1 },
  { parts: ['malicious', 'software'], blend: 'malware', clue: 'harmful computer software', tier: 1 },

  // ---- tier 2: familiar blends ----
  { parts: ['iPod', 'broadcast'], blend: 'podcast', clue: 'an audio show you download', tier: 2 },
  { parts: ['web', 'seminar'], blend: 'webinar', clue: 'a seminar held online', tier: 2 },
  { parts: ['mock', 'documentary'], blend: 'mockumentary', clue: 'a fake documentary played for laughs', tier: 2 },
  { parts: ['net', 'etiquette'], blend: 'netiquette', clue: 'good manners online', tier: 2 },
  { parts: ['Britain', 'exit'], blend: 'Brexit', clue: 'Britain leaving the EU', tier: 2 },
  { parts: ['brother', 'romance'], blend: 'bromance', clue: 'a close bond between two men', tier: 2 },
  { parts: ['Labrador', 'poodle'], blend: 'labradoodle', clue: 'a friendly curly-coated dog cross', tier: 2 },
  { parts: ['lion', 'tiger'], blend: 'liger', clue: 'a lion-tiger hybrid, the biggest big cat', tier: 2 },
  { parts: ['tiger', 'lion'], blend: 'tigon', clue: 'a tiger-lion hybrid', tier: 2 },
  { parts: ['zebra', 'horse'], blend: 'zorse', clue: 'a zebra-horse hybrid', tier: 2 },
  { parts: ['turkey', 'duck', 'chicken'], blend: 'turducken', clue: 'three birds stuffed inside each other', tier: 2 },
  { parts: ['information', 'commercial'], blend: 'infomercial', clue: 'a long TV ad that looks like a show', tier: 2 },
  { parts: ['fantastic', 'fabulous'], blend: 'fantabulous', clue: 'wonderfully fantastic', tier: 2 },
  { parts: ['stagnation', 'inflation'], blend: 'stagflation', clue: 'a stagnant economy with rising prices', tier: 2 },
  { parts: ['spiced', 'ham'], blend: 'spam', clue: 'canned meat — and now junk email', tier: 2 },
  { parts: ['inter', 'network'], blend: 'internet', clue: 'the global network of networks', tier: 2 },
  { parts: ['Bombay', 'Hollywood'], blend: 'Bollywood', clue: "India's Hindi film industry", tier: 2 },
  { parts: ['information', 'entertainment'], blend: 'infotainment', clue: 'news presented as entertainment', tier: 2 },
  { parts: ['education', 'entertainment'], blend: 'edutainment', clue: 'learning through fun', tier: 2 },
  { parts: ['documentary', 'drama'], blend: 'docudrama', clue: 'a drama based on real events', tier: 2 },
  { parts: ['man', 'explain'], blend: 'mansplain', clue: 'explaining something condescendingly', tier: 2 },
  { parts: ['pal', 'alimony'], blend: 'palimony', clue: 'support paid to an ex-partner you never married', tier: 2 },
  { parts: ['net', 'citizen'], blend: 'netizen', clue: 'a citizen of the internet', tier: 2 },
  { parts: ['bride', 'Godzilla'], blend: 'bridezilla', clue: 'a very demanding bride', tier: 2 },

  // ---- tier 3: obscure blends ----
  { parts: ['electro', 'execution'], blend: 'electrocution', clue: 'death by electric shock', tier: 3 },
  { parts: ['Oxford', 'Cambridge'], blend: 'Oxbridge', clue: 'the two old English universities together', tier: 3 },
  { parts: ['affluence', 'influenza'], blend: 'affluenza', clue: 'unhappiness caused by wealth', tier: 3 },
  { parts: ['drama', 'comedy'], blend: 'dramedy', clue: 'a show that is both drama and comedy', tier: 3 },
  { parts: ['kid', 'adult'], blend: 'kidult', clue: 'an adult who loves kids’ things', tier: 3 },
  { parts: ['advertisement', 'editorial'], blend: 'advertorial', clue: 'an ad written like an article', tier: 3 },
  { parts: ['biographical', 'picture'], blend: 'biopic', clue: 'a film about a real person’s life', tier: 3 },
  { parts: ['breath', 'analyzer'], blend: 'breathalyzer', clue: 'a device that tests breath for alcohol', tier: 3 },
  { parts: ['car', 'hijacking'], blend: 'carjacking', clue: 'stealing a car by force', tier: 3 },
  { parts: ['fan', 'magazine'], blend: 'fanzine', clue: 'a magazine made by fans', tier: 3 },
  { parts: ['gasoline', 'alcohol'], blend: 'gasohol', clue: 'fuel mixed with alcohol', tier: 3 },
  { parts: ['hazardous', 'materials'], blend: 'hazmat', clue: 'dangerous substances', tier: 3 },
  { parts: ['helicopter', 'airport'], blend: 'heliport', clue: 'a place for helicopters to land', tier: 3 },
  { parts: ['jeans', 'leggings'], blend: 'jeggings', clue: 'tight stretchy jeans', tier: 3 },
  { parts: ['keyboard', 'guitar'], blend: 'keytar', clue: 'a keyboard you wear like a guitar', tier: 3 },
  { parts: ['magnetic', 'levitation'], blend: 'maglev', clue: 'a train that floats on magnets', tier: 3 },
  { parts: ['picture', 'element'], blend: 'pixel', clue: 'the smallest dot of a screen', tier: 3 },
  { parts: ['tar', 'macadam'], blend: 'tarmac', clue: 'an airport runway surface', tier: 3 },
  { parts: ['velvet', 'crochet'], blend: 'velcro', clue: 'a hook-and-loop fastener', tier: 3 },
  { parts: ['work', 'vacation'], blend: 'workation', clue: 'a holiday where you still work', tier: 3 },
  { parts: ['zucchini', 'noodle'], blend: 'zoodle', clue: 'a noodle made from zucchini', tier: 3 },
  { parts: ['chocolate', 'alcoholic'], blend: 'chocoholic', clue: 'someone addicted to chocolate', tier: 3 },
  { parts: ['Spanish', 'English'], blend: 'Spanglish', clue: 'a mix of Spanish and English', tier: 3 },
  { parts: ['Frankenstein', 'food'], blend: 'frankenfood', clue: 'genetically modified food', tier: 3 },
];

// Small deterministic RNG (mulberry32) so a seed replays the same game.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, rand) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Pick one game of 8 rounds: 3 easy, 3 medium, 2 hard, in that order so the
// forge heats up as you play. A seed replays the same 8 blends.
export function pickGame(seed) {
  const rand = mulberry32(seed);
  const byTier = (t) => shuffle(BLENDS.filter((b) => b.tier === t), rand);
  return [
    ...byTier(1).slice(0, 3),
    ...byTier(2).slice(0, 3),
    ...byTier(3).slice(0, 2),
  ];
}

// A guess counts when it spells the blend, ignoring case, spaces and hyphens.
export function normalise(text) {
  return text.toLowerCase().replace(/[^a-z]/g, '');
}

export function isCorrectGuess(blend, guess) {
  return normalise(guess) === normalise(blend);
}
