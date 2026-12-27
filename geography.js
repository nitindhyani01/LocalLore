"use strict";

const regions = {
  "andhra-pradesh": {
    name: "Andhra Pradesh", country: "India", type: "state", aliases: ["Andhra"],
    books: []
  },
  "arunachal-pradesh": {
    name: "Arunachal Pradesh", country: "India", type: "state", aliases: ["Arunachal"],
    books: [
      ["The Legends of Pensam", "Mamang Dai", "Fiction", "Arunachal Pradesh", "Read linked stories shaped by Adi oral traditions, village life, and relationships with rivers and forests.", "https://www.penguin.co.in/book_author/mamang-dai/", "gold", "legends-pensam"]
    ]
  },
  "assam": {
    name: "Assam", country: "India", type: "state",
    books: [
      ["The House with a Thousand Stories", "Aruni Kashyap", "Fiction", "Assam", "Follow a family gathering in rural Assam during political unrest through the eyes of a teenager.", "https://www.penguin.co.in/book/house-with-a-thousand-stories-the/", "gold", "thousand-stories"],
      ["The Brahmaputra", "Arup Kumar Dutta", "Culture", "The Brahmaputra river and Assam", "Trace the river and meet the communities on its banks before seeing how it shapes the Assam valley.", "https://www.nbtindia.gov.in/books_detail__8__india-the-land-and-the-people__718__the-brahmaputra.nbt", "green", "brahmaputra"]
    ]
  },
  "bihar": {
    name: "Bihar", country: "India", type: "state",
    books: []
  },
  "chhattisgarh": {
    name: "Chhattisgarh", country: "India", type: "state", aliases: ["Chattisgarh"],
    books: []
  },
  "goa": {
    name: "Goa", country: "India", type: "state",
    books: [
      ["Goa: A Daughter’s Story", "Maria Aurora Couto", "History", "Goa", "Explore Goan families, religious life, and the transition from Portuguese rule through memoir and social history.", "https://www.penguin.co.in/book/goa/", "rust", "goa-daughters-story"],
      ["Houses of Goa", "Heta Pandit and Annabel Mascarenhas", "Culture", "Goa", "Learn to notice the materials, verandas, and social life behind Goa’s distinctive domestic architecture.", "https://www.hetapandit.com/product-page/houses-of-goa", "green", "houses-of-goa"]
    ]
  },
  "gujarat": {
    name: "Gujarat", country: "India", type: "state",
    books: [
      ["The Shaping of Modern Gujarat", "Achyut Yagnik and Suchitra Sheth", "History", "Gujarat", "Read how trade, social reform, and political movements contributed to modern Gujarat.", "https://www.penguin.co.in/book/shaping-of-modern-gujarat/", "rust", "modern-gujarat"]
    ]
  },
  "haryana": {
    name: "Haryana", country: "India", type: "state",
    books: []
  },
  "himachal-pradesh": {
    name: "Himachal Pradesh", country: "India", type: "state", aliases: ["Himachal", "HP"],
    books: []
  },
  "jharkhand": {
    name: "Jharkhand", country: "India", type: "state",
    books: [
      ["The Mysterious Ailment of Rupi Baskey", "Hansda Sowvendra Shekhar", "Fiction", "Jharkhand", "Get to know a Santhal family through a multigenerational novel of illness, kinship, and village life.", "https://books.google.com/books/about/The_Mysterious_Ailment_of_Rupi_Baskey.html?id=jIjAoAEACAAJ", "gold", "rupi-baskey"]
    ]
  },
  "karnataka": {
    name: "Karnataka", country: "India", type: "state",
    books: []
  },
  "kerala": {
    name: "Kerala", country: "India", type: "state",
    books: [
      ["The Ivory Throne", "Manu S. Pillai", "History", "Travancore, Kerala", "Read about the royal household and political rivalries of Travancore before visiting its former capital or palaces.", "https://manuspillai.com/books/", "rust", "ivory-throne"],
      ["The God of Small Things", "Arundhati Roy", "Fiction", "Ayemenem, Kerala", "Follow twins in a village near Kottayam through a story of family, caste, and social boundaries.", "https://www.penguin.co.in/book/the-god-of-small-things/", "gold", "god-small-things"]
    ]
  },
  "madhya-pradesh": {
    name: "Madhya Pradesh", country: "India", type: "state", aliases: ["MP"],
    books: []
  },
  "maharashtra": {
    name: "Maharashtra", country: "India", type: "state",
    books: []
  },
  "manipur": {
    name: "Manipur", country: "India", type: "state",
    books: []
  },
  "meghalaya": {
    name: "Meghalaya", country: "India", type: "state",
    books: [
      ["Around the Hearth: Khasi Legends", "Kynpham Sing Nongkynrih", "Culture", "Khasi Hills, Meghalaya", "Read Khasi folktales about landscapes, animals, and people to learn how stories connect to place.", "https://www.penguin.co.in/book/around-the-hearth/", "green", "around-hearth"],
      ["Funeral Nights", "Kynpham Sing Nongkynrih", "Fiction", "West Khasi Hills, Meghalaya", "Join a fictional group of travelers whose journey to a funeral opens conversations about Khasi life and memory.", "https://newsouthbooks.com.au/books/funeral-nights/", "gold", "funeral-nights"]
    ]
  },
  "mizoram": {
    name: "Mizoram", country: "India", type: "state",
    books: [
      ["Being Mizo", "Joy L. K. Pachuau", "Culture", "Mizoram", "Explore how Mizo identity developed through history, migration, and changing social practices.", "https://academic.oup.com/book/12343", "green", "being-mizo"]
    ]
  },
  "nagaland": {
    name: "Nagaland", country: "India", type: "state",
    books: [
      ["A Terrible Matriarchy", "Easterine Kire", "Fiction", "Nagaland", "See family obligations and gender expectations through the eyes of a girl growing up in a changing Naga society.", "https://zubaanbooks.com/shop/a-terrible-matriarchy/", "gold", "terrible-matriarchy"]
    ]
  },
  "odisha": {
    name: "Odisha", country: "India", type: "state", aliases: ["Orissa"],
    books: [
      ["Paraja", "Gopinath Mohanty", "Fiction", "Koraput region, Odisha", "Follow an Adivasi family in the Koraput region as debt and exploitation threaten its livelihood.", "https://india.oup.com/product/paraja-9780195623918/", "gold", "paraja"]
    ]
  },
  "punjab": {
    name: "Punjab", country: "India", type: "state",
    books: [
      ["A History of the Sikhs, Volume 1", "Khushwant Singh", "History", "Punjab region", "Learn about the emergence of Sikhism and the political history of the wider Punjab region through 1838.", "https://academic.oup.com/book/25977", "rust", "history-sikhs"]
    ]
  },
  "rajasthan": {
    name: "Rajasthan", country: "India", type: "state",
    books: []
  },
  "sikkim": {
    name: "Sikkim", country: "India", type: "state",
    books: [
      ["Sikkim: Requiem for a Himalayan Kingdom", "Andrew Duff", "History", "Sikkim", "Read about the last royal household and the political events that led to Sikkim becoming an Indian state.", "https://www.casemateipm.com/9781780275628/sikkim/", "rust", "sikkim-requiem"]
    ]
  },
  "tamil-nadu": {
    name: "Tamil Nadu", country: "India", type: "state", aliases: ["Tamilnadu", "TN"],
    books: []
  },
  "telangana": {
    name: "Telangana", country: "India", type: "state", aliases: ["Telengana"],
    books: []
  },
  "tripura": {
    name: "Tripura", country: "India", type: "state",
    books: [
      ["Tripura Through the Ages", "Nalini Ranjan Roychoudhury", "History", "Tripura", "Use a short history through 1947 to put the region’s former kingdom and institutions in context.", "https://books.google.com/books/about/Tripura_Through_the_Ages.html?id=s4OVuQAACAAJ", "rust", "tripura-through-ages"]
    ]
  },
  "uttar-pradesh": {
    name: "Uttar Pradesh", country: "India", type: "state", aliases: ["UP"],
    books: []
  },
  "uttarakhand": {
    name: "Uttarakhand", country: "India", type: "state", aliases: ["Uttaranchal"],
    books: [
      ["The Chipko Movement: A People’s History", "Shekhar Pathak", "History", "Uttarakhand", "Learn how Himalayan communities organized to protect forests and how local livelihoods shaped their campaigns.", "https://www.orientblackswan.com/details?obsin=3445", "rust", "chipko-movement"]
    ]
  },
  "west-bengal": {
    name: "West Bengal", country: "India", type: "state",
    books: []
  },
  "andaman-nicobar": {
    name: "Andaman and Nicobar Islands", country: "India", type: "territory", aliases: ["Andamans", "Andaman", "Nicobar", "A&N", "Andaman & Nicobar", "Andaman & Nicobar Islands"],
    books: [
      ["Islands in Flux", "Pankaj Sekhsaria", "Culture", "Andaman and Nicobar Islands", "Read reporting on island communities, conservation, and the decisions that have shaped the archipelago.", "https://atlanticbooks.com/products/islands-in-flux-the-andaman-and-nicobar-story-9789352643981", "green", "islands-in-flux"],
      ["The Last Wave", "Pankaj Sekhsaria", "Fiction", "Andaman Islands", "Follow a newcomer to the Andamans through a novel about friendship, island forests, and pressures on Indigenous communities.", "https://openlibrary.org/search?q=The%20Last%20Wave%20Pankaj%20Sekhsaria", "gold", "last-wave"]
    ]
  },
  "chandigarh": {
    name: "Chandigarh", country: "India", type: "territory",
    books: [
      ["CHD Chandigarh", "Vikramaditya Prakash", "Culture", "Chandigarh", "Use architectural itineraries to recognize how different designers shaped the city’s housing and public buildings.", "https://www.bloomsbury.com/in/chd-chandigarh-9789384052300/", "green", "chd-chandigarh"]
    ]
  },
  "dadra-nagar-haveli-daman-diu": {
    name: "Dadra and Nagar Haveli and Daman and Diu", country: "India", type: "territory", aliases: ["Dadra & Nagar Haveli and Daman & Diu", "Dadra and Nagar Haveli", "Daman and Diu", "Daman", "Diu"],
    books: [
      ["The Portuguese in India", "Frederick Charles Danvers", "History", "Daman and Diu; wider Portuguese India", "Read the sections on Daman and Diu for a nineteenth-century account of their place in Portuguese maritime power.", "https://onlinebooks.library.upenn.edu/webbin/book/lookupid?key=olbp81385", "rust", "portuguese-in-india"]
    ]
  },
  "delhi-territory": {
    name: "Delhi", country: "India", type: "territory", aliases: ["NCT Delhi", "NCT of Delhi", "National Capital Territory of Delhi"],
    books: []
  },
  "jammu-kashmir": {
    name: "Jammu and Kashmir", country: "India", type: "territory", aliases: ["Jammu & Kashmir", "J&K", "Kashmir", "Jammu"],
    books: [
      ["Curfewed Night", "Basharat Peer", "History", "Kashmir Valley", "Read a memoir of growing up during the conflict and returning as a reporter to hear other Kashmiris’ accounts.", "https://www.penguin.co.in/book/curfewed-night/", "rust", "curfewed-night"]
    ]
  },
  "ladakh": {
    name: "Ladakh", country: "India", type: "territory",
    books: [
      ["Ladakh: Crossroads of High Asia", "Janet Rizvi", "History", "Ladakh", "Explore older trade routes and political connections before visiting Ladakh’s towns and monasteries.", "https://campusstore.miamioh.edu/ladakh-crossroads-high-asia-3rd-rizvi/bk/9780198079415", "rust", "ladakh-crossroads"],
      ["Ancient Futures", "Helena Norberg-Hodge", "Culture", "Ladakh", "Read the author’s account of village livelihoods and cultural changes she observed over several decades.", "https://www.penguin.co.uk/books/346313/ancient-futures-by-helena-norberg-hodge/9781448176236", "green", "ancient-futures"]
    ]
  },
  "lakshadweep": {
    name: "Lakshadweep", country: "India", type: "territory", aliases: ["Laccadive Islands"],
    books: [
      ["Lakshadweep", "Omesh Saigal", "Culture", "Lakshadweep", "Use this overview to learn about coral islands, fishing, and social life across the archipelago.", "https://books.google.com/books/about/Lakshadweep.html?id=SWJXPQAACAAJ", "green", "lakshadweep-saigal"]
    ]
  },
  "puducherry": {
    name: "Puducherry", country: "India", type: "territory", aliases: ["Pondicherry", "Pondy"],
    books: [
      ["A Colonial Affair", "Danna Agmon", "History", "Puducherry", "Read about a dispute in early French Pondicherry to see how merchants, interpreters, and colonial officials shaped the port.", "https://cornellpress.cornell.edu/book/9781501713071/a-colonial-affair/", "rust", "colonial-affair"]
    ]
  }
};

const additionalCities = {
  "amaravathi": {
    city: "Amaravathi", country: "India", state: "Andhra Pradesh", aliases: ["Amaravati"],
    books: [
      ["Amaravati: The Art of an Early Buddhist Monument in Context", "Akira Shimada and Michael Willis (editors)", "History", "Amaravathi", "Learn how the ancient stupa was built, decorated, and studied before visiting the archaeological site.", "https://zenodo.org/records/3886508", "rust", "amaravati-art"]
    ]
  },
  "visakhapatnam": {
    city: "Visakhapatnam", country: "India", state: "Andhra Pradesh", aliases: ["Vizag", "Vizagapatam"],
    books: [
      ["Vizagapatam", "W. Francis", "History", "Visakhapatnam district", "Read a colonial-era district gazetteer for historical accounts of the coastal district around present-day Visakhapatnam.", "https://en.wikisource.org/wiki/Vizagapatam", "rust", "vizag-gazetteer"]
    ]
  },
  "nalanda": {
    city: "Nalanda", country: "India", state: "Bihar",
    books: [
      ["Nalanda: How It Changed the World", "Abhay K", "History", "Nalanda", "Read about the ancient centre of learning and its connections with scholars across Asia before exploring the ruins.", "https://www.penguin.co.in/book/nalanda/", "rust", "nalanda"]
    ]
  },
  "jagdalpur": {
    city: "Jagdalpur", country: "India", state: "Chhattisgarh", aliases: ["Bastar"],
    books: [
      ["The Muria and Their Ghotul", "Verrier Elwin", "Culture", "Bastar", "Read an older ethnographic account of a youth institution among Muria communities in Bastar.", "https://search.worldcat.org/title/The-Muria-and-their-ghotul/oclc/1483763986", "green", "muria-ghotul"]
    ]
  },
  "ahmedabad": {
    city: "Ahmedabad", country: "India", state: "Gujarat", aliases: ["Amdavad"],
    books: [
      ["Ahmedabad: From Royal City to Megacity", "Achyut Yagnik and Suchitra Sheth", "History", "Ahmedabad", "Trace the city from its Sultanate foundations through its textile economy and growth across the Sabarmati.", "https://www.penguin.co.in/book/ahmedabad/", "rust", "royal-city-megacity"]
    ]
  },
  "panipat": {
    city: "Panipat", country: "India", state: "Haryana",
    books: [
      ["Panipat", "Vishwas Patil", "Fiction", "Panipat", "Read a historical novel about the campaigns and people leading to the Third Battle of Panipat.", "https://garudalife.in/panipat-english", "gold", "panipat-novel"]
    ]
  },
  "shimla": {
    city: "Shimla", country: "India", state: "Himachal Pradesh", aliases: ["Simla"],
    books: [
      ["Simla: The Summer Capital of British India", "Raaja Bhasin", "History", "Shimla", "Find out why the hill town became a seat of British administration and how that history shaped its streets.", "https://www.hpdl.in/download/27337df88ce7daa26622bca4bd87ec99", "rust", "simla-summer-capital"]
    ]
  },
  "kochi": {
    city: "Kochi", country: "India", state: "Kerala", aliases: ["Cochin", "Fort Kochi"],
    books: [
      ["The Last Jews of Kerala", "Edna Fernandes", "Culture", "Kochi", "Read about Cochin’s Jewish communities before visiting the synagogues and streets associated with their history.", "https://hachetteindia.com/Home/bookdetails/Info/9781846270994/the-last-jews-of-kerala", "green", "last-jews-kerala"]
    ]
  },
  "bhopal": {
    city: "Bhopal", country: "India", state: "Madhya Pradesh",
    books: [
      ["Five Past Midnight in Bhopal", "Dominique Lapierre and Javier Moro", "History", "Bhopal", "Learn about the 1984 gas disaster through accounts of the city, the factory, and the people affected.", "https://obnb.uk/p9439389-five-past-midnight-in-bhopal", "rust", "five-past-midnight"]
    ]
  },
  "pune": {
    city: "Pune", country: "India", state: "Maharashtra", aliases: ["Poona"],
    books: [
      ["Pune: Queen of the Deccan", "Jaymala Diddee and Samita Gupta", "Culture", "Pune", "Explore Pune’s built heritage and the communities behind it through an illustrated account of the city.", "https://ci.nii.ac.jp/ncid/BC01712151", "green", "queen-deccan"]
    ]
  },
  "imphal": {
    city: "Imphal", country: "India", state: "Manipur",
    books: [
      ["The Mothers of Manipur", "Teresa Rehman", "History", "Imphal, Manipur", "Read the accounts of women whose 2004 protest at Kangla Fort became a landmark in Manipur’s recent history.", "https://press.uchicago.edu/ucp/books/book/distributed/M/bo23681367.html", "rust", "mothers-manipur"]
    ]
  },
  "khonoma": {
    city: "Khonoma", country: "India", state: "Nagaland",
    books: [
      ["Sky Is My Father", "Easterine Kire", "Fiction", "Khonoma", "Read a historical novel rooted in Khonoma and Angami Naga resistance to British rule.", "https://speakingtigerbooks.com/product/sky-is-my-father/", "gold", "sky-my-father"]
    ]
  },
  "amritsar": {
    city: "Amritsar", country: "India", state: "Punjab",
    books: [
      ["Amritsar 1919", "Kim A. Wagner", "History", "Amritsar", "Read about the events leading to the Jallianwala Bagh massacre before visiting the memorial.", "https://yalebooks.yale.edu/book/9780300250718/amritsar-1919/", "rust", "amritsar-1919"]
    ]
  },
  "hyderabad": {
    city: "Hyderabad", country: "India", state: "Telangana", aliases: ["Secunderabad"],
    books: [
      ["Hyderabad: A Biography", "Narendra Luther", "History", "Hyderabad", "Trace the city’s growth from its founding to the era of its technology district.", "https://books.google.com/books/about/Hyderabad_OIP.html?id=S3XWMgEACAAJ", "rust", "hyderabad-biography"],
      ["White Mughals", "William Dalrymple", "History", "Hyderabad", "Explore early nineteenth-century Hyderabad through relationships linking the Nizam’s court and the East India Company.", "https://williamdalrymple.com/books/white-mughals", "rust", "white-mughals"]
    ]
  },
  "varanasi": {
    city: "Varanasi", country: "India", state: "Uttar Pradesh", aliases: ["Banaras", "Benares", "Kashi"],
    books: [
      ["Banaras: City of Light", "Diana L. Eck", "Culture", "Varanasi", "Understand how pilgrimage, temples, and riverfront ghats relate to the city’s sacred geography.", "https://cup.columbia.edu/book/banaras/9780231114479/", "green", "banaras-city-light"]
    ]
  },
  "lucknow": {
    city: "Lucknow", country: "India", state: "Uttar Pradesh",
    books: [
      ["Lucknow: The Last Phase of an Oriental Culture", "Abdul Halim Sharar", "Culture", "Lucknow", "Read an account of Awadhi courtly life, crafts, food, and manners in an earlier Lucknow.", "https://iucat.iu.edu/iub/556258", "green", "lucknow-last-phase"]
    ]
  },
  "agra": {
    city: "Agra", country: "India", state: "Uttar Pradesh",
    books: [
      ["Taj Mahal", "Giles Tillotson", "History", "Agra", "Learn about the monument’s Mughal setting and how its meaning has changed for different visitors over time.", "https://www.jstor.org/stable/j.ctvkjb4rq", "rust", "taj-mahal"]
    ]
  },
  "mussoorie": {
    city: "Mussoorie", country: "India", state: "Uttarakhand", aliases: ["Landour"],
    books: [
      ["Landour Days", "Ruskin Bond", "Culture", "Landour, Mussoorie", "Spend time with the people, weather, and everyday routines of the hill station through Bond’s journal.", "https://www.penguin.co.in/book/landour-days/", "green", "landour-days"]
    ]
  },
  "darjeeling": {
    city: "Darjeeling", country: "India", state: "West Bengal",
    books: [
      ["Darjeeling", "Jeff Koehler", "Culture", "Darjeeling hills", "Learn about the tea estates and workers behind the names you’ll encounter in shops and gardens.", "https://www.bloomsbury.com/in/darjeeling-9789384898427/", "green", "darjeeling-tea"]
    ]
  },
  "srinagar": {
    city: "Srinagar", country: "India", state: "Jammu and Kashmir",
    books: [
      ["The Book of Gold Leaves", "Mirza Waheed", "Fiction", "Srinagar", "Follow two lovers through a novel set in Srinagar as conflict changes their city and lives.", "https://www.penguin.co.in/book/the-book-of-gold-leaves/", "gold", "gold-leaves"]
    ]
  },
  "guwahati": {
    city: "Guwahati", country: "India", state: "Assam", aliases: ["Gauhati"],
    books: [
      ["Early History of Kamarupa", "K. L. Barua", "History", "Kamarupa, Assam", "Read a historical study of the kingdom associated with ancient Pragjyotishpura, identified with present-day Guwahati.", "https://openlibrary.org/search?q=Early%20History%20of%20Kamarupa%20K.%20L.%20Barua", "rust", "early-kamarupa"]
    ]
  },
  "panaji": {
    city: "Panaji", country: "India", state: "Goa", aliases: ["Panjim", "Panaje"],
    books: [
      ["Walking in and around Panaji Goa", "Heta Pandit (editor)", "Culture", "Panaji", "Use this local heritage guide to get to know the streets and buildings of Goa’s capital on foot.", "https://www.goaprintingpress.gov.in/downloads/0506/0506-50-SIII-OG.pdf#page=8", "green", "walking-panaji"]
    ]
  },
  "mysuru": {
    city: "Mysuru", country: "India", state: "Karnataka", aliases: ["Mysore"],
    books: [
      ["Mysore Modern", "Janaki Nair", "History", "Former princely state of Mysore", "Explore social and political change in princely Mysore for wider context before visiting its former capital.", "https://www.upress.umn.edu/9780816673841/mysore-modern/", "rust", "mysore-modern"]
    ]
  },
  "thiruvananthapuram": {
    city: "Thiruvananthapuram", country: "India", state: "Kerala", aliases: ["Trivandrum"],
    books: [
      ["The Travancore State Manual", "V. Nagam Aiya", "History", "Travancore; includes Thiruvananthapuram", "Consult an early government account for historical geography and administration of the state governed from present-day Thiruvananthapuram.", "https://ci.nii.ac.jp/ncid/BA85533944?l=en", "rust", "travancore-manual"]
    ]
  },
  "aizawl": {
    city: "Aizawl", country: "India", state: "Mizoram",
    books: [
      ["The Camera as Witness", "Joy L. K. Pachuau and Willem van Schendel", "History", "Mizoram; includes Aizawl", "Explore a social history told through photographs, including images of early twentieth-century Aizawl.", "https://www.cambridge.org/core/books/camera-as-witness/380CFDEE8AF0762F95B2E5AC76797011", "rust", "camera-witness"]
    ]
  },
  "konark": {
    city: "Konark", country: "India", state: "Odisha", aliases: ["Konarak"],
    books: [
      ["Konark: Monumental Legacy", "Thomas E. Donaldson", "History", "Konark", "Learn about the Sun Temple’s architecture and sculpture before visiting the site.", "https://openlibrary.org/search?q=Konark%3A%20Monumental%20Legacy%20Thomas%20E.%20Donaldson", "rust", "konark-legacy"]
    ]
  },
  "nainital": {
    city: "Nainital", country: "India", state: "Uttarakhand", aliases: ["Naini Tal", "Naineetal", "Naini Lake"],
    intro: "Read the lake town’s history and fiction set around Naini Lake, then explore the poetry and oral traditions of Kumaon.",
    books: [
      ["Things to Leave Behind", "Namita Gokhale", "Fiction", "Nainital and Kumaon", "Follow three generations in a historical novel that opens at Naini Lake and traces the town’s transformation under colonial rule.", "https://www.penguin.co.in/book/things-to-leave-behind-2/", "gold", "nainital-things-to-leave-behind"],
      ["Naini Tal: A Historical and Descriptive Account", "J. M. Clay", "History", "Nainital", "Read a colonial-era account of the lake town’s growth, institutions, and built environment.", "https://pahar.in/pahar/Books%20and%20Articles/Indian%20Subcontinent/1928%20Naini%20Tal--a%20historical%20and%20descriptive%20account%20%20by%20Clay%20s.pdf", "rust", "naini-tal-clay"]
    ]
  },
  "almora": {
    city: "Almora", country: "India", state: "Uttarakhand",
    intro: "Discover Kumaoni writing through Girda, the poet and songwriter born in Almora district.",
    books: []
  },
  "kausani": {
    city: "Kausani", country: "India", state: "Uttarakhand",
    intro: "Read Sumitranandan Pant before visiting Kausani, where his ancestral home is now a museum.",
    books: []
  },
  "ramgarh-kumaon": {
    city: "Ramgarh, Kumaon", country: "India", state: "Uttarakhand", aliases: ["Ramgarh", "Ramgarh Nainital"],
    intro: "Read Mahadevi Verma before visiting Ramgarh, where Kumaun University maintains a centre for writers in her name.",
    books: []
  },
  "madurai": {
    city: "Madurai", country: "India", state: "Tamil Nadu",
    books: [
      ["The Sacred Marriage of a Hindu Goddess", "William P. Harman", "Culture", "Madurai", "Read about the stories and festival associated with Meenakshi’s marriage before visiting her temple.", "https://openlibrary.org/books/OL2408688M/The_sacred_marriage_of_a_Hindu_goddess", "green", "sacred-marriage"]
    ]
  }
};
