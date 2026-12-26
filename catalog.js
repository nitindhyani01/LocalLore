"use strict";

// List countries here when their collections are ready to publish.
const publishedCountries = {
  india: {
    name: "India",
    intro: "Browse books about India as a whole alongside recommendations from its states, union territories, cities, and towns.",
    books: [
      ["India After Gandhi", "Ramachandra Guha", "History", "India", "Read how independent India built a democracy and navigated the regional, linguistic, and political differences that shape it today.", "https://www.panmacmillan.com/authors/ramachandra-guha/india-after-gandhi/9789395624602", "green", "jaipur-2"],
      ["The Discovery of India", "Jawaharlal Nehru", "History", "India", "Read Nehru’s account of India’s past and the ideas that informed his vision of the country at independence.", "https://www.penguin.co.in/book/the-discovery-of-india/", "rust"],
      ["The Argumentative Indian", "Amartya Sen", "Culture", "India", "Explore essays about debate, belief, identity, and some of the many traditions that shape public life in India.", "https://www.penguin.co.uk/books/54558/the-argumentative-indian-by-sen-amartya/9780141964799", "gold"]
    ]
  }
};

const catalog = {
  kyoto: {
    city: "Kyoto", country: "Japan", image: "kyoto.jpg",
    intro: "From Kyoto’s temples and gardens to the routines of modern Japan.",
    books: [
      ["Kyoto: A Cultural History", "John Dougill", "Culture", "Kyoto", "Read about the faiths, gardens, and arts that shaped the places you’ll see in Japan’s former capital.", "https://www.harvard.com/book/9780195301380", "rust"],
      ["Japan Story", "Christopher Harding", "History", "Japan", "Trace Japan’s transformation from the nineteenth century through the people who questioned what modernization meant.", "https://www.penguin.co.uk/books/304460/japan-story-by-harding-christopher/9780141985367", "green"],
      ["Convenience Store Woman", "Sayaka Murata", "Fiction", "Japan", "See the familiar rituals of a Japanese convenience store through the eyes of a clerk who feels at home in its orderly world.", "https://groveatlantic.com/book/convenience-store-woman/", "gold"]
    ]
  },
  lisbon: {
    city: "Lisbon", country: "Portugal", image: "lisbon.jpg",
    intro: "Get to know Lisbon through its streets, its port, and a novel set in the city.",
    books: [
      ["Lisbon: What the Tourist Should See", "Fernando Pessoa", "Culture", "Lisbon", "Walk Lisbon with one of its best-known writers and compare his view of the city with the one you visit.", "https://www.centroatl.pt/titulos/artes/lisboa-pessoa/autor.html", "green"],
      ["Conquerors", "Roger Crowley", "History", "Portugal", "Learn how Portugal built an overseas empire and bring that context to a visit to Lisbon’s waterfront.", "https://www.penguinrandomhouse.com/books/222151/conquerors-by-roger-crowley/hardcover/", "gold"],
      ["Night Train to Lisbon", "Pascal Mercier", "Fiction", "Lisbon", "Follow a Swiss teacher to Lisbon as he pieces together the life of a doctor who lived under Portugal’s dictatorship.", "https://groveatlantic.com/book/night-train-to-lisbon/", "rust"]
    ]
  },
  jaipur: {
    city: "Jaipur", country: "India", state: "Rajasthan", image: "jaipur.jpg",
    intro: "Discover the Pink City through its architecture, royal life, and a novel set in the years after independence.",
    books: [
      ["Jaipur Nama", "Giles Tillotson", "Culture", "Jaipur", "Trace the building of the Pink City and get more out of the streets, palaces, and squares you’ll explore.", "https://www.penguin.co.in/book/jaipur-nama/", "rust"],
      ["A Princess Remembers", "Gayatri Devi", "History", "Jaipur", "Read the Maharani of Jaipur’s account of court life and the changes that came with Indian independence.", "https://www.ipgbook.com/a-princess-remembers-products-9788171673070.php", "gold"],
      ["The Henna Artist", "Alka Joshi", "Fiction", "Jaipur", "Follow a henna artist through the homes and social circles of 1950s Jaipur as she builds a life of her own.", "https://harlequin.com/products/the-henna-artist", "green", "jaipur-henna"]
    ]
  },
  delhi: {
    city: "Delhi", country: "India", state: "Delhi", aliases: ["New Delhi", "Old Delhi", "Shahjahanabad"],
    intro: "Follow Delhi’s layers of history from Mughal neighbourhoods to the modern capital.",
    books: [
      ["City of Djinns", "William Dalrymple", "Culture", "Delhi", "Spend a year with a writer exploring the people, stories, and ruins behind several generations of Delhi.", "https://www.penguinrandomhouse.com/books/286417/city-of-djinns-by-william-dalrymple/", "green"],
      ["The Two Hearts of Delhi", "Swapna Liddle", "History", "Delhi", "Read about Shahjahanabad and the making of New Delhi before visiting both sides of the capital.", "https://speakingtigerbooks.com/product/the-two-hearts-of-delhi/", "gold"],
      ["Twilight in Delhi", "Ahmed Ali", "Fiction", "Delhi", "Enter a Muslim household in early twentieth-century Delhi as British rule changes the rhythms of the city.", "https://www.ndbooks.com/book/twilight-in-delhi/", "rust"]
    ]
  },
  mumbai: {
    city: "Mumbai", country: "India", state: "Maharashtra", aliases: ["Bombay"],
    intro: "Read about migration, neighbourhood identity, and everyday life in India’s financial capital.",
    books: [
      ["Maximum City", "Suketu Mehta", "Culture", "Mumbai", "Follow a returning writer through the city’s film industry, religious divisions, and communities of newcomers.", "https://www.penguin.co.in/book/maximum-city/", "rust"],
      ["Mumbai Fables", "Gyan Prakash", "History", "Mumbai", "Trace how reclamation, migration, and popular culture shaped Bombay and the stories it told about itself.", "https://press.princeton.edu/books/paperback/9780691153179/mumbai-fables", "gold"],
      ["Behind the Beautiful Forevers", "Katherine Boo", "Culture", "Mumbai", "Meet residents of Annawadi, a settlement near Mumbai’s airport, and see how families navigated a rapidly changing city.", "https://www.penguinrandomhouse.com/books/16017/behind-the-beautiful-forevers-by-katherine-boo/", "green"],
      ["Bombay Balchão", "Jane Borges", "Fiction", "Mumbai", "Get to know generations of families in Cavel, a small Catholic neighbourhood in south Mumbai.", "https://books.google.com/books/about/BOMBAY_BALCHAO_PB.html?id=8JmJzQEACAAJ", "gold"]
    ]
  },
  kolkata: {
    city: "Kolkata", country: "India", state: "West Bengal", aliases: ["Calcutta"],
    intro: "Explore Kolkata through family stories, public life, and its changing streets.",
    books: [
      ["Calcutta", "Amit Chaudhuri", "Culture", "Kolkata", "Watch the author return to familiar streets and family routines as he considers what has changed in the city.", "https://www.penguin.co.in/book/calcutta/", "gold"],
      ["Calcutta: A Cultural History", "Krishna Dutta", "History", "Kolkata", "Put the city’s architecture, literature, and film in historical context before you explore it.", "https://www.simonandschuster.com/books/Calcutta/Krishna-Dutta/Interlink-Cultural-Histories/9781566567213", "rust"],
      ["The Epic City", "Kushanava Choudhury", "Culture", "Kolkata", "Walk the city with a returning journalist and meet the people whose work and habits give its streets their character.", "https://www.bloomsbury.com/uk/epic-city-9781408888902/", "green"],
      ["The Lives of Others", "Neel Mukherjee", "Fiction", "Kolkata", "Follow a household in 1960s Calcutta as political conflict and generational tensions enter family life.", "https://www.penguin.co.in/book/the-lives-of-others/", "rust"]
    ]
  },
  bengaluru: {
    city: "Bengaluru", country: "India", state: "Karnataka", aliases: ["Bangalore"],
    intro: "Meet Bengaluru across several eras, from its older neighbourhoods to its global workplaces.",
    books: [
      ["Askew", "T. J. S. George", "Culture", "Bengaluru", "Read a longtime observer’s account of how the quieter Bangalore he knew grew into a technology centre.", "https://www.vedamsbooks.com/books/askew_a_short_biography_of_bangalore", "green"],
      ["Bangalore Through the Centuries", "M. Fazlul Hasan", "History", "Bengaluru", "Look back at the city’s older neighbourhoods and institutions for context before exploring its historic centre.", "https://ci.nii.ac.jp/ncid/BB30913976", "rust"],
      ["Bangalore Calling", "Brinda S. Narayan", "Fiction", "Bengaluru", "Read linked stories about call-centre workers whose lives are shaped by the city’s global services industry.", "https://www.hachetteindia.com/Home/bookdetails/Info/9789350092194/bangalore-calling", "gold"]
    ]
  },
  chennai: {
    city: "Chennai", country: "India", state: "Tamil Nadu", aliases: ["Madras"],
    intro: "Get to know Chennai through its built heritage, neighbourhoods, and everyday life.",
    books: [
      ["Tamarind City", "Bishwanath Ghosh", "Culture", "Chennai", "See the city through its residents and neighbourhoods, including voices that help explain how Chennai remembers Madras.", "https://saiunivopac.2cqrkoha.com/cgi-bin/koha/opac-detail.pl?biblionumber=6957", "gold"],
      ["Madras Rediscovered", "S. Muthiah", "History", "Chennai", "Use this account of the city’s heritage to put older buildings, streets, and institutions in context.", "https://books.google.com/books/about/Madras_Rediscovered.html?id=fnC_wQEACAAJ", "rust"],
      ["The Illicit Happiness of Other People", "Manu Joseph", "Fiction", "Chennai", "Step into a middle-class Madras neighbourhood through a family mystery set around the turn of the 1990s.", "https://wwnorton.co.uk/books/9780393338621-the-illicit-happiness-of-other-people", "green"]
    ]
  }
};
