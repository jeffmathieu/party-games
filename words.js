// Add your own, and add a Dutch version at the same spot in words-nl.js.
// Undercover: two similar words. One player gets the odd one.
const PAIRS = [
  ["Coffee","Tea"],["Beer","Wine"],["Cola","Iced tea"],["Pizza","Lasagna"],["Hamburger","Hot dog"],
  ["Pancake","Waffle"],["Ketchup","Mayonnaise"],["Butter","Cheese"],["Chocolate","Caramel"],["Ice cream","Yoghurt"],
  ["Strawberry","Raspberry"],["Lemon","Orange"],["Soup","Stew"],["Croissant","Baguette"],["Sushi","Tacos"],
  ["Popcorn","Crisps"],["Honey","Jam"],["Fries","Mashed potatoes"],["Cookie","Cupcake"],["Champagne","Cocktail"],
  ["Dog","Wolf"],["Cat","Rabbit"],["Lion","Tiger"],["Dolphin","Shark"],["Penguin","Seagull"],
  ["Bee","Wasp"],["Horse","Donkey"],["Frog","Turtle"],["Spider","Ant"],["Elephant","Rhino"],
  ["Football","Rugby"],["Tennis","Badminton"],["Skiing","Snowboarding"],["Swimming","Surfing"],["Running","Cycling"],
  ["Bowling","Darts"],["Chess","Checkers"],["Yoga","Ballet"],["Boxing","Wrestling"],["Poker","Monopoly"],
  ["Guitar","Violin"],["Piano","Accordion"],["Concert","Festival"],["Cinema","Theatre"],["Museum","Library"],
  ["Batman","Spider-Man"],["Harry Potter","Gandalf"],["Vampire","Zombie"],["Pirate","Viking"],["Witch","Fairy"],
  ["Santa Claus","The Easter Bunny"],["Christmas","New Year's Eve"],["Snowman","Scarecrow"],["Reindeer","Moose"],["Christmas tree","Cactus"],
  ["Candle","Torch"],["Fireworks","Lightning"],["Snow","Rain"],["Gloves","Socks"],["Scarf","Tie"],
  ["Beach","Swimming pool"],["Mountain","Volcano"],["Castle","Palace"],["Hotel","Campsite"],["Airport","Train station"],
  ["Bus","Tram"],["Bicycle","Scooter"],["Boat","Submarine"],["Helicopter","Drone"],["Taxi","Ambulance"],
  ["Dentist","Hairdresser"],["Teacher","Coach"],["Police officer","Security guard"],["Chef","Waiter"],["Wedding","Birthday"],
  ["Sofa","Bed"],["Shower","Bath"],["Fridge","Freezer"],["Mirror","Window"],["Pillow","Blanket"],
  ["Umbrella","Raincoat"],["Glasses","Contact lenses"],["Watch","Bracelet"],["Perfume","Deodorant"],["Toothbrush","Comb"],
  ["Laptop","Tablet"],["WhatsApp","Email"],["Instagram","TikTok"],["Netflix","YouTube"],["Alarm clock","Doorbell"],
  ["Paris","Rome"],["Homework","Exam"],["Diary","Calendar"],["Nightmare","Daydream"],["Kiss","Hug"]
];

// Wavelength: category, what 1 means, what 10 means.
const CATEGORIES = [
  ["Animals","tiny","huge"],["Animals","harmless","deadly"],["Animals","ugly","cute"],["Food","disgusting","delicious"],
  ["Food","unhealthy","healthy"],["Food","mild","spicy"],["Drinks","never again","one more please"],["Pizza toppings","a crime","perfect"],
  ["Christmas presents","worst gift","best gift"],["Christmas food","leave it","second helping"],["Christmas songs","skip it","turn it up"],["Things at a party","ruins it","makes it"],
  ["Jobs","badly paid","very well paid"],["Jobs","boring","exciting"],["Jobs","safe","dangerous"],["Sports","relaxing","exhausting"],
  ["Sports","boring to watch","thrilling to watch"],["Hobbies","cheap","expensive"],["Holiday destinations","cold","hot"],["Holiday destinations","stay away","dream trip"],
  ["Movies","terrible","masterpiece"],["Movies","cheerful","terrifying"],["TV series","one episode is enough","binge it all"],["Famous people","unknown to grandma","known by everyone"],
  ["Famous people","annoying","lovable"],["Fictional characters","weak","powerful"],["Villains","a bit naughty","pure evil"],["Superpowers","useless","amazing"],
  ["Musicians","turn it off","legend"],["Things in your house","worthless","priceless"],["Things in a kitchen","rarely used","used daily"],["Vehicles","slow","fast"],
  ["Smells","awful","wonderful"],["Sounds","soothing","unbearable"],["Things you touch","soft","rough"],["Clothes","casual","fancy"],
  ["First date ideas","run away","marry me"],["Excuses for being late","unbelievable","totally believable"],["Bad habits","harmless","unforgivable"],["Things to say to your boss","polite","you're fired"],
  ["Things that hurt","barely","agony"],["Inventions","pointless","changed the world"],["School subjects","easy","hard"],["Apps","never open it","addicted"],
  ["Things to do on a Sunday","lazy","productive"],["Things to be afraid of","silly fear","sensible fear"],["Things to bring to a desert island","useless","essential"],["Ways to spend money","wasteful","wise"]
];
