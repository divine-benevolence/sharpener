// Quick facts, asked in many combinations. Each table: question with {}, then lines of
// thing | answer | a word more (optional; otherwise `say` is used, with {} for the thing and @ for the answer)
export default [
  { field: 'Word roots', say: '{} means @.', ask: 'The root “{}” means…', rows: String.raw`
chron-|time|Chronic, chronicle, synchronise.
-phile|lover|Bibliophile, audiophile, cinephile.
phon-|sound|Telephone, symphony, phonetic.
therm-|heat|Thermometer, thermos, hypothermia.
hydr-|water|Hydrant, dehydrate, hydrogen.
geo-|earth|Geography, geometry, geology.
bio-|life|Biography, antibiotic, symbiosis.
-cide|killing|Pesticide, homicide, decide: to cut off.
-graph|writing|Autograph, photograph, graphite.
tele-|far|Telescope, telepathy, television.
micro-|small|Microbe, microphone, microscope.
macro-|large|Macroeconomics, macro lens.
poly-|many|Polygon, polyglot, Polynesia.
omni-|all|Omnivore, omnipotent, and bus, from omnibus.
pseud-|false|Pseudonym, pseudoscience.
neo-|new|Neolithic, neonatal, neon.
paleo-|old|Paleontology, Paleolithic.
crypt-|hidden|Cryptic, encrypt, crypt.
derm-|skin|Dermatology, epidermis, hypodermic.
cardi-|heart|Cardiac, electrocardiogram.
neur-|nerve|Neuron, neurology, neurotic.
ped-, in Latin|foot|Pedal, pedestrian, expedite.
paed-, in Greek|child|Paediatrician, encyclopaedia, pedagogue.
manu-|hand|Manuscript, manicure, manage.
dict-|say|Dictionary, predict, verdict.
scrib-|write|Scribble, describe, manuscript.
spec-|look|Spectacle, inspect, suspicious.
port-|carry|Portable, import, porter.
rupt-|break|Rupture, interrupt, bankrupt.
tract-|pull|Tractor, attract, extract.
luc-|light|Lucid, translucent, Lucifer.
aqu-|water, in Latin|Aquarium, aqueduct.
terr-|land|Territory, terrace, Mediterranean.
mal-|bad|Malice, malaria, dismal.
bene-|good|Benefit, benevolent, benign.
ambi-|both|Ambidextrous, ambiguous, ambivalent.
circum-|around|Circumference, circumstance, circus.
inter-|between|International, interval, interrupt.
sub-|under|Submarine, subtle, suburb.
trans-|across|Transport, translate, transparent.
ante-|before|Anteroom, antique, a.m.
post-|after|Postpone, posterity, p.m.
morph-|shape|Morphology, metamorphosis, amorphous.
path-|feeling or suffering|Sympathy, pathology, apathy.
soph-|wisdom|Philosophy, sophomore, sophisticated.
anthrop-|human being|Anthropology, philanthropy.
ornith-|bird|Ornithology, Ornithomimus.
dendr-|tree|Dendrite, rhododendron.
somn-|sleep|Insomnia, somnambulist.
noct-|night|Nocturne, equinox, nocturnal.
lith-|stone|Monolith, lithograph, lithium.
-vore|eater|Carnivore, devour, voracious.
kine-|movement|Kinetic, cinema, telekinesis.
ver-|true|Verify, verdict, very.
cred-|believe|Credit, credible, incredulous.
fract-|break apart|Fraction, fracture, fragile.
` },
  { field: 'Borrowed words', say: 'It comes from @.', ask: 'Which language gave English the word “{}”?', rows: String.raw`
robot|Czech|Robota, forced labour. From a play of 1920.
sauna|Finnish|The most successful Finnish word abroad.
ketchup|Hokkien Chinese|Once a sauce of fermented fish.
ski|Norwegian|From Old Norse for a split piece of wood.
yoghurt|Turkish|From a word for thickening.
algorithm|Arabic|After the mathematician al-Khwarizmi.
kindergarten|German|A garden of children.
tattoo, on skin|Polynesian|Captain Cook's crew brought the word home.
boomerang|Dharug, Australia|From the people of the Sydney area.
kangaroo|Guugu Yimithirr, Australia|It was the name of one kind, not I don't know.
tycoon|Japanese|Taikun, great lord.
shampoo|Hindi|From a word meaning press or knead.
chocolate|Nahuatl, Mexico|From the language of the Aztecs.
igloo|Inuit|It means any house.
paprika|Hungarian|From Serbian, from Latin for pepper.
ombudsman|Swedish|A representative of the people.
geyser|Icelandic|After one hot spring, Geysir.
fjord|Norwegian|Related to ford and ferry.
safari|Swahili|A journey, from Arabic.
whisky|Gaelic|Uisge beatha, water of life.
penguin|Welsh, probably|Pen gwyn, white head, perhaps.
tea|Hokkien Chinese|Chai came by land from northern China, tea by sea.
candy|Arabic|Qandi, made of sugar.
mammoth|Russian|Perhaps from a word for earth.
vampire|Serbian|It spread through Europe in the 1730s.
yacht|Dutch|Jacht, a fast hunting ship.
cookie|Dutch|Koekje, little cake.
coach|Hungarian|After Kocs, a village that built good carriages.
ukulele|Hawaiian|Jumping flea.
chutney|Hindi|From a word meaning to lick.
orang-utan|Malay|Person of the forest.
bamboo|Malay, probably|It came through Dutch or Portuguese.
mosquito|Spanish|Little fly.
piano|Italian|Short for soft and loud.
zero|Arabic|Sifr, empty, which also gave cipher.
magazine|Arabic|Storehouses: first of goods, then of stories.
slogan|Gaelic|A battle cry of the clans.
trek|Afrikaans|From Dutch for pull.
bungalow|Hindi|A house in the style of Bengal.
guitar|Spanish|From Arabic, from Greek kithara.
gymnasium|Greek|A place to train naked.
saga|Old Norse|A thing said.
` },
  { field: 'Capitals', say: 'The capital of {} is @.', ask: 'What is the capital of {}?', rows: String.raw`
Australia|Canberra
Canada|Ottawa
Brazil|Brasília|Planned in the 1950s in the shape of a bird or aeroplane.
Turkey|Ankara
Morocco|Rabat
New Zealand|Wellington
Switzerland|Bern
Nigeria|Abuja
Vietnam|Hanoi
Pakistan|Islamabad
Kazakhstan|Astana|It has changed its name several times since 1961.
Myanmar|Naypyidaw
Kenya|Nairobi
Ethiopia|Addis Ababa|New flower, in Amharic.
Mongolia|Ulaanbaatar|Red hero. The coldest capital on average.
Nepal|Kathmandu
Bhutan|Thimphu|It manages without traffic lights.
Sri Lanka|Sri Jayawardenepura Kotte|Officially. Colombo is the largest city.
Iceland|Reykjavík|Bay of smoke, for its steam.
Finland|Helsinki
Estonia|Tallinn
Latvia|Riga
Lithuania|Vilnius
Poland|Warsaw
Slovakia|Bratislava|It borders two other countries.
Slovenia|Ljubljana
Croatia|Zagreb
Bulgaria|Sofia
Romania|Bucharest
Hungary|Budapest|Buda and Pest became one in 1873.
Peru|Lima
Ecuador|Quito
Chile|Santiago
Uruguay|Montevideo
Paraguay|Asunción
Colombia|Bogotá
Venezuela|Caracas
Cuba|Havana
Jamaica|Kingston
Ghana|Accra
Senegal|Dakar
Mali|Bamako
Tanzania|Dodoma
Uganda|Kampala
Rwanda|Kigali
Zambia|Lusaka
Zimbabwe|Harare
Madagascar|Antananarivo
Jordan|Amman
Lebanon|Beirut
Oman|Muscat
Iran|Tehran
Uzbekistan|Tashkent
Cambodia|Phnom Penh
Laos|Vientiane
Philippines|Manila
Malaysia|Kuala Lumpur|Muddy confluence, in Malay.
Fiji|Suva
Papua New Guinea|Port Moresby
Georgia|Tbilisi
Armenia|Yerevan
Azerbaijan|Baku|The lowest capital, below the level of the sea.
` },
  { field: 'Who made it', say: '{} is by @.', ask: 'Who is behind {}?', rows: String.raw`
Pride and Prejudice|Jane Austen
War and Peace|Leo Tolstoy
Crime and Punishment|Fyodor Dostoevsky
The Metamorphosis|Franz Kafka
Mrs Dalloway|Virginia Woolf
Moby-Dick|Herman Melville
Beloved|Toni Morrison
The Name of the Rose|Umberto Eco
Gitanjali|Rabindranath Tagore|He also wrote the anthems of India and Bangladesh.
Don Quixote|Miguel de Cervantes
Faust, the play in two parts|Johann Wolfgang von Goethe
The Little Prince|Antoine de Saint-Exupéry
Norwegian Wood, the novel|Haruki Murakami
Midnight's Children|Salman Rushdie
Leaves of Grass|Walt Whitman
The Waste Land|T. S. Eliot
A Doll's House|Henrik Ibsen
The Seagull, the play|Anton Chekhov
Waiting for Godot|Samuel Beckett
The Four Seasons|Antonio Vivaldi
The Magic Flute|Wolfgang Amadeus Mozart
Swan Lake|Pyotr Ilyich Tchaikovsky
The Ring cycle|Richard Wagner
Carmen|Georges Bizet
Clair de lune, for piano|Claude Debussy
The Planets|Gustav Holst
Finlandia|Jean Sibelius
Peer Gynt, the music|Edvard Grieg
Rhapsody in Blue|George Gershwin
Girl with a Pearl Earring, the painting|Johannes Vermeer
The Night Watch|Rembrandt
The Kiss, in gold|Gustav Klimt
The Scream|Edvard Munch
The Birth of Venus|Sandro Botticelli
The Persistence of Memory|Salvador Dalí
The Garden of Earthly Delights|Hieronymus Bosch
Las Meninas|Diego Velázquez
Nighthawks|Edward Hopper
The Thinker|Auguste Rodin
The Sagrada Família|Antoni Gaudí
The Guggenheim Museum in New York|Frank Lloyd Wright
The Sydney Opera House|Jørn Utzon
Seven Samurai|Akira Kurosawa
Pather Panchali|Satyajit Ray
Psycho, the film|Alfred Hitchcock
The Second Sex|Simone de Beauvoir
The Art of War|Sun Tzu
The Republic|Plato
On the Revolutions of the Heavenly Spheres|Nicolaus Copernicus
A Brief History of Time|Stephen Hawking
Silent Spring|Rachel Carson
` },
  { field: 'Studies', say: '{} studies @.', ask: 'What does {} study?', rows: String.raw`
an ornithologist|birds
an entomologist|insects
a herpetologist|reptiles and amphibians
an ichthyologist|fish
a mycologist|fungi|And eats some of them, carefully.
a seismologist|earthquakes
a vexillologist|flags
a campanologist|bells
a dendrochronologist|tree rings
an oenologist|wine
a pomologist|fruit growing
a horologist|clocks and timekeeping
a numismatist|coins
a philatelist|postage stamps
a toxicologist|poisons
a haematologist|blood
a nephrologist|kidneys
an oncologist|cancer
a gerontologist|ageing|This site owes them a good deal.
a speleologist|caves
a volcanologist|volcanoes
a glaciologist|ice
a cartographer|maps
a phonetician|speech sounds
a palaeographer|old handwriting
a cryptographer|codes
an ethologist|animal behaviour
a primatologist|apes and monkeys
an arachnologist|spiders
a bryologist|mosses
a limnologist|lakes
an epidemiologist|how disease spreads
a somnologist|sleep
an etymologist|where words come from
` },
  { field: 'Elements', say: '{} is @.', ask: 'Which element has the symbol {}?', rows: String.raw`
Fe|Iron|Ferrum, in Latin.
Au|Gold|Aurum, shining dawn.
Ag|Silver|Argentum, which named Argentina.
Pb|Lead|Plumbum, hence plumber.
Na|Sodium|Natrium.
K|Potassium|Kalium, from Arabic for plant ash.
Sn|Tin|Stannum.
Hg|Mercury|Hydrargyrum, liquid silver.
W|Tungsten|Wolfram.
Sb|Antimony|Stibium, once used as eye paint.
Cu|Copper|Cuprum, from Cyprus.
He|Helium|Found in the Sun before it was found on Earth.
Ne|Neon|Greek for new.
Ar|Argon|Greek for lazy.
Mg|Magnesium
Mn|Manganese
Zn|Zinc
Si|Silicon
P|Phosphorus|Light-bearer.
S|Sulfur
Cl|Chlorine
Ca|Calcium
Ti|Titanium|After the Titans.
Cr|Chromium|Named for its many colours.
Co|Cobalt|After kobolds, goblins in German mines.
Ni|Nickel
As|Arsenic
Br|Bromine|Greek for stench.
Kr|Krypton|The hidden one.
Sr|Strontium|After Strontian, a village in Scotland.
I|Iodine|Greek for violet.
Xe|Xenon|The stranger.
U|Uranium|After the planet.
Pu|Plutonium
Pt|Platinum|Little silver, in Spanish.
Li|Lithium|From stone.
` },
  { field: 'Animal company', say: '@ of {}.', ask: 'A group of {} can be called…', rows: String.raw`
crows|a murder
owls|a parliament
larks|an exaltation
ravens|an unkindness
geese on the ground|a gaggle
geese in flight|a skein
starlings|a murmuration
lions|a pride
leopards|a leap
giraffes|a tower
flamingos|a flamboyance
hippos|a bloat
rhinoceroses|a crash
jellyfish|a smack
ferrets|a business
foxes|a skulk
whales|a pod
wolves|a pack
bees|a swarm
ants|a colony
fish|a school
peacocks|an ostentation
porcupines|a prickle
apes|a shrewdness
moles|a labour
cats|a clowder
kangaroos|a mob
pheasants|a nye
goldfinches|a charm
zebras|a dazzle
` },
];
