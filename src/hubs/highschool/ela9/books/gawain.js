// Sir Gawain and the Green Knight: items from the answer keys, master word list and quick-reference pages.
import { testUnit } from "../testUnit";

const FIT1 = [
  ["abated", "ceased"], ["accoutrements", "accessories", ["vesture"]], ["acutely", "sharply"], ["bruited", "made widely known"], ["brusque", "curt; snippy"],
  ["burnished", "polished", ["scintillating"]], ["dais", "raised platform"], ["deign", "to condescend; to lower oneself"], ["delectable", "delightful"], ["dismayed", "discouraged"],
  ["doughty", "courageous", ["mettlesome", "gallant"]], ["eminent", "prominent; distinguished", ["gallant"]], ["ensuing", "following"], ["gainsaying", "denying; contradicting"], ["gallant", "splendid; stately"],
  ["jollity", "merriment"], ["mettlesome", "full of spirit"], ["mien", "demeanor"], ["outstripped", "excelled"], ["repast", "food and drink"],
  ["reprieve", "respite; delay of sentence"], ["retinue", "train of attendants"], ["scintillating", "gleaming"], ["vaunts", "boasts"], ["vesture", "outer garment"],
];
const FIT2 = [
  ["annealed", "made stronger or more resolute"], ["bartering", "exchanging of goods or services"], ["blithely", "with kindness; gladly"], ["chevalier", "knight; mounted soldier"], ["crenellations", "ramparts built around the top of a castle"],
  ["dalliance", "light talking; chatting", ["repartee"]], ["discreet", "showing prudence or wise self-restraint"], ["hoary", "white or gray with age"], ["irreproachably", "free from blame"], ["lambent", "softly gleaming or glowing"],
  ["lithe", "flexible; slender"], ["parlous", "perilous"], ["repartee", "a conversation with quick, witty replies"], ["requite", "return; pay back"], ["rubious", "ruby-colored; red"],
  ["scion", "descendant; heir"], ["sooth", "truth", ["troth"]], ["stalwart", "strong and sturdy"], ["trice", "a brief moment; instantly"], ["vernal", "in spring"], ["wending", "traveling; going"],
];
const FIT3 = [
  ["abrade", "to rub; to scrape"], ["absolution", "forgiveness of sins", ["clemency"]], ["adroitness", "dexterity; skill"], ["aspersions", "false insinuations; slander"], ["behest", "command; urgent request"],
  ["caitiff", "a base, wretched person"], ["clemency", "gentleness; mercy"], ["debonairly", "graciously; courteously", ["winsome"]], ["desist", "to cease or stop"], ["hapless", "unfortunate; unlucky"],
  ["harried", "harassed; distressed by attack"], ["malignity", "harmful potential"], ["manifold", "many; various", ["multifarious"]], ["multifarious", "diverse; various"], ["pell-mell", "disorderly; confused", ["tumultuous"]],
  ["punctilious", "careful; detailed; fastidious", ["solicitous"]], ["quagmire", "swamp or marshy area"], ["repine", "to complain; to grumble"], ["resounds", "well-known over a long period or wide area"], ["solicitous", "full of care or concern"],
  ["spate", "a sudden flood, rush, or outpouring"], ["travail", "difficult labor or toil; hardship"], ["tumultuous", "full of commotion and uproar"], ["winsome", "pleasant; charming"],
];
const FIT4 = [
  ["amiably", "pleasantly; friendly"], ["assiduously", "constantly; diligently"], ["assignation", "appointment; meeting"], ["audacious", "daring; bold", ["uncowed"]], ["avail", "benefit; profit"],
  ["bane", "destruction; ruin"], ["barrow", "mound of earth or stones placed over a burial site"], ["fain", "ready; willing"], ["feint", "a deceptive move"], ["fervent", "ardent; passionate"],
  ["galled", "exasperated; vexed", ["rancorous"]], ["nimbly", "quickly; dexterously"], ["obliquely", "slantwise; at an angle"], ["paladin", "a heroic knight"], ["rancorous", "bitter; resentful"],
  ["recompense", "compensation; repayment", ["avail"]], ["reproved", "scolded; rebuked"], ["riving", "tearing; splitting", ["sunder"]], ["rueful", "deplorable; pitiable"], ["sunder", "separate"], ["uncowed", "unthreatened; unfrightened"], ["whetted", "sharpened by grinding or friction"],
];
const ALL = Object.fromEntries([...FIT1, ...FIT2, ...FIT3, ...FIT4].map((w) => [w[0], w]));
const pick = (...ws) => ws.map((w) => ALL[w]);
const CHIVALRY = ["chivalry", "the spirit and character of knighthood: honor, courtesy, and generosity", ["courtesy"]];
const TROTH = ["troth", "faithfulness", ["sooth"]];
const PENTANGLE = ["pentangle", "the five-pointed symbol for five interrelated virtues of the knight that make up holy truth"];
const MERLIN = "Merlin";

export const GAWAIN = [
  testUnit({
    id: 1, label: "Fit I Quiz", name: "Fit I",
    words: FIT1,
    ideas: [
      ["Brutus", "grandson or great-grandson of Aeneas who landed at Totnes and named the island Britain from his own name"],
      ["Camelot", "the location of King Arthur's court"],
      ["blazon", "coat of arms; insignia"],
      CHIVALRY,
    ],
    facts: [
      ["Who is Guinevere?", "King Arthur's wife and queen", ["a woman Gawain meets along the road", "the wife of Lancelot", "a woman Gawain bows to at the castle door"]],
      ["In some accounts, who is credited with making the Round Table?", MERLIN, ["Morgan the Fay", "Arthur", "Aeneas"]],
      ["\"Listen to my lay but a little while.\" Which three things does the poet say about it?", "heard in the city; spoken; alliterative verse", ["bold in story; alliterative; full of spondees", "poetry; traditional subject; a joy to hear", "in story; a good plot; chivalry and knighthood"]],
      ["What is the opening setting (time and place) of the poem?", "Camelot at Christmastide", ["Logres in the fall", "the Green Chapel", "King Arthur's court in the summer"]],
      ["What is the reputation of King Arthur's court at this time?", "outstanding", ["mediocre", "negative", "terrible"]],
    ],
  }),
  testUnit({
    id: 2, label: "Fit II Quiz", name: "Fit II",
    words: FIT2,
    ideas: [
      ["Yuletide", "December or January; Christmas and connected festivities"],
      TROTH, PENTANGLE,
      ["five wits", "these represent the inner self, the spiritual self, that can practice virtue or vice"],
      ["courtesy", "one of the principal virtues of knighthood"],
    ],
    facts: [
      ["Why does the poet use so much seasonal imagery in stanzas 22-23?", "its contrasts heighten the suspense of Gawain's predicament", ["the poet did not have much else to do in the winter", "it shows how much the poet loves nature and the seasons", "it shows how much Gawain loves nature and the seasons"]],
      ["\"Why falter I or fear? What should man do but dare?\" Which virtues does Gawain show?", "faith and courage", ["faith and physical strength", "generosity and kindness", "faith and forgiveness"]],
      ["What does Gawain attend just before he leaves on his journey?", "mass", ["a gala", "a wedding", "a hunt"]],
      ["Who or what is etched on the inside of Gawain's shield?", "Mary, the Queen of Heaven", ["the pentangle with a cross over it", "Lancelot's spear", "a brief poem"]],
      ["Who said, \"And I think it fitter to fall dead than fail in my errand\"?", "Gawain", ["the host of the castle", "King Arthur", "one of the host's servants"]],
    ],
  }),
  testUnit({
    id: 3, label: "Fit III Quiz", name: "Fit III",
    words: FIT3,
    ideas: [
      ["tackle", "equipment"],
      ["harts and hinds", "deer"],
      ["heath", "a tract of uncultivated land"],
      ["certes", "certainly; in truth"],
      ["Rood", "the cross on which Jesus was crucified"],
    ],
    facts: [
      ["In the first temptation, which two virtues of Gawain does the wife say all folk esteem?", "his honor and courtesy", ["his faith and kindness", "his love and charity", "his fortitude in mind and heart"]],
      ["The host's wife says no one can excel Gawain. What is his witty response?", "she did better than him by marrying the host", ["there are probably many men better than him", "he is overrated and has little to offer", "she should politely take back her comment"]],
      ["The host says, \"Third time, throw best!\" What does this forebode?", "Gawain's slip-up in the third exchange, and the Green Knight", ["the three battles that he will encounter on his journey", "an internal struggle that he will fight and win alone", "the key virtues he will need to reach the Green Chapel"]],
      ["Which three animals do the host and his men hunt?", "deer, boar, fox", ["deer, boar, lynx", "fox, water buffalo, deer", "elk, deer, bear"]],
      ["In the third temptation, what does Gawain's unsettled sleep reveal about why he could not give in?", "his fated meeting with the Green Knight weighed on his mind", ["he knew that giving in to the lady would be immoral", "he feared for the host, who was still out on the hunt", "his thoughts about chivalry and knighthood weighed on him"]],
    ],
  }),
  testUnit({
    id: 4, label: "Fit IV Quiz", name: "Fit IV",
    words: FIT4,
    ideas: [
      ["halidom", "holiness; sanctity"],
      ["oratory", "a small private chapel"],
      ["demesne", "estate; realm"],
      ["Morgan the Fay", "a complex and ambiguous enchantress/goddess"],
      [MERLIN, "famous wizard of King Arthur's court"],
    ],
    facts: [
      ["What does the guide so often encourage Gawain to do on the way to the Green Chapel?", "to quit searching for the Green Knight", ["to go straight ahead without stopping", "to look for treasure along the way", "to watch for beasts, ogres and giants"]],
      ["What horrifying sound does Gawain hear at the Green Chapel?", "a scythe being sharpened on a grindstone", ["a group of birds ominously chirping", "a pack of snarling hounds", "an axe chopping down a tree"]],
      ["How does the poet, through Gawain's eyes, measure the Green Knight's Danish axe?", "by the girdle", ["in inches", "by the size of his shield", "in ells"]],
      ["What two moral failings does Gawain pronounce against himself?", "cowardice and covetousness", ["cowardice and envy", "anger and gluttony", "sloth and greed"]],
      ["Other than the girdle, what is the physical sign of Gawain's unfaithfulness?", "a scar on his neck", ["the loss of a limb", "a missing finger", "a scratch on his forehead"]],
    ],
  }),
  testUnit({
    id: 6, label: "Quick Facts", name: "Style, Structure and Symbols",
    ideas: [
      ["Fits I-IV", "the four parts of the poem"],
      ["bob and wheel", "the two-syllable line and four-line group that end each stanza, rhyming ABABA"],
      ["the beheading game, the seduction attempts, and the exchange of winnings", "the three folkloric plots that are linked together in the poem"],
      ["Green Knight and Host", "a parallel pair of men in the poem"],
      ["three hunts", "parallel to the three temptations"],
      ["the axe", "characteristic weapon of heathen Norse invaders; Stone sees it as a truth-bringer"],
      ["the wintry landscape", "symbol of Gawain's spiritual state"],
      ["green", "truth; wild nature; the Celtic otherworld", ["blue"]],
      ["red", "love and service (Gawain)"],
      ["gold", "nobility"],
      ["blue", "faithfulness; truth (Mary; Gawain's robe)", ["green"]],
    ],
    facts: [
      ["In what language and century was the poem written?", "Middle English, fourteenth century", ["Old English, eighth century", "Middle English, twelfth century", "Modern English, sixteenth century"]],
      ["What part of England does the poetry come from?", "the west/northwest midlands", ["the southeast coast", "the city of London", "the far southwest"]],
      ["Describe the basic line of the poem.", "four stresses, with a caesura after two", ["five stresses, with a caesura after three", "four stresses, with no caesura at all", "six stresses, with a caesura after two"]],
      ["Which half of the line generally carries the weight of the meaning?", "the first half", ["the second half", "both halves equally", "neither; the bob carries it"]],
      ["The poetry combines which Northern and Southern elements?", "Norse and French", ["Danish and Italian", "Scottish and Spanish", "Celtic and Roman"]],
      ["Which two medieval types are combined in the Green Knight?", "the wild man of the woods and the green man", ["the wizard and the wise old king", "the court fool and the wandering minstrel", "the romance knight and the holy hermit"]],
      ["What is the main achievement of the Green Knight, making him a symbol of truth?", "truth-bringing", ["winning battles", "protecting nature", "teaching courtly love"]],
    ],
  }),
  testUnit({
    id: 5, label: "Final Exam", name: "Sir Gawain and the Green Knight",
    words: pick("delectable", "mien", "abated", "accoutrements", "vaunts", "annealed", "sooth", "lithe", "dalliance", "bartering", "resounds", "adroitness", "spate", "desist", "clemency", "rueful", "sunder", "avail", "feint", "bane"),
    ideas: [
      ["Arthur", "the legendary king of the Knights of the Round Table at Camelot"],
      ["Round Table", "created for Arthur's knights to avoid seating by rank; some accounts credit Merlin with making it"],
      ["lay", "a short lyric or narrative poem intended to be recited or sung by a minstrel"],
      ["lords and liegemen", "men of rank and high position; noblemen"],
      PENTANGLE,
      ["Logres", "the name of King Arthur's realm in Britain"],
      ["five fingers", "these represent the body, the physical self, that can practice virtue or vice"],
      [CHIVALRY[0], CHIVALRY[1]],
      ["braches", "hunting hounds"],
      [TROTH[0], TROTH[1]],
    ],
    facts: [
      ["To where does the poet trace the origin of England?", "heroic classical times", ["the Byzantine Empire", "Finland", "ancient Egypt"]],
      ["What is the mood of the people of Camelot at the opening?", "festive; celebratory", ["excited; emotional", "anxious; distressed", "dour; sad"]],
      ["\"Fairest of form was this queen, / Glinting and grey of eye.\" Who is she?", "Guinevere", ["the host's wife", "Lady Macbeth", "Gawain's future wife"]],
      ["The Green Knight has no hauberk, helmet or armor. What does this reveal about his purpose?", "he came to bring a specific test, not combat", ["he came to fight all of Arthur's knights", "he wanted to fight and feared nobody", "he was too confident to need any armor"]],
      ["What did the Green Knight hold in each hand when he heaved into the hall?", "axe; holly cluster", ["hammer; basket", "spear; picture", "hauberk; helmet"]],
      ["Did members of King Arthur's court perceive the Green Knight as supernatural?", "yes", ["no", "some did; some didn't", "only Gawain did"]],
      ["What is one main reason Arthur answered the Green Knight's challenge himself?", "to defend the honor and renown of his court", ["he was feeling courageous that evening", "he felt he needed to defend his queen", "he was angry that his feast was disturbed"]],
      ["What is Gawain's most virtuous action, and likely the Central One Idea of Fit I?", "he is willing to lay down his life for his uncle's", ["he is willing to take on the journey all alone", "he is willing to take a leap of faith", "he is willing to be courageous in danger"]],
      ["True or false? In courtesy, inner values correspond to outer: cleanliness signifies purity, and appearance is reality.", "true", ["false", "false; that describes the five wits", "false; that describes the virtues"]],
      ["Who or what is Gringolet?", "Gawain's horse", ["Gawain's shield", "an edict", "a jousting contest"]],
      ["\"His face was fierce as fire, free was his speech.\" Whom does this describe?", "Sir Bertilak", ["Gawain", "Arthur", "Lancelot"]],
      ["What did people on the journey tell Gawain about the Green Knight?", "they had never seen him or anyone of that color", ["he was up there, just a little way ahead", "he was too deadly, and no one escaped alive", "Gawain should stop, or death would follow"]],
      ["Outside of his battles, what was Gawain's journey to the castle like?", "harrowing and difficult", ["fairly easy", "fast and whimsical", "fun and adventurous"]],
      ["With whom did Gawain have to fight on his journey?", "dragons, bears, wild men", ["dragons, wildcats, dwarves", "wolves, mammoths, warriors", "wolves, ogres, gorgons"]],
      ["Why is the image of Mary etched on the inside of Gawain's shield?", "so that when he beholds her, his heart will not fail", ["to remind him of his own religious inclination", "so that he can pray to her at the time of his death", "to remind him always to speak and act in truth"]],
      ["Where did Gawain go each time the host's wife left him?", "to mass", ["to dinner", "to the sitting room", "to visit the hunters"]],
      ["\"For twice I have tested you, and twice found you true.\" Which device is this?", "anaphora", ["conundrum", "personification", "epistrophe"]],
      ["Why does Gawain accept the girdle and keep it concealed?", "he thinks it will save his life", ["he thinks it will give him great power", "he likes the style of the girdle", "he wants to defeat the Green Knight with it"]],
      ["When the host's wife first enters to tempt him, where within himself does Gawain consider it?", "in his soul", ["in his being", "in his mind", "in his body"]],
      ["What does Gawain go to the chapel for after the third temptation?", "confession", ["mass", "marriage", "peace and contentment"]],
      ["What is ironic about Gawain's going to confession?", "he still kept something hidden", ["he enjoyed the experience", "he received a blessing", "he succeeded in overcoming temptation"]],
      ["Gawain's turquoise tunic after the fox hunt is ironic because blue is the color of...", "faithfulness", ["love", "friendship", "forgiveness"]],
      ["\"I should become a cowardly knight with no excuse whatever.\" To whom is Gawain talking?", "the guide", ["the host", "Arthur", "the host's wife"]],
      ["\"It had a hole in each end and on either side.\" To what does this refer?", "the Green Chapel", ["the place where Gawain fought an ogre", "an area outside Arthur's castle", "the place where Gawain rested on his way"]],
      ["\"No din shall make me dread / Although today I die.\" What does this reveal in Gawain?", "courage, faith and honor", ["courage, but not faith", "honor, but not courage", "pride, anger and envy"]],
      ["How many blows did the Green Knight take at Gawain, and what happened on the last?", "three; a nick for unfaithfulness", ["two; his axe was stayed", "four; it scared Gawain", "three; a severe gash on the arm"]],
      ["Which two reasons does the Green Knight give for forgiving Gawain?", "he confessed his faults, and did penance at the point of the axe", ["he suffered much on his journey, and overcame his temptation", "he achieved great renown, and stayed humble the whole time", "he was virtuous in the castle, and courteous to the host's wife"]],
      ["Why was the Green Knight sent to King Arthur's court?", "to test the pride and reputation of the Round Table", ["to settle an old score with King Arthur", "to stir up trouble and cause fear in the court", "to see if a knight could become legendary"]],
      ["What kind of battling mostly takes place in the poem?", "internal: battling temptation", ["external: battling the elements", "external: battling beasts and creatures", "internal: battling loneliness"]],
      ["What will each man of the brotherhood wear in honor of Sir Gawain?", "a green baldric", ["a blue girdle", "a red sword patch", "a green shield"]],
    ],
  }),
];
