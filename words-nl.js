// Nederlandse woorden. Houd elke lijst even lang als in words.js:
// voeg je hier iets toe, voeg dan op dezelfde plek ook daar iets toe.
const PAIRS_NL = [
  ["Koffie","Thee"],["Bier","Wijn"],["Cola","Ice tea"],["Pizza","Lasagne"],["Hamburger","Hotdog"],
  ["Pannenkoek","Wafel"],["Ketchup","Mayonaise"],["Boter","Kaas"],["Chocolade","Karamel"],["IJsje","Yoghurt"],
  ["Aardbei","Framboos"],["Citroen","Sinaasappel"],["Soep","Stoofpot"],["Croissant","Stokbrood"],["Sushi","Taco's"],
  ["Popcorn","Chips"],["Honing","Confituur"],["Frietjes","Puree"],["Koekje","Cupcake"],["Champagne","Cocktail"],
  ["Hond","Wolf"],["Kat","Konijn"],["Leeuw","Tijger"],["Dolfijn","Haai"],["Pinguïn","Meeuw"],
  ["Bij","Wesp"],["Paard","Ezel"],["Kikker","Schildpad"],["Spin","Mier"],["Olifant","Neushoorn"],
  ["Voetbal","Rugby"],["Tennis","Badminton"],["Skiën","Snowboarden"],["Zwemmen","Surfen"],["Lopen","Fietsen"],
  ["Bowling","Darts"],["Schaken","Dammen"],["Yoga","Ballet"],["Boksen","Worstelen"],["Poker","Monopoly"],
  ["Gitaar","Viool"],["Piano","Accordeon"],["Concert","Festival"],["Bioscoop","Theater"],["Museum","Bibliotheek"],
  ["Batman","Spider-Man"],["Harry Potter","Gandalf"],["Vampier","Zombie"],["Piraat","Viking"],["Heks","Fee"],
  ["Kerstman","Sinterklaas"],["Kerstmis","Oudejaarsavond"],["Sneeuwpop","Vogelverschrikker"],["Rendier","Eland"],["Kerstboom","Cactus"],
  ["Kaars","Zaklamp"],["Vuurwerk","Bliksem"],["Sneeuw","Regen"],["Handschoenen","Sokken"],["Sjaal","Stropdas"],
  ["Strand","Zwembad"],["Berg","Vulkaan"],["Kasteel","Paleis"],["Hotel","Camping"],["Luchthaven","Treinstation"],
  ["Bus","Tram"],["Fiets","Step"],["Boot","Onderzeeër"],["Helikopter","Drone"],["Taxi","Ambulance"],
  ["Tandarts","Kapper"],["Leraar","Trainer"],["Politieagent","Bewakingsagent"],["Kok","Ober"],["Bruiloft","Verjaardag"],
  ["Zetel","Bed"],["Douche","Bad"],["Koelkast","Diepvries"],["Spiegel","Raam"],["Kussen","Deken"],
  ["Paraplu","Regenjas"],["Bril","Lenzen"],["Horloge","Armband"],["Parfum","Deodorant"],["Tandenborstel","Kam"],
  ["Laptop","Tablet"],["WhatsApp","E-mail"],["Instagram","TikTok"],["Netflix","YouTube"],["Wekker","Deurbel"],
  ["Parijs","Rome"],["Huiswerk","Examen"],["Dagboek","Kalender"],["Nachtmerrie","Dagdroom"],["Kus","Knuffel"]
];

const CATEGORIES_NL = [
  ["Dieren","piepklein","reusachtig"],["Dieren","ongevaarlijk","dodelijk"],["Dieren","lelijk","schattig"],["Eten","walgelijk","heerlijk"],
  ["Eten","ongezond","gezond"],["Eten","mild","pikant"],["Drankjes","nooit meer","doe er nog maar een"],["Dingen op pizza","een misdaad","perfect"],
  ["Kerstcadeaus","slechtste cadeau","beste cadeau"],["Kersteten","laat maar staan","nog een bord"],["Kerstliedjes","snel doorspoelen","volume omhoog"],["Dingen op een feestje","verpest het","maakt het af"],
  ["Beroepen","slecht betaald","heel goed betaald"],["Beroepen","saai","spannend"],["Beroepen","veilig","gevaarlijk"],["Sporten","ontspannend","uitputtend"],
  ["Sporten","saai om te zien","spannend om te zien"],["Hobby's","goedkoop","duur"],["Vakantiebestemmingen","koud","heet"],["Vakantiebestemmingen","blijf er weg","droomreis"],
  ["Films","verschrikkelijk","meesterwerk"],["Films","vrolijk","doodeng"],["Series","één aflevering is genoeg","alles in één keer"],["Bekende mensen","oma kent ze niet","iedereen kent ze"],
  ["Bekende mensen","irritant","geweldig"],["Fictieve personages","zwak","machtig"],["Slechteriken","een beetje stout","puur kwaad"],["Superkrachten","nutteloos","fantastisch"],
  ["Muzikanten","zet maar af","legende"],["Dingen in je huis","waardeloos","onbetaalbaar"],["Dingen in de keuken","bijna nooit gebruikt","elke dag gebruikt"],["Voertuigen","traag","snel"],
  ["Geuren","vreselijk","heerlijk"],["Geluiden","rustgevend","ondraaglijk"],["Dingen die je aanraakt","zacht","ruw"],["Kleren","casual","chic"],
  ["Ideeën voor een eerste date","ren weg","trouw met me"],["Excuses om te laat te komen","ongeloofwaardig","heel geloofwaardig"],["Slechte gewoontes","onschuldig","onvergeeflijk"],["Dingen die je tegen je baas zegt","beleefd","ontslagen"],
  ["Dingen die pijn doen","amper","ondraaglijk"],["Uitvindingen","zinloos","veranderde de wereld"],["Schoolvakken","makkelijk","moeilijk"],["Apps","open ik nooit","verslaafd"],
  ["Dingen om op zondag te doen","lui","productief"],["Dingen om bang voor te zijn","onnozele angst","terechte angst"],["Dingen voor op een onbewoond eiland","nutteloos","onmisbaar"],["Manieren om geld uit te geven","verspilling","verstandig"]
];
