// Beowulf: items from the answer keys and the master word list in the teacher's guide.
import { testUnit } from "../testUnit";

const POETRY = {
  verse: ["alliterative verse", "the main poetic device in Beowulf and much Old English poetry: stressed sounds repeated at the beginning of words", ["assonance", "caesura"]],
  epithet: ["epithet", "an adjective or brief phrase that characterizes a person, place or thing by its most essential quality", ["kenning"]],
  assonance: ["assonance", "the repetition of similar vowel sounds within successive words"],
  epic: ["epic", "a long narrative poem in an elevated style that celebrates a hero's deeds and treats historical, national, religious or legendary themes", ["Beowulf"]],
  beowulf: ["Beowulf", "the first epic poem in the English language; one of the most important works of Anglo-Saxon literature"],
  kenning: ["kenning", "a metaphoric compound word or phrase that takes the place of a noun, such as \"whale-road\" for sea and \"swan-boat\" for ship"],
  caesura: ["caesura", "the device in Old English poetry that divides each line in the center into two half lines"],
  allusion: ["allusion", "an implied or indirect reference to a person, event, thing, written work or work of art"],
};
const FACTS = {
  composed: ["When was Beowulf most likely composed?", "eighth century", ["fifth century", "sixth century", "tenth century"]],
  subject: ["Beowulf is an Anglo-Saxon poem, but what is its subject matter?", "Scandinavian and Germanic", ["Germanic and French", "Danish and Spanish", "Swedish and French"]],
  setting: ["In which century does the story of Beowulf take place?", "sixth century", ["fourth century", "fifth century", "eighth century"]],
  cain: ["From whom do Grendel and his mother descend?", "Cain", ["Unferth", "an ancient race of monsters", "the Fire Dragon"]],
  defeat: ["How does Beowulf defeat Grendel?", "he tears off Grendel's arm with his bare hands", ["he outsmarts him and traps him in the hall", "he kills him with a special sword", "he stabs him with his dagger as he sleeps"]],
  hate: ["What psychological reason might explain Grendel's hatred of the men of Heorot?", "he is a distorted, ugly version of a man", ["he wants to marry and have children", "he is angry that he still lives with his mother", "he wants a mead hall in place of a murky lake"]],
  cup: ["What does Queen Wealhtheow bring Beowulf and his men at the welcome banquet?", "a glowing mead cup", ["a precious mailcoat", "a jeweled sword", "a minstrel to perform"]],
  governance: ["Seeing Grendel's arm, the Danes connect Beowulf's might with his...", "governance", ["strength", "intelligence", "kindness"]],
  grief: ["What is Hrothgar's view on the origin of grief?", "grief is heaven's decree", ["grief is brought on by man alone", "a warrior should not give in to grief", "grief is a process to work through"]],
  survive: ["Beowulf survives the she-monster's knife for which two reasons?", "his mailcoat and God's wisdom", ["his helmet and fate", "his shield and God's wisdom", "his bare hands and a prayer"]],
  sings: ["Who does the minstrel sing about after Grendel's mother is defeated?", "Beowulf", ["heroes of old", "Hrothgar", "the Dragon"]],
  fate: ["What does Beowulf say about Fate before jumping in the lake?", "Fate's ways are secret and final", ["Fate's ways are known by oracle", "Fate is a treasure to be won", "Fate is eternal and kind"]],
  rule: ["How long did Beowulf rule in Geatland?", "50 years", ["30 years", "40 years", "60 years"]],
  metaphor: ["\"Breathing out ruin, snorting hurricane\" is an example of...", "metaphor", ["simile", "personification", "metonymy"]],
  cowards: ["\"Shame upon you! Do your coward hearts knock...\" Who has the coward hearts?", "the ten warriors", ["the Danes", "Grendel and his mother", "Unferth and Heardred"]],
  hyperbole: ["\"...he bore down on the pygmy king\" is an example of...", "hyperbole", ["litotes", "synecdoche", "simile"]],
  anaphora: ["\"Together they quenched the fire, together beat out his loathsome life\" is an example of...", "anaphora", ["allusion", "chiasmus", "epithet"]],
  exchange: ["\"Fine requital, this, for his gifts in the mead hall!\" shows which Anglo-Saxon principle?", "exchange", ["organization", "capitalism", "craftwork"]],
};
// The master word list, by part of the poem.
const WORDS = {
  asunder: "apart; divided", avail: "to be of use; to help", brooding: "preoccupied with depressing thoughts",
  clarion: "a medieval trumpet, or the sound made by one", desolation: "a state of complete emptiness", ravenous: "extremely hungry; voracious",
  recompense: "repayment; compensation", roused: "awakened; stirred up", sinewy: "stringy, tough", spellbound: "enchanted; entranced",
  stupor: "a dazed or distressed state", tumult: "confusion, disorder", unbidden: "uninvited", unslaked: "not quenched; not satisfied", wallowed: "rolled the body clumsily",
  bade: "to utter or express", careering: "moving swiftly in an uncontrolled way in a specified direction", cloven: "split or divided in two", cumbrous: "heavy; cumbersome",
  curdling: "causing to separate into lumps and curds", desolate: "deserted of people; abandoned", dinned: "made loud, discordant sounds", heedless: "careless",
  infallible: "never failing; certain", keening: "wailing in grief", lustre: "sheen; gloss; reflected light", manifold: "various; varied", plumage: "collective covering",
  plummet: "a sharp drop down", undulation: "wavelike motion",
  accurst: "under a curse; accursed", anguish: "agonizing physical or mental pain", brandishing: "waving or flourishing (a weapon)", chiding: "scolding; rebuking",
  conflagration: "an extensive fire", confound: "to cause confusion or surprise", covetous: "greedy; wanting something that belongs to another", forsook: "abandoned; left entirely",
  lavish: "rich and extravagant", rampart: "a defensive barrier", shambled: "moved in a slow, shuffling, awkward manner", shivered: "broken into fragments",
  summit: "the highest point or peak", turreted: "tower-like reinforcement", wreathed: "surrounded; encircled",
};
const CLOSE = { stupor: ["spellbound", "tumult"], rampart: ["turreted"] };
const pick = (...ws) => ws.map((w) => [w, WORDS[w], CLOSE[w]]);
const GEATS = "Scandinavian people of southern Sweden; Beowulf's people";
const WIGLAF = "one of eleven warriors Beowulf chooses to fight the dragon, and the only one who stays loyal and courageous";
const HRUNTING = "a beautiful Danish sword given to Beowulf to fight Grendel's mother";
const PYRE = "a pile of wood or other material on which a corpse is burned as part of a funeral ceremony";

export const BEOWULF = [
  testUnit({
    id: 1, label: "Intro Quiz", name: "Introduction",
    words: [
      ...["verse", "epithet", "assonance", "epic", "beowulf", "kenning", "caesura"].map((k) => POETRY[k]),
      ["flyting", "a dispute or exchange of abuse or ridicule in verse between two characters"],
      ["J. R. R. Tolkien", "gave the 1936 lecture \"Beowulf: The Monsters and Critics,\" arguing that the monsters are essential to the poem"],
      POETRY.allusion,
    ],
    facts: [
      FACTS.composed, FACTS.subject,
      ["Why are the story and setting drawn from Scandinavian and Germanic regions?", "the Saxons came to England from there", ["the poet was interested in global culture", "stories from there are more interesting", "the poet had traveled in those regions"]],
      ["What poetic form does Serraillier use in his retelling of Beowulf?", "blank verse", ["villanelle", "a series of sonnets", "free verse"]],
      ["How does the Christian poet treat the heathen Scandinavian story? (two parts)", "he ennobles Beowulf in a wider moral context, and blends the pagan story with Christian themes", ["he adds no Christian elements, and simply retells the old pagan story as he first heard it", "he removes the monsters and the battles, and turns the pagan story into a Christian sermon", "he mocks the pagan heroes and their gods, and shows that Beowulf's battles had no meaning"]],
      FACTS.setting, FACTS.cain,
      ["When was Beowulf first printed?", "1815", ["1625", "1750", "1915"]],
    ],
  }),
  testUnit({
    id: 2, label: "Part 1 Quiz", name: "Grendel",
    words: [
      ["Geats", GEATS],
      ["minstrel", "a medieval singer or musician who sang or recited poetry about distant places or historical events, real or imaginary"],
      ["Unferth", "one of Hrothgar's warriors, who is jealous of Beowulf and challenges his bravery"],
      ...pick("asunder", "avail", "brooding", "clarion", "desolation", "ravenous", "recompense", "roused", "sinewy", "spellbound", "stupor", "tumult", "unbidden", "unslaked", "wallowed"),
    ],
    facts: [
      ["What does Hrothgar reward with rings, ornaments and bracelets at feasts?", "bravery and loyalty", ["kindness", "gold and silver", "entertainment"]],
      ["How many years has Grendel attacked Heorot?", "12", ["6", "8", "10"]],
      ["How many warriors does Beowulf take to Denmark?", "14", ["10", "12", "16"]],
      FACTS.cup,
      ["What did Grendel hear and despise as he approached the feast?", "all of it: revelry, merriment, the minstrel's song and the harp", ["only the revelry of heroes and the clashing of their swords", "only the voices of Beowulf's men as they planned a trap", "nothing at all, because every warrior in the hall was asleep"]],
      FACTS.defeat, FACTS.hate, FACTS.governance,
      ["Besides Beowulf, whom does Hrothgar thank for his people's deliverance?", "God", ["the other Danes", "his wife", "Wiglaf"]],
      ["What does the minstrel sing of to celebrate Grendel's defeat?", "heroic deeds of old", ["Beowulf's own deeds", "the greatness of Heorot", "the death of Grendel"]],
    ],
  }),
  testUnit({
    id: 3, label: "Part 2 Quiz", name: "Grendel's Mother",
    words: [
      ["Hrunting", HRUNTING],
      ["thane", "in Anglo-Saxon England, a man who held land granted by the king"],
      ["torrent", "a fast-moving stream of water"],
      ...pick("bade", "careering", "cloven", "cumbrous", "curdling", "desolate", "dinned", "heedless", "infallible", "keening", "lustre", "manifold", "plumage", "plummet", "undulation"),
    ],
    facts: [
      ["\"Gurgling\" and \"bubbling\" imitate a sound. What is this called?", "onomatopoeia", ["personification", "alliteration", "exposition"]],
      ["To whom does Beowulf want his treasure sent if he dies?", "Hygelac", ["Unferth", "Wealhtheow", "Hrothgar"]],
      ["With what does Beowulf slay Grendel's mother?", "a sword forged by giants", ["a spear he found in the lake", "a mallet forged by trolls", "his bare hands"]],
      ["What trophy does Beowulf bring to the surface?", "Grendel's head", ["Grendel's mother's head", "a dragon's arm", "a golden goblet"]],
      FACTS.grief, FACTS.survive,
      ["Name two things in the \"rich feasting\" when Beowulf returns.", "exchange of treasure and loud revelry of heroes", ["a mailcoat and an exchange of treasure", "a minstrel's song and the gift of a sword", "mead and an archery contest for the men"]],
      ["Beowulf dives upward with the head, trailing bubbles. What does the passage include?", "all three: Central One Idea, setting and imagery", ["only imagery, because it describes bubbles", "only setting, because it describes the lake", "only Central One Idea, because he has won"]],
      FACTS.sings, FACTS.fate,
    ],
  }),
  testUnit({
    id: 4, label: "Part 3 Quiz", name: "The Fire Dragon",
    words: [
      ["Wiglaf", WIGLAF], ["pyre", PYRE],
      ["flagon", "a large metal or pottery vessel for serving wine or mead"],
      ...pick("accurst", "anguish", "brandishing", "chiding", "conflagration", "confound", "covetous", "forsook", "lavish", "rampart", "shambled", "shivered", "summit", "turreted", "wreathed"),
    ],
    facts: [
      FACTS.rule,
      ["Where does the dragon live?", "a burial mound fortified with ramparts", ["a cave at the bottom of a lake", "a hole leading to an underground cavern", "a mountain cave turreted with iron rods"]],
      FACTS.metaphor,
      ["What does Beowulf ask to see before he dies?", "a banquet of jewels", ["a silver plate", "a treasured sword", "a golden goblet"]],
      FACTS.cowards, FACTS.hyperbole, FACTS.anaphora, FACTS.exchange,
      ["What set the dragon off on a fiery rampage?", "a stranger stole a couple of things", ["an arrow pierced his coat", "the Geats declared war on him", "the Geats were growing too numerous"]],
      ["Name two items hung on Beowulf's funeral pyre.", "helmets and shield", ["tapestries and flagons", "silverware and sword", "daggers and scepter"]],
    ],
  }),
  testUnit({
    id: 5, label: "Final Exam", name: "Beowulf",
    words: [
      POETRY.beowulf, POETRY.verse,
      ["Heorot", "the palace of King Hrothgar and the mead hall for the warrior Danes"],
      POETRY.allusion, POETRY.caesura,
      ["Wealhtheow", "Hrothgar's wife and queen"],
      POETRY.epic, POETRY.assonance,
      ["fen", "a low and marshy area of land"],
      POETRY.kenning, ["Wiglaf", WIGLAF], POETRY.epithet,
      ["lair", "the den or dwelling of a wild animal"],
      ["Geats", GEATS],
      ["cataract", "a large waterfall"],
      ["Hygelac", "Beowulf's father"],
      ["Hrunting", HRUNTING],
      ["moor", "a tract of open, uncultivated land"],
      ["pyre", PYRE],
      ["crag", "a steep or rugged cliff"],
      ...pick("unbidden", "sinewy", "avail", "clarion", "unslaked", "roused", "plummet", "bade", "heedless", "cloven", "dinned", "cumbrous", "curdling", "infallible", "confound", "brandishing", "shivered", "covetous", "wreathed", "anguish"),
    ],
    facts: [
      ...["composed", "subject", "setting", "cain", "defeat", "hate", "cup", "governance", "grief", "survive", "anaphora", "sings", "fate", "rule", "metaphor", "hyperbole", "cowards", "exchange"].map((k) => FACTS[k]),
      ["The cowards \"shambled away.\" Why does the poet choose that verb?", "it reinforces and reveals the truth of Wiglaf's statement", ["it has the right sound and sense for the sentence", "it shows off the poet's wide range of vocabulary", "it gives the sentence more style and variety"]],
      ["What do the closing lines say Beowulf was, of all kings?", "all four: mightiest, mildest, kindest to his people and keenest for praise", ["only the mightiest in valour, since the poem is about his battles", "mightiest, kindest and keenest for praise, but never the mildest", "the richest, the oldest, the wisest and the most feared by his enemies"]],
      ["Who calms the angry warrior and says, \"pay no heed to Unferth\"?", "Hrothgar", ["Wealhtheow", "Aeschere", "Hygelac"]],
      ["Who cries, \"Where is Grendel's mother?\" and dares her to stop hiding?", "Beowulf", ["Unferth", "Hrothgar", "Wiglaf"]],
      ["Who prowls the headland, \"tricked of his treasure,\" and goes out in rage at nightfall?", "the dragon", ["Grendel", "Beowulf", "Wiglaf"]],
      ["Who orders an iron shield because linden wood would warp in heat?", "Beowulf", ["Hrothgar", "Unferth", "Hygelac"]],
      ["Who springs at the beast without a shield, out of love for his lord?", "Wiglaf", ["Hygelac", "Unferth", "Heardred"]],
    ],
  }),
];
