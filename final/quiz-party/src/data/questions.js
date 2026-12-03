const rawQuestions = [
  ["Geography", "Capitals", "Easy", "What is the capital of Italy?", "Rome", ["Paris", "Madrid", "Berlin"], "Rome is the capital of Italy."],
  ["Geography", "Capitals", "Easy", "What is the capital of France?", "Paris", ["London", "Rome", "Lisbon"], "Paris is the capital of France."],
  ["Geography", "Capitals", "Easy", "What is the capital of Japan?", "Tokyo", ["Kyoto", "Seoul", "Beijing"], "Tokyo is the capital of Japan."],
  ["Geography", "Capitals", "Easy", "What is the capital of Kazakhstan?", "Astana", ["Almaty", "Aktau", "Shymkent"], "Astana is the capital of Kazakhstan."],
  ["Geography", "Capitals", "Medium", "What is the capital of Australia?", "Canberra", ["Sydney", "Melbourne", "Perth"], "Canberra is the capital of Australia."],
  ["Geography", "Capitals", "Medium", "What is the capital of Canada?", "Ottawa", ["Toronto", "Vancouver", "Montreal"], "Ottawa is the capital of Canada."],
  ["Geography", "Capitals", "Medium", "What is the capital of Brazil?", "Brasilia", ["Rio de Janeiro", "Sao Paulo", "Salvador"], "Brasilia became the capital in 1960."],
  ["Geography", "Capitals", "Hard", "What is the capital of Bhutan?", "Thimphu", ["Kathmandu", "Dhaka", "Colombo"], "Thimphu is the capital of Bhutan."],
  ["Geography", "Capitals", "Hard", "What is the capital of Mongolia?", "Ulaanbaatar", ["Bishkek", "Tashkent", "Dushanbe"], "Ulaanbaatar is the capital of Mongolia."],
  ["Geography", "Capitals", "Hard", "What is the capital of Iceland?", "Reykjavik", ["Oslo", "Helsinki", "Stockholm"], "Reykjavik is the capital of Iceland."],

  ["Geography", "Countries", "Easy", "Which country is famous for the Eiffel Tower?", "France", ["Spain", "Italy", "Germany"], "The Eiffel Tower is located in Paris."],
  ["Geography", "Countries", "Easy", "Which country has a maple leaf on its flag?", "Canada", ["Australia", "Mexico", "Ireland"], "The maple leaf is a national symbol of Canada."],
  ["Geography", "Countries", "Easy", "Egypt is located in Africa.", "True", ["False"], "Most of Egypt is located in Africa."],
  ["Geography", "Countries", "Easy", "Japan is a landlocked country.", "False", ["True"], "Japan is an island country."],
  ["Geography", "Countries", "Medium", "Which country is the largest by area?", "Russia", ["Canada", "China", "Brazil"], "Russia has the largest land area."],
  ["Geography", "Countries", "Medium", "Which country contains Machu Picchu?", "Peru", ["Chile", "Mexico", "Argentina"], "Machu Picchu is located in Peru."],
  ["Geography", "Countries", "Medium", "Which country is shaped like a boot?", "Italy", ["Greece", "Portugal", "Norway"], "Italy resembles a boot on a map."],
  ["Geography", "Countries", "Hard", "Which country is completely surrounded by South Africa?", "Lesotho", ["Botswana", "Namibia", "Zimbabwe"], "Lesotho is an enclave within South Africa."],
  ["Geography", "Countries", "Hard", "Which country has the city of Samarkand?", "Uzbekistan", ["Kazakhstan", "Kyrgyzstan", "Turkmenistan"], "Samarkand is located in Uzbekistan."],
  ["Geography", "Countries", "Hard", "Which country contains the ancient city of Petra?", "Jordan", ["Egypt", "Lebanon", "Turkey"], "Petra is an archaeological site in Jordan."],

  ["Geography", "Countries", "Easy", "Australia is a country.", "True", ["False"], "Australia is a sovereign country."],
  ["Geography", "Countries", "Medium", "Switzerland has direct access to the ocean.", "False", ["True"], "Switzerland is landlocked."],
  ["Geography", "Countries", "Medium", "Which country is home to Mount Fuji?", "Japan", ["China", "India", "South Korea"], "Mount Fuji is located in Japan."],
  ["Geography", "Capitals", "Easy", "London is the capital of the United Kingdom.", "True", ["False"], "London is the capital of the United Kingdom."],
  ["Geography", "Capitals", "Medium", "Sydney is the capital of Australia.", "False", ["True"], "Canberra is the capital of Australia."],


  ["History", "Events", "Easy", "In which year did humans first land on the Moon?", "1969", ["1959", "1979", "1989"], "Apollo 11 landed on the Moon in 1969."],
  ["History", "Events", "Easy", "In which year did Kazakhstan become independent?", "1991", ["1989", "1995", "2001"], "Kazakhstan declared independence in 1991."],
  ["History", "Events", "Medium", "In which year did the Berlin Wall fall?", "1989", ["1979", "1999", "1969"], "The Berlin Wall fell in 1989."],
  ["History", "Events", "Medium", "In which year did the Titanic sink?", "1912", ["1902", "1922", "1932"], "The Titanic sank in 1912."],
  ["History", "Events", "Medium", "Who was the first human in space?", "Yuri Gagarin", ["Neil Armstrong", "Buzz Aldrin", "John Glenn"], "Yuri Gagarin traveled into space in 1961."],
  ["History", "Events", "Hard", "In which year was Magna Carta first issued?", "1215", ["1315", "1415", "1515"], "Magna Carta was first issued in 1215."],
  ["History", "Events", "Hard", "In which year did the French Revolution begin?", "1789", ["1689", "1889", "1799"], "The French Revolution began in 1789."],
  ["History", "Events", "Easy", "The first Moon landing occurred in 1969.", "True", ["False"], "Apollo 11 landed in July 1969."],
  ["History", "Events", "Medium", "The Titanic sank in 1950.", "False", ["True"], "The Titanic sank in 1912."],
  ["History", "Events", "Hard", "In which year did the first modern Olympic Games take place?", "1896", ["1900", "1886", "1916"], "The first modern Olympics were held in Athens in 1896."],

  ["History", "Civilizations", "Easy", "Which civilization built the pyramids of Giza?", "Ancient Egyptians", ["Romans", "Vikings", "Aztecs"], "The pyramids were built in ancient Egypt."],
  ["History", "Civilizations", "Easy", "Which civilization built the Colosseum?", "Romans", ["Egyptians", "Mayans", "Persians"], "The Colosseum was built by the Romans."],
  ["History", "Civilizations", "Medium", "Which civilization developed cuneiform writing?", "Sumerians", ["Vikings", "Romans", "Incas"], "Cuneiform originated in ancient Mesopotamia."],
  ["History", "Civilizations", "Medium", "Which civilization built Machu Picchu?", "Incas", ["Romans", "Aztecs", "Greeks"], "Machu Picchu was built by the Inca civilization."],
  ["History", "Civilizations", "Hard", "What was the capital of the Byzantine Empire?", "Constantinople", ["Athens", "Alexandria", "Venice"], "Constantinople was the Byzantine capital."],
  ["History", "Civilizations", "Hard", "Which ancient civilization used Linear B writing?", "Mycenaeans", ["Aztecs", "Incas", "Vikings"], "Linear B was used by Mycenaean Greeks."],
  ["History", "Civilizations", "Easy", "The Colosseum is located in Rome.", "True", ["False"], "The Colosseum is a Roman landmark."],
  ["History", "Civilizations", "Easy", "The Vikings originated in South America.", "False", ["True"], "The Vikings originated in Scandinavia."],
  ["History", "Civilizations", "Medium", "Which city is associated with ancient democracy?", "Athens", ["Cairo", "Babylon", "Memphis"], "Athens developed an early form of democracy."],
  ["History", "Civilizations", "Hard", "Which civilization developed the city of Tenochtitlan?", "Aztecs", ["Incas", "Romans", "Sumerians"], "Tenochtitlan was the Aztec capital."],

  ["History", "Events", "Easy", "Who was the first person to walk on the Moon?", "Neil Armstrong", ["Yuri Gagarin", "John Glenn", "Michael Collins"], "Neil Armstrong walked on the Moon in 1969."],
  ["History", "Events", "Medium", "Where were the first modern Olympics held?", "Athens", ["Paris", "London", "Rome"], "Athens hosted the 1896 Olympics."],
  ["History", "Events", "Hard", "In which year was the United Nations founded?", "1945", ["1919", "1955", "1965"], "The United Nations was founded in 1945."],
  ["History", "Civilizations", "Medium", "Ancient Egyptians used hieroglyphs.", "True", ["False"], "Hieroglyphs were an ancient Egyptian writing system."],
  ["History", "Civilizations", "Hard", "Pompeii was located in ancient Egypt.", "False", ["True"], "Pompeii was an ancient Roman city in Italy."],


  ["Science", "Biology", "Easy", "Which organ pumps blood around the body?", "Heart", ["Lungs", "Brain", "Stomach"], "The heart pumps blood through the circulatory system."],
  ["Science", "Biology", "Easy", "What gas do plants absorb during photosynthesis?", "Carbon dioxide", ["Oxygen", "Helium", "Hydrogen"], "Plants use carbon dioxide during photosynthesis."],
  ["Science", "Biology", "Easy", "How many legs does an insect have?", "6", ["4", "8", "10"], "Insects have six legs."],
  ["Science", "Biology", "Medium", "What is the basic unit of life?", "Cell", ["Atom", "Organ", "Tissue"], "The cell is the basic structural unit of life."],
  ["Science", "Biology", "Medium", "Which organelle produces most cellular ATP?", "Mitochondrion", ["Nucleus", "Ribosome", "Golgi apparatus"], "Mitochondria produce most ATP in typical aerobic cells."],
  ["Science", "Biology", "Hard", "What process produces gametes?", "Meiosis", ["Mitosis", "Diffusion", "Osmosis"], "Meiosis reduces chromosome number to produce gametes."],
  ["Science", "Biology", "Hard", "Which molecule carries genetic information?", "DNA", ["Glucose", "Water", "Starch"], "DNA stores hereditary information."],
  ["Science", "Biology", "Easy", "Whales are mammals.", "True", ["False"], "Whales breathe air and nurse their young."],
  ["Science", "Biology", "Easy", "Spiders are insects.", "False", ["True"], "Spiders are arachnids."],
  ["Science", "Biology", "Medium", "Which blood cells transport oxygen?", "Red blood cells", ["Platelets", "Neurons", "White blood cells"], "Red blood cells carry oxygen using hemoglobin."],

  ["Science", "Physics", "Easy", "What force pulls objects toward Earth?", "Gravity", ["Friction", "Magnetism", "Electricity"], "Gravity attracts objects toward Earth."],
  ["Science", "Physics", "Easy", "What is the unit of temperature in the SI system?", "Kelvin", ["Meter", "Watt", "Newton"], "Kelvin is the SI base unit of temperature."],
  ["Science", "Physics", "Medium", "What is the SI unit of force?", "Newton", ["Joule", "Watt", "Pascal"], "Force is measured in newtons."],
  ["Science", "Physics", "Medium", "What is the SI unit of energy?", "Joule", ["Volt", "Ampere", "Tesla"], "Energy is measured in joules."],
  ["Science", "Physics", "Hard", "What is the approximate speed of light in a vacuum?", "300000 km/s", ["3000 km/s", "300 km/s", "30000 km/s"], "Light travels at approximately 300000 kilometers per second."],
  ["Science", "Physics", "Hard", "What is the SI unit of electrical resistance?", "Ohm", ["Volt", "Watt", "Ampere"], "Electrical resistance is measured in ohms."],
  ["Science", "Physics", "Easy", "Sound can travel through a perfect vacuum.", "False", ["True"], "Sound requires a material medium."],
  ["Science", "Physics", "Medium", "Light travels faster than sound in air.", "True", ["False"], "Light travels much faster than sound."],
  ["Science", "Physics", "Medium", "Which instrument measures atmospheric pressure?", "Barometer", ["Thermometer", "Speedometer", "Voltmeter"], "A barometer measures atmospheric pressure."],
  ["Science", "Physics", "Hard", "Which quantity is measured in hertz?", "Frequency", ["Pressure", "Energy", "Mass"], "Hertz measures cycles per second."],

  ["Science", "Biology", "Medium", "Which organ is mainly responsible for filtering blood and producing urine?", "Kidneys", ["Heart", "Lungs", "Pancreas"], "The kidneys filter blood and produce urine."],
  ["Science", "Biology", "Hard", "What is the movement of water across a selectively permeable membrane called?", "Osmosis", ["Respiration", "Mitosis", "Fermentation"], "Osmosis describes water movement across such a membrane."],
  ["Science", "Physics", "Easy", "Which planet is closest to the Sun?", "Mercury", ["Earth", "Mars", "Venus"], "Mercury is the closest planet to the Sun."],
  ["Science", "Physics", "Medium", "Energy can be created from nothing in an isolated classical system.", "False", ["True"], "Energy is conserved in an isolated system."],
  ["Science", "Biology", "Easy", "Plants perform photosynthesis.", "True", ["False"], "Plants use photosynthesis to produce sugars."],


  ["Entertainment", "Movies", "Easy", "Which animated movie features a snowman named Olaf?", "Frozen", ["Moana", "Tangled", "Cars"], "Olaf is a character in Frozen."],
  ["Entertainment", "Movies", "Easy", "Which movie features a character named Simba?", "The Lion King", ["Shrek", "Toy Story", "Finding Nemo"], "Simba is the main character in The Lion King."],
  ["Entertainment", "Movies", "Easy", "Which movie features a clownfish named Nemo?", "Finding Nemo", ["Frozen", "Up", "Cars"], "Nemo is the central character in Finding Nemo."],
  ["Entertainment", "Movies", "Medium", "Who directed Interstellar?", "Christopher Nolan", ["James Cameron", "Steven Spielberg", "Peter Jackson"], "Christopher Nolan directed Interstellar."],
  ["Entertainment", "Movies", "Medium", "Which movie features a robot named WALL-E?", "WALL-E", ["Up", "Soul", "Ratatouille"], "WALL-E is the main robot in the film."],
  ["Entertainment", "Movies", "Hard", "Who directed Spirited Away?", "Hayao Miyazaki", ["Makoto Shinkai", "Satoshi Kon", "Isao Takahata"], "Hayao Miyazaki directed Spirited Away."],
  ["Entertainment", "Movies", "Hard", "In which year was the original Toy Story released?", "1995", ["1985", "2005", "2015"], "Toy Story was released in 1995."],
  ["Entertainment", "Movies", "Easy", "Shrek is an animated movie.", "True", ["False"], "Shrek is a computer-animated film."],
  ["Entertainment", "Movies", "Medium", "Interstellar is a documentary.", "False", ["True"], "Interstellar is a science fiction film."],
  ["Entertainment", "Movies", "Hard", "Which studio produced My Neighbor Totoro?", "Studio Ghibli", ["Pixar", "DreamWorks", "Illumination"], "My Neighbor Totoro was produced by Studio Ghibli."],

  ["Entertainment", "Music", "Easy", "How many strings does a standard guitar have?", "6", ["4", "5", "8"], "A standard guitar has six strings."],
  ["Entertainment", "Music", "Easy", "Which instrument has black and white keys?", "Piano", ["Violin", "Trumpet", "Flute"], "A piano has black and white keys."],
  ["Entertainment", "Music", "Medium", "How many keys does a standard modern piano have?", "88", ["66", "76", "98"], "A standard modern piano has 88 keys."],
  ["Entertainment", "Music", "Medium", "Which composer wrote The Four Seasons?", "Antonio Vivaldi", ["Mozart", "Beethoven", "Chopin"], "The Four Seasons was composed by Vivaldi."],
  ["Entertainment", "Music", "Hard", "Which musical term means gradually becoming louder?", "Crescendo", ["Adagio", "Piano", "Legato"], "Crescendo indicates a gradual increase in volume."],
  ["Entertainment", "Music", "Hard", "Which composer wrote The Magic Flute?", "Mozart", ["Bach", "Chopin", "Vivaldi"], "The Magic Flute is an opera by Mozart."],
  ["Entertainment", "Music", "Easy", "A violin is a string instrument.", "True", ["False"], "The violin belongs to the string family."],
  ["Entertainment", "Music", "Easy", "A trumpet is a string instrument.", "False", ["True"], "A trumpet is a brass instrument."],
  ["Entertainment", "Music", "Medium", "What does tempo describe in music?", "Speed", ["Color", "Language", "Instrument size"], "Tempo describes the speed of music."],
  ["Entertainment", "Music", "Hard", "Which musical term means slowly?", "Adagio", ["Presto", "Allegro", "Vivace"], "Adagio indicates a slow tempo."],

  ["Entertainment", "Movies", "Easy", "Which animated movie features a cooking rat?", "Ratatouille", ["Cars", "Frozen", "Up"], "Remy is a rat who wants to become a chef."],
  ["Entertainment", "Movies", "Medium", "Which studio created Toy Story?", "Pixar", ["Studio Ghibli", "DreamWorks", "Illumination"], "Toy Story was produced by Pixar."],
  ["Entertainment", "Music", "Easy", "A drum is a percussion instrument.", "True", ["False"], "Drums belong to the percussion family."],
  ["Entertainment", "Music", "Medium", "A standard violin has six strings.", "False", ["True"], "A standard violin has four strings."],
  ["Entertainment", "Music", "Hard", "Which composer wrote Swan Lake?", "Tchaikovsky", ["Mozart", "Bach", "Vivaldi"], "Swan Lake was composed by Tchaikovsky."],


  ["General Knowledge", "Everyday Life", "Easy", "How many days are in a leap year?", "366", ["365", "364", "360"], "A leap year has 366 days."],
  ["General Knowledge", "Everyday Life", "Easy", "How many minutes are in one hour?", "60", ["30", "90", "100"], "One hour contains 60 minutes."],
  ["General Knowledge", "Everyday Life", "Easy", "Which shape has three sides?", "Triangle", ["Square", "Circle", "Pentagon"], "A triangle has three sides."],
  ["General Knowledge", "Everyday Life", "Medium", "How many sides does a hexagon have?", "6", ["5", "7", "8"], "A hexagon has six sides."],
  ["General Knowledge", "Everyday Life", "Medium", "How many centimeters are in one meter?", "100", ["10", "1000", "50"], "One meter equals 100 centimeters."],
  ["General Knowledge", "Everyday Life", "Hard", "What is the Roman numeral for 50?", "L", ["X", "C", "V"], "L represents 50 in Roman numerals."],
  ["General Knowledge", "Everyday Life", "Hard", "How many degrees are in a full circle?", "360", ["180", "270", "90"], "A complete rotation contains 360 degrees."],
  ["General Knowledge", "Everyday Life", "Easy", "A week contains seven days.", "True", ["False"], "A standard week has seven days."],
  ["General Knowledge", "Everyday Life", "Easy", "A square has five sides.", "False", ["True"], "A square has four sides."],
  ["General Knowledge", "Everyday Life", "Medium", "How many grams are in one kilogram?", "1000", ["100", "10", "10000"], "One kilogram equals 1000 grams."],

  ["General Knowledge", "Culture", "Easy", "Which language is mainly spoken in Brazil?", "Portuguese", ["Spanish", "French", "Italian"], "Portuguese is the official language of Brazil."],
  ["General Knowledge", "Culture", "Easy", "Which country is associated with sushi?", "Japan", ["Italy", "Mexico", "Greece"], "Sushi is a traditional Japanese dish."],
  ["General Knowledge", "Culture", "Medium", "Who painted the Mona Lisa?", "Leonardo da Vinci", ["Van Gogh", "Picasso", "Monet"], "Leonardo da Vinci painted the Mona Lisa."],
  ["General Knowledge", "Culture", "Medium", "Which country is associated with the dombra?", "Kazakhstan", ["France", "Brazil", "Canada"], "The dombra is a traditional Kazakh instrument."],
  ["General Knowledge", "Culture", "Hard", "Who painted The Starry Night?", "Vincent van Gogh", ["Claude Monet", "Pablo Picasso", "Salvador Dali"], "Van Gogh painted The Starry Night in 1889."],
  ["General Knowledge", "Culture", "Hard", "Which country is associated with the traditional tea ceremony called chanoyu?", "Japan", ["Italy", "Brazil", "Egypt"], "Chanoyu is a Japanese tea ceremony."],
  ["General Knowledge", "Culture", "Easy", "Origami is the art of paper folding.", "True", ["False"], "Origami creates shapes by folding paper."],
  ["General Knowledge", "Culture", "Medium", "The Mona Lisa was painted by Picasso.", "False", ["True"], "It was painted by Leonardo da Vinci."],
  ["General Knowledge", "Culture", "Medium", "Which country is associated with flamenco?", "Spain", ["Norway", "Canada", "Japan"], "Flamenco developed in southern Spain."],
  ["General Knowledge", "Culture", "Hard", "Which artist painted The Persistence of Memory?", "Salvador Dali", ["Claude Monet", "Rembrandt", "Michelangelo"], "The painting is a famous work by Salvador Dali."],

  ["General Knowledge", "Everyday Life", "Easy", "How many months are in a year?", "12", ["10", "11", "13"], "A calendar year has twelve months."],
  ["General Knowledge", "Everyday Life", "Medium", "What is 25 percent of 200?", "50", ["25", "75", "100"], "200 multiplied by 0.25 equals 50."],
  ["General Knowledge", "Everyday Life", "Hard", "What is the square root of 144?", "12", ["14", "16", "18"], "12 multiplied by 12 equals 144."],
  ["General Knowledge", "Culture", "Easy", "Nauryz is a spring celebration.", "True", ["False"], "Nauryz celebrates the arrival of spring."],
  ["General Knowledge", "Everyday Life", "Medium", "One kilometer equals 100 meters.", "False", ["True"], "One kilometer equals 1000 meters."],


  ["Technology", "Programming", "Easy", "What does HTML stand for?", "HyperText Markup Language", ["HighText Machine Language", "Home Tool Markup Language", "Hyper Transfer Main Language"], "HTML defines the structure of web pages."],
  ["Technology", "Programming", "Easy", "Which language is used to style web pages?", "CSS", ["SQL", "Python", "Java"], "CSS controls the presentation of web pages."],
  ["Technology", "Programming", "Easy", "Which language runs natively in web browsers?", "JavaScript", ["Python", "Swift", "C++"], "JavaScript is supported natively by browsers."],
  ["Technology", "Programming", "Medium", "Which JavaScript method transforms array elements?", "map", ["push", "pop", "shift"], "map creates an array of transformed elements."],
  ["Technology", "Programming", "Medium", "Which SQL command retrieves data?", "SELECT", ["DELETE", "DROP", "INSERT"], "SELECT retrieves records from a database."],
  ["Technology", "Programming", "Hard", "What is the time complexity of binary search?", "O(log n)", ["O(n)", "O(n²)", "O(2^n)"], "Binary search halves the search space each step."],
  ["Technology", "Programming", "Hard", "Which React hook stores local component state?", "useState", ["useEffect", "useRef", "useMemo"], "useState manages local React state."],
  ["Technology", "Programming", "Easy", "CSS is used to style websites.", "True", ["False"], "CSS defines website presentation."],
  ["Technology", "Programming", "Medium", "Java and JavaScript are the same language.", "False", ["True"], "Java and JavaScript are different languages."],
  ["Technology", "Programming", "Hard", "Which JavaScript method combines array values into one result?", "reduce", ["map", "slice", "concat"], "reduce accumulates array values into a result."],

  ["Technology", "Computers", "Easy", "What does CPU stand for?", "Central Processing Unit", ["Computer Power Utility", "Central Program User", "Control Processing User"], "The CPU executes computer instructions."],
  ["Technology", "Computers", "Easy", "Which device is used to type text?", "Keyboard", ["Monitor", "Speaker", "Printer"], "A keyboard is a text input device."],
  ["Technology", "Computers", "Medium", "What does RAM stand for?", "Random Access Memory", ["Rapid Application Module", "Read Access Machine", "Remote Active Memory"], "RAM temporarily stores working data."],
  ["Technology", "Computers", "Medium", "Which protocol provides encrypted web communication?", "HTTPS", ["HTTP", "FTP", "Telnet"], "HTTPS protects web communication using TLS."],
  ["Technology", "Computers", "Hard", "Which number system uses only zero and one?", "Binary", ["Decimal", "Octal", "Hexadecimal"], "Binary uses two digits: 0 and 1."],
  ["Technology", "Computers", "Hard", "What does DNS stand for?", "Domain Name System", ["Digital Network Storage", "Data Number Service", "Direct Node System"], "DNS translates domain names into network addresses."],
  ["Technology", "Computers", "Easy", "A monitor is an output device.", "True", ["False"], "A monitor displays information."],
  ["Technology", "Computers", "Medium", "RAM normally preserves data without power.", "False", ["True"], "Standard RAM is volatile memory."],
  ["Technology", "Computers", "Medium", "Which device connects different networks?", "Router", ["Keyboard", "Monitor", "Scanner"], "A router forwards data between networks."],
  ["Technology", "Computers", "Hard", "How many bits are in one byte?", "8", ["4", "16", "32"], "One byte contains eight bits."],

  ["Technology", "Programming", "Easy", "React is a JavaScript library.", "True", ["False"], "React is a library for building user interfaces."],
  ["Technology", "Programming", "Medium", "Which JavaScript keyword declares a block-scoped variable that can be reassigned?", "let", ["const", "var", "return"], "let declares a block-scoped mutable binding."],
  ["Technology", "Programming", "Hard", "What does CRUD stand for?", "Create Read Update Delete", ["Copy Run Upload Download", "Create Route Use Display", "Cache Read Undo Deploy"], "CRUD describes four basic data operations."],
  ["Technology", "Computers", "Easy", "A printer is an input-only device.", "False", ["True"], "A standard printer is an output device."],
  ["Technology", "Computers", "Medium", "An SSD is a storage device.", "True", ["False"], "An SSD stores data using solid-state memory."],
];

const pointsByDifficulty = {
  Easy: 10,
  Medium: 20,
  Hard: 30,
};

export const questions = rawQuestions.map(
  (
    [
      category,
      subcategory,
      difficulty,
      question,
      correctAnswer,
      wrongAnswers,
      explanation,
    ],
    index
  ) => {
    const isTrueFalse = wrongAnswers.length === 1;

    const options = isTrueFalse
      ? ["True", "False"]
      : [...wrongAnswers];

    if (!isTrueFalse) {
      options.splice(index % 4, 0, correctAnswer);
    }

    return {
      id: index + 1,
      question,
      category,
      subcategory,
      difficulty,
      type: isTrueFalse
        ? "True / False"
        : "Multiple Choice",
      options,
      correctAnswer,
      explanation,
      points: pointsByDifficulty[difficulty],
    };
  }
);