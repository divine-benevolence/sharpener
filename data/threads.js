// Groups for the Threads puzzle. tag | what links them | members...
// Two groups with the same tag never meet in one puzzle.
export default String.raw`
space|Moons of planets|Titan|Europa|Io|Triton|Phobos|Ganymede
space|Planets|Neptune|Uranus|Jupiter|Venus|Mars
body|Parts of the ear|Cochlea|Anvil|Stirrup|Drum|Lobe|Canal
body|Bones|Femur|Tibia|Ulna|Radius|Sternum|Scapula
food|Kinds of pasta|Penne|Farfalle|Orzo|Linguine|Fusilli|Rigatoni
food|Cheeses|Brie|Gouda|Feta|Manchego|Halloumi|Edam
food|Breads|Naan|Pita|Ciabatta|Bagel|Brioche|Focaccia
food|Spices|Cumin|Turmeric|Cardamom|Saffron|Clove|Nutmeg
food|Types of tea|Oolong|Assam|Darjeeling|Matcha|Sencha|Pu-erh
food|Ways to cook an egg|Poached|Scrambled|Fried|Boiled|Coddled|Baked
word|___ board|Key|Black|Skate|Card|Cup|Surf
word|___ light|Moon|Day|Flash|Spot|Candle|High
word|___ house|Green|Light|Ware|Farm|Tree|Power
word|Book ___|Worm|Shelf|Mark|Case|Keeper|End
word|Sun ___|Flower|Rise|Burn|Dial|Glasses|Screen
word|Water ___|Melon|Fall|Colour|Proof|Logged|Cress
word|Snow ___|Man|Ball|Drop|Flake|Plough|Storm
word|Head ___|Line|Phone|Ache|Master|Band|Stone
word|Time ___|Table|Zone|Keeper|Lapse|Less|Piece
word|Hand ___|Shake|Writing|Rail|Cuff|Bag|Made
word|Butter ___|Fly|Cup|Milk|Scotch|Nut|Fingers
word|Pencil ___|Case|Sharpener|Skirt|Sketch|Pusher|Box
word|Fire ___|Works|Place|Fighter|Wall|Side|Drill
word|Rain ___|Coat|Bow|Forest|Check|Fall|Drop
word|Foot ___|Print|Note|Path|Step|Ball|Hold
hidden|Hidden animals|Scowl|Beard|Crate|Planter|Goatee|Battle
hidden|Hidden numbers|Weight|Stone|Canine|Often|Network|Freight
hidden|Hidden metals|Distinct|Misleading|Goldfinch|Martini|Environment|Pleading
hidden|Hidden body parts|Chair|Shipment|Alarm|Machine|Elegant|Clipper
hidden|Hidden drinks|Steam|Original|Trumpet|Swine|Portrait|Begin
sound|Sound like letters|Bee|Sea|Tea|Queue|Eye|Why
sound|Sound like numbers|Won|Too|Ate|Fore
sound|Silent first letter|Knight|Gnome|Psalm|Wrist|Hour|Mnemonic
sound|Silent b at the end|Thumb|Lamb|Comb|Climb|Tomb|Plumb
letters|Palindromes|Level|Radar|Refer|Civic|Rotor|Madam
letters|Spelled the same but said two ways|Wound|Tear|Wind|Bow|Close|Row
letters|Letters in alphabetical order|Almost|Begins|Chimps|Ghost|Biopsy|Knot
letters|Reversed they make another word|Stressed|Drawer|Live|Diaper|Parts|Loop
lang|Words from Arabic|Algebra|Alcohol|Sofa|Zero|Cotton|Admiral
lang|Words from India|Pyjamas|Shampoo|Jungle|Bungalow|Loot|Thug
lang|Words from Japanese|Tsunami|Karaoke|Emoji|Tycoon|Origami|Haiku
lang|Words from Italian|Broccoli|Umbrella|Ballot|Graffiti|Volcano|Studio
lang|Words from Dutch|Cookie|Yacht|Boss|Landscape|Sketch|Easel
lang|Words from the Americas|Chocolate|Tomato|Condor|Puma|Avocado|Anorak
lang|Ways to say thank you|Merci|Gracias|Danke|Arigato|Grazie|Spasibo
lang|Ways to say hello|Bonjour|Hola|Ciao|Namaste|Aloha|Konnichiwa
lang|Greek letters|Alpha|Delta|Gamma|Omega|Sigma|Theta
geo|Capital cities|Oslo|Lima|Nairobi|Ottawa|Hanoi|Canberra
geo|Rivers|Danube|Nile|Ganges|Volga|Mekong|Rhine
geo|Mountain ranges|Andes|Alps|Himalaya|Rockies|Urals|Atlas
geo|Deserts|Gobi|Sahara|Namib|Mojave|Atacama|Kalahari
geo|Islands|Crete|Java|Malta|Cuba|Sicily|Corfu
geo|Landlocked countries|Nepal|Bolivia|Chad|Austria|Laos|Mongolia
geo|Currencies|Yen|Rupee|Krona|Peso|Dinar|Zloty
geo|Cities with famous canals|Venice|Amsterdam|Bruges|Suzhou|Birmingham|Bangkok
sci|Chemical elements|Neon|Helium|Carbon|Iodine|Xenon|Boron
sci|Units named after people|Volt|Watt|Newton|Joule|Pascal|Hertz
sci|Types of cloud|Cirrus|Cumulus|Stratus|Nimbus|Altostratus|Mammatus
sci|Kinds of rock|Basalt|Granite|Slate|Marble|Chalk|Obsidian
sci|Programming languages|Python|Rust|Swift|Ruby|Java|Kotlin
sci|Branches of mathematics|Calculus|Topology|Statistics|Geometry|Logic|Arithmetic
sci|Parts of a flower|Petal|Stamen|Sepal|Pistil|Anther|Stigma
sci|Gemstones|Topaz|Garnet|Opal|Sapphire|Emerald|Amethyst
music|Instruments you blow|Flute|Oboe|Bassoon|Trumpet|Clarinet|Tuba
music|Dances|Tango|Waltz|Salsa|Foxtrot|Polka|Flamenco
music|Composers|Chopin|Vivaldi|Haydn|Brahms|Handel|Verdi
music|Words on a score|Allegro|Forte|Legato|Adagio|Crescendo|Staccato
music|Kinds of voice|Soprano|Alto|Tenor|Baritone|Bass|Mezzo
art|Painters|Monet|Kahlo|Rembrandt|Klimt|Hokusai|Turner
art|Shades of blue|Navy|Royal|Azure|Indigo|Teal|Cerulean
art|Shades of red|Scarlet|Crimson|Claret|Maroon|Burgundy|Vermilion
art|Drawing tools|Charcoal|Crayon|Pastel|Ink|Chalk|Graphite
art|Fabrics|Silk|Denim|Velvet|Linen|Tweed|Corduroy
art|Hats|Beret|Fedora|Bowler|Trilby|Fez|Stetson
art|Typefaces|Helvetica|Garamond|Futura|Times|Courier|Baskerville
lit|Shakespeare plays|Hamlet|Macbeth|Othello|The Tempest|King Lear|Cymbeline
lit|Characters of Dickens|Scrooge|Pip|Fagin|Uriah Heep|Micawber|Oliver
lit|Detectives|Poirot|Marple|Holmes|Maigret|Morse|Columbo
lit|Kinds of poem|Sonnet|Limerick|Ode|Elegy|Ballad|Villanelle
lit|Greek gods|Zeus|Apollo|Athena|Hera|Ares|Hermes
lit|Norse gods|Odin|Thor|Loki|Freya|Balder|Tyr
lit|Fairy tale people|Cinderella|Rapunzel|Gretel|Aladdin|Rumpelstiltskin|Snow White
lit|The seven dwarfs|Grumpy|Happy|Sleepy|Bashful|Doc|Dopey
play|Chess pieces|King|Queen|Rook|Bishop|Knight|Pawn
play|Board games|Scrabble|Cluedo|Go|Risk|Backgammon|Monopoly
play|Card games|Bridge|Rummy|Snap|Poker|Whist|Canasta
play|Yoga poses|Camel|Tree|Warrior|Plank|Child|Downward dog
play|Swimming strokes|Butterfly|Crawl|Breast|Back|Side
play|Knots|Reef|Bowline|Granny|Sheet bend|Clove hitch|Half hitch
animal|Dogs|Poodle|Beagle|Boxer|Corgi|Whippet|Pug
animal|Cats|Siamese|Persian|Sphynx|Manx|Bengal|Ragdoll
animal|Baby animals|Cub|Calf|Foal|Joey|Kid|Lamb
animal|Groups of animals|Herd|Pride|Flock|Swarm|Gaggle|Pod
animal|Birds that cannot fly|Emu|Kiwi|Ostrich|Penguin|Rhea|Kakapo
animal|Snakes|Python|Viper|Mamba|Adder|Boa|Rattler
animal|Animal homes|Sett|Drey|Den|Lodge|Nest|Hive
animal|Sharks|Tiger|Nurse|Hammerhead|Great white|Basking|Whale
animal|Extinct|Dodo|Mammoth|Quagga|Great auk|Aurochs|Moa
home|Trees|Oak|Willow|Maple|Cedar|Birch|Elm
home|Flowers|Tulip|Iris|Lily|Daisy|Poppy|Orchid
home|Tools|Chisel|Spanner|Pliers|Saw|Drill|Plane
home|Chairs|Rocking|Arm|Deck|Wheel|High|Office
home|Beds|Bunk|Hammock|Cot|Trundle|Divan|Cradle
home|Units of time|Second|Fortnight|Decade|Century|Hour|Week
home|Things you sharpen|Knife|Pencil|Axe|Skate|Scythe|Wit
mean|Small amounts|Pinch|Dash|Speck|Crumb|Hint|Drop
mean|Ways to walk|Stroll|March|Amble|Trudge|Strut|Limp
mean|Ways to talk|Mutter|Whisper|Drawl|Ramble|Chat|Gossip
mean|Nonsense|Poppycock|Balderdash|Piffle|Bunkum|Codswallop|Twaddle
mean|Very large|Vast|Colossal|Immense|Mammoth|Gigantic|Huge
mean|Happy|Elated|Jolly|Merry|Glad|Cheerful|Content
mean|Cut|Slice|Carve|Snip|Trim|Chop|Dice
mean|Look|Peer|Glance|Gaze|Stare|Glimpse|Peek
mean|To trick|Dupe|Con|Hoodwink|Bamboozle|Fool|Swindle
`;
