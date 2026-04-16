const restaurants = [
  { id:"waldschenke", name:"Waldschenke", cuisine:"Griechisch", phone:"07361 / 74203", address:"Mönchsbuchstraße 2, 73433 Aalen", location:"Wasseralfingen", restDay:"Montag", info:"", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"11:30–14:00, 17:00–23:00"},
      {day:"Mittwoch", time:"11:30–14:00, 17:00–23:00"},
      {day:"Donnerstag", time:"11:30–14:00, 17:00–23:00"},
      {day:"Freitag", time:"11:30–14:00, 17:00–23:00"},
      {day:"Samstag", time:"11:30–14:00, 17:00–23:00"},
      {day:"Sonntag", time:"11:30–14:00, 17:00–23:00"}
    ], lunchType:"pdf", lunchURL:"assets/pdfs/Waldschenke Mittag.pdf", menuType:"pdf", menuURL:"assets/pdfs/Waldschenke Speisekarte.pdf" },
  { id:"labussola", name:"La Bussola", cuisine:"Italienisch", phone:"07361 / 62205", address:"Schafgasse 34, 73433 Aalen", location:"Wasseralfingen", restDay:"Dienstag", info:"", openingHours:[
      {day:"Montag", time:"17:00–22:00"},
      {day:"Dienstag", time:"Geschlossen"},
      {day:"Mittwoch", time:"11:30–14:00, 17:00–22:00"},
      {day:"Donnerstag", time:"11:30–14:00, 17:00–22:00"},
      {day:"Freitag", time:"11:30–14:00, 17:00–22:00"},
      {day:"Samstag", time:"11:30–14:00, 17:00–22:00"},
      {day:"Sonntag", time:"11:30–14:00, 17:00–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/La Bussola Speisekarte .pdf" },
  { id:"lotus", name:"Lotus", cuisine:"Asiatisch", phone:"07361 / 9757667", address:"Wilhelmstraße 3, 73433 Aalen", location:"Wasseralfingen", restDay:"Mittwoch", info:"", openingHours:[
      {day:"Montag", time:"11:00–14:00, 17:00–21:00"},
      {day:"Dienstag", time:"11:00–14:00, 17:00–21:00"},
      {day:"Mittwoch", time:"Geschlossen"},
      {day:"Donnerstag", time:"11:00–14:00, 17:00–21:00"},
      {day:"Freitag", time:"11:00–14:00, 17:00–21:00"},
      {day:"Samstag", time:"17:00–21:00"},
      {day:"Sonntag", time:"11:00–14:00, 17:00–21:00"}
    ], lunchType:"link", lunchURL:"https://www.lotusviet.de/mittagskarte/", menuType:"link", menuURL:"https://www.lotusviet.de/hauptspeisen/" },
  { id:"dafernando", name:"Da Fernando", cuisine:"Italienisch", phone:"0176 / 41357303", address:"Heinrich-Rieger-Straße 22, 73430 Aalen", location:"Aalen", restDay:"Sonntag", info:"", openingHours:[
      {day:"Montag", time:"10:00–19:00"},
      {day:"Dienstag", time:"10:00–19:00"},
      {day:"Mittwoch", time:"10:00–19:00"},
      {day:"Donnerstag", time:"10:00–19:00"},
      {day:"Freitag", time:"10:00–19:00"},
      {day:"Samstag", time:"11:00–14:00"},
      {day:"Sonntag", time:"Geschlossen"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Da fernando.pdf" },
  { id:"anh", name:"ANH Asia Imbiss", cuisine:"Asiatisch", phone:"07361 / 9751779", address:"Heinrich-Rieger-Straße 20, 73430 Aalen", location:"Aalen", restDay:"Sonntag", info:"", openingHours:[
      {day:"Montag", time:"11:00–20:00"},
      {day:"Dienstag", time:"11:00–20:00"},
      {day:"Mittwoch", time:"11:00–20:00"},
      {day:"Donnerstag", time:"11:00–20:00"},
      {day:"Freitag", time:"11:00–20:00"},
      {day:"Samstag", time:"11:00–20:00"},
      {day:"Sonntag", time:"Geschlossen"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/ANH Asia.pdf" },
  { id:"niyo", name:"Niyo Kebab", cuisine:"Döner/Pizza", phone:"07361 / 5568266", address:"Wilhelmstraße 13, 73433 Aalen", location:"Wasseralfingen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–21:00"},
      {day:"Dienstag", time:"11:00–21:00"},
      {day:"Mittwoch", time:"11:00–21:00"},
      {day:"Donnerstag", time:"11:00–21:00"},
      {day:"Freitag", time:"11:00–21:00"},
      {day:"Samstag", time:"11:00–21:00"},
      {day:"Sonntag", time:"13:00–21:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Niyo.pdf" },
  { id:"soulbowl", name:"Soul Bowl", cuisine:"Bowls", phone:"07361 / 5558141", address:"Reichstädter Straße 6, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"08:00–21:00"},
      {day:"Dienstag", time:"08:00–21:00"},
      {day:"Mittwoch", time:"08:00–21:00"},
      {day:"Donnerstag", time:"08:00–21:00"},
      {day:"Freitag", time:"08:00–22:00"},
      {day:"Samstag", time:"08:00–22:00"},
      {day:"Sonntag", time:"11:00–19:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Soul-Bowl2.pdf" },
  { id:"burgeria", name:"Burgeria", cuisine:"Burger", phone:"07361 / 8898829", address:"Friedrichstraße 79, 73430 Aalen", location:"Aalen", restDay:"Dienstag", info:"", openingHours:[
      {day:"Montag", time:"11:30–22:00"},
      {day:"Dienstag", time:"Geschlossen"},
      {day:"Mittwoch", time:"11:30–22:00"},
      {day:"Donnerstag", time:"11:30–22:00"},
      {day:"Freitag", time:"11:30–22:00"},
      {day:"Samstag", time:"11:30–22:00"},
      {day:"Sonntag", time:"12:00–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Burgeria.pdf" },
  { id:"koenigkebab", name:"König Kebab", cuisine:"Döner/Pizza", phone:"07361 / 9249614", address:"Schlossstraße 13, 73433 Aalen", location:"Wasseralfingen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–22:30"},
  {day:"Dienstag", time:"11:00–22:30"},
      {day:"Mittwoch", time:"11:00–22:30"},
      {day:"Donnerstag", time:"11:00–22:30"},
      {day:"Freitag", time:"11:00–22:30"},
      {day:"Samstag", time:"11:00–22:30"},
      {day:"Sonntag", time:"11:00–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/koenig.pdf" },
  { id:"lepalme", name:"Pizzahaus Le Palme", cuisine:"Italienisch", phone:"07361 / 61556", address:"Radgasse 10, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–14:00, 17:30–22:00"},
      {day:"Dienstag", time:"11:00–14:00, 17:30–22:00"},
      {day:"Mittwoch", time:"11:00–14:00, 17:30–22:00"},
      {day:"Donnerstag", time:"11:00–14:00, 17:30–22:00"},
      {day:"Freitag", time:"11:00–14:00, 17:30–22:00"},
      {day:"Samstag", time:"11:00–14:00, 17:30–22:00"},
      {day:"Sonntag", time:"11:00–14:00, 17:30–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/Le Palme.pdf" },
  { id:"bierhalle", name:"Bierhalle", cuisine:"Deutsch", phone:"07361 / 9994730", address:"An der Stadtkirche 3, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–23:00"},
      {day:"Dienstag", time:"11:00–23:00"},
      {day:"Mittwoch", time:"11:00–23:00"},
      {day:"Donnerstag", time:"11:00–23:00"},
      {day:"Freitag", time:"11:00–23:00"},
      {day:"Samstag", time:"11:00–23:00"},
      {day:"Sonntag", time:"11:00–22:00"}
    ], lunchType:"link", lunchURL:"https://www.bierhalle-aalen.de/#Tagesessen", menuType:"link", menuURL:"https://www.bierhalle-aalen.de/#Speisekarte" },
  { id:"barfuesser", name:"Barfüßer", cuisine:"Deutsch", phone:"07361 / 8049974", address:"An der Helferstraße 12, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–23:00"},
      {day:"Dienstag", time:"11:00–23:00"},
      {day:"Mittwoch", time:"11:00–23:00"},
      {day:"Donnerstag", time:"11:00–23:00"},
      {day:"Freitag", time:"11:00–00:00"},
      {day:"Samstag", time:"10:00–00:00"},
      {day:"Sonntag", time:"11:00–22:00"}
    ], lunchType:"link", lunchURL:"https://www.barfuesser-aalen.de/mittagstisch/", menuType:"pdf", menuURL:"assets/pdfs/barfuss.pdf" },
  { id:"schwabenstube", name:"Schwabenstube", cuisine:"Deutsch", phone:"07361 / 42200", address:"An der Stadionweg 11, 73430 Aalen", location:"Aalen", restDay:"Montag", info:"", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"11:30–21:30"},
      {day:"Mittwoch", time:"11:30–21:30"},
      {day:"Donnerstag", time:"11:30–21:30"},
      {day:"Freitag", time:"11:30–21:30"},
      {day:"Samstag", time:"11:30–21:30"},
      {day:"Sonntag", time:"11:30–20:00"}
    ], lunchType:"link", lunchURL:"https://www.schwabenstube-aalen.de/", menuType:"link", menuURL:"https://www.schwabenstube-aalen.de/speisekarte" },
  { id:"rambazamba", name:"Rambazamba", cuisine:"Deutsch", phone:"07361 / 969627", address:"An der Stadtkirche 4, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"08:30–01:00"},
      {day:"Dienstag", time:"08:30–01:00"},
      {day:"Mittwoch", time:"08:30–01:00"},
      {day:"Donnerstag", time:"08:30–01:00"},
      {day:"Freitag", time:"08:30–01:00"},
      {day:"Samstag", time:"08:30–02:00"},
      {day:"Sonntag", time:"09:30–01:00"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://rambazamba-aalen.de/speise-getraenkekarte/" },
  { id:"aposto", name:"Aposto", cuisine:"Italienisch", phone:"07361 / 5006262", address:"Marktplatz 26, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"09:00–22:00"},
      {day:"Dienstag", time:"09:00–22:00"},
      {day:"Mittwoch", time:"09:00–22:00"},
      {day:"Donnerstag", time:"09:00–22:00"},
      {day:"Freitag", time:"09:00–00:00"},
      {day:"Samstag", time:"09:00–00:00"},
      {day:"Sonntag", time:"09:30–22:00"}
    ], lunchType:"link", lunchURL:"https://www.amadeusgo.de/selfordering/index/Qrl59o/?table=TtCuNU5tEIOkzeiSqyUUReRxykP%2FFsLk6Kx1Sjn5CKwUIM3uhlTJc2Io%2Bz0%2BlApoL3pBdPoq", menuType:"link", menuURL:"https://www.amadeusgo.de/selfordering/index/Qrl59o/?table=TtCuNU5tEIOkzeiSqyUUReRxykP%2FFsLk6Kx1Sjn5CKwUIM3uhlTJc2Io%2Bz0%2BlApoL3pBdPoq" },
  { id:"andiamo", name:"Andiamo Italo Pop", cuisine:"Italienisch", phone:"07361 9994736", address:"An der Stadtkirche 11, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–22:00"},
      {day:"Dienstag", time:"11:00–22:00"},
      {day:"Mittwoch", time:"11:00–22:00"},
      {day:"Donnerstag", time:"11:00–22:00"},
      {day:"Freitag", time:"11:00–22:00"},
      {day:"Samstag", time:"11:00–22:00"},
      {day:"Sonntag", time:"14:00–21:00"}
    ], lunchType:"link", lunchURL:"https://www.andiamo-aalen.de/", menuType:"link", menuURL:"https://www.andiamo-aalen.de/" },
{ id:"split", name:"Split", cuisine:"Kroatisch", phone:"07361 / 9141450", address:"An der Radgasse 6, 73430 Aalen", location:"Aalen", restDay:"Sonntag", info:"", openingHours:[
      {day:"Montag", time:"11:30–14:00, 17:30–22:00"},
      {day:"Dienstag", time:"11:30–14:00, 17:30–22:00"},
      {day:"Mittwoch", time:"11:30–14:00, 17:30–22:00"},
      {day:"Donnerstag", time:"11:30–14:00, 17:30–22:00"},
      {day:"Freitag", time:"11:30–14:00, 17:30–22:00"},
      {day:"Samstag", time:"11:30–14:00, 17:30–22:00"},
      {day:"Sonntag", time:"Geschlossen"}
    ], lunchType:"link", lunchURL:"https://split-aalen.de/mittagstisch/", menuType:"pdf", menuURL:"assets/pdfs/Split.pdf" },
  { id:"delphi", name:"Delphi", cuisine:"Griechisch", phone:"07361 / 66964", address:"Friedhofstraße 12, 73430 Aalen", location:"Aalen", restDay:"Dienstag", info:"", openingHours:[
      {day:"Montag", time:"11:00–14:00, 17:00–23:00"},
      {day:"Dienstag", time:"Geschlossen"},
      {day:"Mittwoch", time:"11:00–14:00, 17:00–23:00"},
      {day:"Donnerstag", time:"11:00–14:00, 17:00–23:00"},
      {day:"Freitag", time:"11:00–14:00, 17:00–23:00"},
      {day:"Samstag", time:"11:00–14:00, 17:00–23:00"},
      {day:"Sonntag", time:"11:00–14:00, 17:00–23:00"}
    ], hoursLayout:"stacked",  lunchType:"link", lunchURL:"https://www.delphi-aalen.net/mittagskarte", menuType:"link", menuURL:"https://www.delphi-aalen.net/speisekarte" },
  { id:"nieu37", name:"Nieu 37", cuisine:"Vietnamesisch", phone:"07361 / 4604461", address:"Radgasse 9, 73430 Aalen", location:"Aalen", restDay:"Montag", info:"", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"11:30–15:00, 17:00–22:00"},
      {day:"Mittwoch", time:"11:30–15:00, 17:00–22:00"},
      {day:"Donnerstag", time:"11:30–15:00, 17:00–22:00"},
      {day:"Freitag", time:"11:30–15:00, 17:00–22:00"},
      {day:"Samstag", time:"11:30–15:00, 17:00–22:00"},
      {day:"Sonntag", time:"11:30–15:00, 17:00–22:00"}
    ], lunchType:"link", lunchURL:"https://nieu37-restaurant.de/mittagmenu/", menuType:"link", menuURL:"https://nieu37-restaurant.de/menu/" },
  { id:"sangam", name:"Sangam", cuisine:"Indisch", phone:"07361 / 3820041", address:"Bahnhofstraße 38, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:30–15:00, 17:30–23:00"},
      {day:"Dienstag", time:"11:30–15:00, 17:30–23:00"},
      {day:"Mittwoch", time:"11:30–15:00, 17:30–23:00"},
      {day:"Donnerstag", time:"11:30–15:00, 17:30–23:00"},
      {day:"Freitag", time:"11:30–15:00, 17:30–23:00"},
      {day:"Samstag", time:"11:30–15:00, 17:30–23:00"},
      {day:"Sonntag", time:"11:30–15:00, 17:30–23:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/sangam.pdf" },
  { id:"riverkwai", name:"River Kwai", cuisine:"Thailändisch", phone:"07361 / 62895", address:"Beinstraße 18, 73430 Aalen", location:"Aalen", restDay:"Montag", info:"", delivery:true, openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"17:00–22:00"},
      {day:"Mittwoch", time:"17:00–22:00"},
      {day:"Donnerstag", time:"17:00–22:00"},
      {day:"Freitag", time:"17:00–22:30"},
      {day:"Samstag", time:"17:00–22:30"},
      {day:"Sonntag", time:"17:00–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://riverkwai-aalen.de/menu/river_kwai_restaurant" },
  { id:"marmaris", name:"Marmaris Imbiss", cuisine:"Döner/Pizza", phone:"07361 / 69430", address:"Rittergasse 18, 73430 Aalen", location:"Aalen", restDay:"Sonntag", info:"", openingHours:[
      {day:"Montag", time:"11:00–23:30"},
      {day:"Dienstag", time:"11:00–23:30"},
      {day:"Mittwoch", time:"11:00–23:30"},
      {day:"Donnerstag", time:"11:00–23:30"},
      {day:"Freitag", time:"11:00–02:00"},
      {day:"Samstag", time:"11:00–02:00"},
      {day:"Sonntag", time:"Geschlossen"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://doener-aalen.de/speisekarte/" },
  { id:"duran", name:"Duran Imbiss", cuisine:"Döner/Pizza", phone:"07361 / 5963993", address:"Friedhofstraße 21, 73430 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–22:30"},
      {day:"Dienstag", time:"11:00–22:30"},
      {day:"Mittwoch", time:"11:00–22:30"},
      {day:"Donnerstag", time:"11:00–22:30"},
      {day:"Freitag", time:"11:00–23:30"},
      {day:"Samstag", time:"11:00–23:30"},
      {day:"Sonntag", time:"15:00–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://www.duran-imbiss.de" },
  { id:"litluis", name:"Lit & Luis", cuisine:"Deutsch", phone:"07361 / 5258713", address:"Reichstädter Straße 11, 73430 Aalen", location:"Aalen", restDay:"Montag", info:"", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"09:00–23:00"},
      {day:"Mittwoch", time:"09:00–23:00"},
      {day:"Donnerstag", time:"09:00–23:00"},
      {day:"Freitag", time:"09:00–23:00"},
      {day:"Samstag", time:"09:00–23:00"},
      {day:"Sonntag", time:"09:00–18:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/luis.pdf" },
  { id:"kyoto", name:"Kyoto Sushi Bar", cuisine:"Sushi", phone:"07361 / 969339", address:"Alte Heidenheimer Straße 9, 73431 Aalen", location:"Aalen", restDay:"Mo/Di", info:"", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"Geschlossen"},
      {day:"Mittwoch", time:"17:30–22:00"},
      {day:"Donnerstag", time:"17:30–22:00"},
      {day:"Freitag", time:"17:30–23:00"},
      {day:"Samstag", time:"17:30–23:00"},
      {day:"Sonntag", time:"17:30–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"pdf", menuURL:"assets/pdfs/kyoto.pdf" },
  { id:"kokono", name:"Kokono", cuisine:"Asiatisch", phone:"07361 / 9806066", address:"Julius-Bausch-Straße 50, 73431 Aalen", location:"Aalen", restDay:"", info:"", openingHours:[
      {day:"Montag", time:"11:00–14:30, 17:00–22:00"},
      {day:"Dienstag", time:"11:00–14:30, 17:00–22:00"},
      {day:"Mittwoch", time:"11:00–14:30, 17:00–22:00"},
      {day:"Donnerstag", time:"11:00–14:30, 17:00–22:00"},
      {day:"Freitag", time:"11:00–14:30, 17:00–22:30"},
      {day:"Samstag", time:"11:00–22:30"},
      {day:"Sonntag", time:"12:00–21:00"}
    ], lunchType:"pdf", lunchURL:"assets/pdfs/kokono mittag.pdf", menuType:"pdf", menuURL:"assets/pdfs/kokono.pdf" },
  { id:"losteria", name:"L\'Osteria", cuisine:"Italienisch", phone:"07361 / 5585119", address:"Hirschbachstraße 31, 73430 Aalen", location:"Aalen", restDay:"Montag", info:"", keywords:"Italiensch Italienisch", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"12:00–14:30, 18:00–22:30"},
      {day:"Mittwoch", time:"12:00–14:30, 18:00–22:30"},
      {day:"Donnerstag", time:"12:00–14:30, 18:00–22:30"},
      {day:"Freitag", time:"12:00–14:30, 18:00–22:30"},
      {day:"Samstag", time:"12:00–14:30, 18:00–22:30"},
      {day:"Sonntag", time:"18:00–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"http://losteria-aalen.com/#Speisen" },
  { id:"rauchfang", name:"Pizzeria Rauchfang", cuisine:"Italienisch", phone:"07361 / 32775", address:"Alte Heidenheimer Straße 19, 73431 Aalen", location:"Aalen", restDay:"Montag", info:"", delivery:true, keywords:"Italiensch Italienisch", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"11:00–14:30, 17:30–22:00"},
      {day:"Mittwoch", time:"11:00–14:30, 17:30–22:00"},
      {day:"Donnerstag", time:"11:00–14:30, 17:30–22:00"},
      {day:"Freitag", time:"11:00–14:30, 17:30–22:00"},
      {day:"Samstag", time:"11:00–14:30, 17:30–22:30"},
      {day:"Sonntag", time:"11:00–14:30, 17:30–22:00"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://rauchfang-aalen.de/pizzeria-rauchfang/delivery?scroll-to-menu=true" },
  { id:"larustica", name:"Pizzeria La Rustica", cuisine:"Italienisch", phone:"07361 / 6301", address:"Julius-Leberstraße 37, 73430 Aalen", location:"Aalen", restDay:"Mo/Di", info:"", keywords:"Italiensch Italienisch La Rustica", openingHours:[
      {day:"Montag", time:"Geschlossen"},
      {day:"Dienstag", time:"Geschlossen"},
      {day:"Mittwoch", time:"17:30–22:00"},
      {day:"Donnerstag", time:"17:30–22:00"},
      {day:"Freitag", time:"17:30–22:00"},
      {day:"Samstag", time:"17:00–22:00"},
      {day:"Sonntag", time:"17:00–21:00"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://www.la-rustica.eu/speisen-und-getraenke/" },
  { id:"vogthof", name:"Vogthof", cuisine:"Deutsch", phone:"07361 / 73688", address:"Bergbaustraße 28, 73433 Aalen", location:"Aalen", restDay:"Freitag", info:"", openingHours:[
      {day:"Montag", time:"11:30–14:30, 18:00–22:00"},
      {day:"Dienstag", time:"11:30–14:30, 18:00–22:00"},
      {day:"Mittwoch", time:"11:30–14:30, 18:00–22:00"},
      {day:"Donnerstag", time:"11:30–14:30"},
      {day:"Freitag", time:"Geschlossen"},
      {day:"Samstag", time:"18:00–22:00"},
      {day:"Sonntag", time:"11:30–14:30"}
    ], lunchType:"link", lunchURL:"https://www.aalen-vogthof.de/page/Tagesessen/en", menuType:"link", menuURL:"https://www.aalen-vogthof.de/page/Aktionskalender/en" },
  { id:"gourmetexpress", name:"Gourmet-Express", cuisine:"Indisch", phone:"07361 / 975412", address:"Kantstraße 15, 73431 Aalen", location:"Aalen", restDay:"", info:"", delivery:true,
    openingHours:[
      {day:"Montag", time:"11:00–14:00, 17:00–21:30"},
      {day:"Dienstag", time:"11:00–14:00, 17:00–21:30"},
      {day:"Mittwoch", time:"11:00–14:00, 17:00–21:30"},
      {day:"Donnerstag", time:"11:00–14:00, 17:00–21:30"},
      {day:"Freitag", time:"11:00–14:00, 17:00–21:30"},
      {day:"Samstag", time:"17:00–21:30"},
      {day:"Sonntag", time:"17:00–21:00"}
    ], hoursLayout:"stacked",  lunchType:"link", lunchURL:"https://www.g-e-s.org/mittagsmen%C3%BCs-mo-fr/",
    menuType:"link", menuURL:"https://www.g-e-s.org/speisekarten-angebote/speisekarten/"
  },
  { id:"familykebab", name:"Family Kebab", cuisine:"Döner/Pizza", phone:"07361 / 5737279", address:"Industriestraße 76/1, 73431 Aalen", location:"Aalen", restDay:"Samstag", info:"", delivery:true,
    openingHours:[
      {day:"Montag", time:"11:00–21:00"},
      {day:"Dienstag", time:"11:00–21:00"},
      {day:"Mittwoch", time:"11:00–21:00"},
      {day:"Donnerstag", time:"11:00–21:00"},
      {day:"Freitag", time:"11:00–21:00"},
      {day:"Samstag", time:"Geschlossen"},
      {day:"Sonntag", time:"13:30–21:00"}
    ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://familykebabaalen.de/#mainPage" },

  // --- Added restaurants ---
  { id:"rosmarie", name:"ROSMARIE", cuisine:"Deutsch", phone:"07361 / 9164151", address:"Reichsstädter Straße 24, 73430 Aalen", location:"Aalen", restDay:"", info:"", keywords:"Aalen Deutsch Gesund Rosmarie", openingHours:[
    {day:"Montag", time:"08:00–16:00"},
    {day:"Dienstag", time:"08:00–16:00"},
    {day:"Mittwoch", time:"08:00–16:00"},
    {day:"Donnerstag", time:"08:00–16:00"},
    {day:"Freitag", time:"08:00–16:00"},
    {day:"Samstag", time:"08:00–14:00"},
    {day:"Sonntag", time:"09:00–14:00"}
  ], lunchType:"link", lunchURL:"https://rosmarie-aalen.de/wochenkarte/", menuType:"link", menuURL:"https://rosmarie-aalen.de/speisekarte/" },
  { id:"waldstubeeichenhof", name:"Eichenhof", cuisine:"Deutsch", phone:"07361 / 46688", address:"Stadionweg 1, 73430 Aalen", location:"Aalen", restDay:"Montag", info:"", keywords:"Aalen Deutsch Schwäbisch Eichenhof", openingHours:[
    {day:"Montag", time:"Geschlossen"},
    {day:"Dienstag", time:"11:30–23:30"},
    {day:"Mittwoch", time:"11:30–23:30"},
    {day:"Donnerstag", time:"11:30–23:30"},
    {day:"Freitag", time:"11:30–23:30"},
    {day:"Samstag", time:"11:30–23:30"},
    {day:"Sonntag", time:"11:30–23:30"}
  ], lunchType:"link", lunchURL:"https://www.waldstube-eichenhof.de/", menuType:"link", menuURL:"https://www.waldstube-eichenhof.de/" },
  { id:"break", name:"Break", cuisine:"Burger", phone:"07361 / 5265098", address:"Ulmer Straße 70, 73431 Aalen", location:"Aalen", restDay:"", info:"", keywords:"Aalen Burger Break 3reak", openingHours:[
    {day:"Montag", time:"11:00–23:00"},
    {day:"Dienstag", time:"11:00–23:00"},
    {day:"Mittwoch", time:"11:00–23:00"},
    {day:"Donnerstag", time:"11:00–23:00"},
    {day:"Freitag", time:"11:00–00:00"},
    {day:"Samstag", time:"11:00–00:00"},
    {day:"Sonntag", time:"11:00–22:00"}
  ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://www.3reak.de/index.php/menu" },
  { id:"keyfet", name:"Keyfet Döner", cuisine:"Döner/Pizza", extraCuisines:["Burger"], phone:"nicht vorhanden", callLabel:"--", address:"Bahnhofstraße 33-35, 73430 Aalen", location:"Aalen", restDay:"", info:"", keywords:"Aalen Burger Doener Döner Pizza Keyfet", openingHours:[
    {day:"Montag", time:"11:30–22:00"},
    {day:"Dienstag", time:"11:30–22:00"},
    {day:"Mittwoch", time:"11:30–22:00"},
    {day:"Donnerstag", time:"11:30–22:00"},
    {day:"Freitag", time:"11:30–23:00"},
    {day:"Samstag", time:"11:30–23:00"},
    {day:"Sonntag", time:"11:30–22:00"}
  ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://www.keyfet-franchise.de/services-1" },
  { id:"podium", name:"Podium", cuisine:"Deutsch", phone:"07361 / 889444", address:"Marktplatz 4, 73430 Aalen", location:"Aalen", restDay:"", info:"", keywords:"Aalen Podium Cafe Deutsch", openingHours:[
    {day:"Montag", time:"09:00–23:00"},
    {day:"Dienstag", time:"09:00–23:00"},
    {day:"Mittwoch", time:"08:30–23:00"},
    {day:"Donnerstag", time:"09:00–23:00"},
    {day:"Freitag", time:"09:00–01:00"},
    {day:"Samstag", time:"08:30–01:00"},
    {day:"Sonntag", time:"09:00–23:00"}
  ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://podiumaalen.de/speisen-und-getraenke/sp_sept2024/" },
  { id:"weissesroessle", name:"Weisses Rössle", cuisine:"Deutsch", phone:"07367 / 921390", address:"Ettenbergstraße 21, 73432 Aalen", location:"Aalen", restDay:"Mo/Di", info:"", keywords:"Aalen Deutsch Schwäbisch Rössle", openingHours:[
    {day:"Montag", time:"Geschlossen"},
    {day:"Dienstag", time:"Geschlossen"},
    {day:"Mittwoch", time:"11:00–14:00, 17:00–23:00"},
    {day:"Donnerstag", time:"11:00–14:00, 17:00–23:00"},
    {day:"Freitag", time:"11:00–14:00, 17:00–23:00"},
    {day:"Samstag", time:"11:00–14:00, 17:00–23:00"},
    {day:"Sonntag", time:"11:00–14:00, 17:00–23:00"}
  ], lunchType:"none", lunchURL:"", menuType:"link", menuURL:"https://www.weisses-roessle.de/" },
];

// --- Delivery sanity check (keeps delivery flag consistent) ---
const DELIVERY_ALWAYS = ["familykebab","gourmetexpress","rauchfang","riverkwai"];
for (const id of DELIVERY_ALWAYS) {
  const r = restaurants.find(x => x.id === id);
  if (r) r.delivery = true;
  else console.warn("[PW] Delivery restaurant missing:", id);
}


const weekdayDE = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
const todayName = () => weekdayDE[new Date().getDay()];

const elGrid = document.getElementById("grid");
const elSearch = document.getElementById("search");
const elOpenToday = document.getElementById("openToday");
const elOpenNow = document.getElementById("openNow");
const elCuisine = document.getElementById("cuisineFilter");
const elLocation = document.getElementById("locationFilter");
const elHasLunch = document.getElementById("hasLunch");
const elDelivery = document.getElementById("deliveryOnly");
const elCountOpenToday = document.getElementById("countOpenToday");
const elCountOpenNow = document.getElementById("countOpenNow");
const elCountHasLunch = document.getElementById("countHasLunch");
const elCountDelivery = document.getElementById("countDelivery");
const toast = document.getElementById("toast");

function resetAllFilters(){
  if(elSearch) elSearch.value = "";
  if(elOpenToday) elOpenToday.checked = false;
  if(elOpenNow) elOpenNow.checked = false;
  if(elHasLunch) elHasLunch.checked = false;
  if(elDelivery) elDelivery.checked = false;
  if(elCuisine) elCuisine.value = "";
  if(elLocation) elLocation.value = "";
  quickState.delivery = quickState.lunch = quickState.cuisine = quickState.location = false;
  render();
}

function syncFilterVisuals(){
  const setActive = (el) => {
    if(!el) return;
    const label = el.closest('label');
    if(!label) return;
    const active = (el.type === 'checkbox') ? !!el.checked : !!el.value;
    label.classList.toggle('is-active', active);
  };
  [elOpenToday, elOpenNow, elHasLunch, elDelivery, elCuisine, elLocation].forEach(setActive);
}


// Quickfilters derived from the search text (no extra UI row)
const quickState = { delivery:false, lunch:false, cuisine:false, location:false };

function applyQuickFiltersFromQuery(raw){
  const q = (raw||"").toLowerCase();
  const has = (needle) => q.includes(needle);

  // Lieferung
  const wantsDelivery = has("liefer");
  if(wantsDelivery){
    if(elDelivery && !elDelivery.checked){ elDelivery.checked = true; quickState.delivery = true; }
  } else {
    if(elDelivery && quickState.delivery && elDelivery.checked){ elDelivery.checked = false; }
    quickState.delivery = false;
  }

  // Mittagstisch
  const wantsLunch = has("mittag");
  if(wantsLunch){
    if(elHasLunch && !elHasLunch.checked){ elHasLunch.checked = true; quickState.lunch = true; }
  } else {
    if(elHasLunch && quickState.lunch && elHasLunch.checked){ elHasLunch.checked = false; }
    quickState.lunch = false;
  }

  // Italienisch
  const wantsItalian = has("ital");
  if(wantsItalian){
    if(elCuisine && !elCuisine.value){ elCuisine.value = "Italienisch"; quickState.cuisine = true; }
  } else {
    if(elCuisine && quickState.cuisine && elCuisine.value === "Italienisch"){ elCuisine.value = ""; }
    quickState.cuisine = false;
  }

  // Aalen
  const wantsAalen = has("aalen");
  if(wantsAalen){
    if(elLocation && !elLocation.value){ elLocation.value = "Aalen"; quickState.location = true; }
  } else {
    if(elLocation && quickState.location && elLocation.value === "Aalen"){ elLocation.value = ""; }
    quickState.location = false;
  }
}

function isDelivery(r){
  return r.delivery===true || r.cuisine==="Lieferung" || r.id==="gourmetexpress";
}

function isOpenTodayByRestDay(r){
  // "Heute geöffnet" soll nur über den Ruhetag entscheiden.
  // Unterstützt: "Montag", "Mo/Di", "Montag, Dienstag" usw.
  const rdRaw = (r.restDay||"").trim();
  if(!rdRaw) return true;

  const normalize = (s) => (s||"")
    .toLowerCase()
    .replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
    .replace(/\./g,"")
    .trim();

  const map = {
    mo:"Montag", montag:"Montag",
    di:"Dienstag", dienstag:"Dienstag",
    mi:"Mittwoch", mittwoch:"Mittwoch",
    do:"Donnerstag", donnerstag:"Donnerstag",
    fr:"Freitag", freitag:"Freitag",
    sa:"Samstag", samstag:"Samstag",
    so:"Sonntag", sonntag:"Sonntag",
  };

  const tokens = rdRaw.split(/\s*[,/;&]+\s*|\s+und\s+/i)
    .map(t => normalize(t))
    .filter(Boolean)
    .map(t => map[t] || map[t.slice(0,2)] || null)
    .filter(Boolean);

  // If today is contained in rest-day list => closed today
  return !tokens.includes(todayName());
}

function minutesFromHHMM(hhmm){
  const m = /^\s*(\d{1,2}):(\d{2})\s*$/.exec(hhmm||"");
  if(!m) return null;
  const hh = Math.max(0, Math.min(23, parseInt(m[1],10)));
  const mm = Math.max(0, Math.min(59, parseInt(m[2],10)));
  return hh*60+mm;
}

function parseTimeRanges(timeStr){
  const s = (timeStr||"").trim();
  if(!s || /^geschlossen$/i.test(s)) return [];
  // supports: "11:00–14:00, 17:00–23:00" (en dash or hyphen)
  return s.split(",")
    .map(p => p.trim())
    .map(p => {
      const m = /(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/.exec(p);
      if(!m) return null;
      const start = minutesFromHHMM(m[1]);
      const end = minutesFromHHMM(m[2]);
      if(start==null || end==null) return null;
      return {start, end};
    })
    .filter(Boolean);
}

function dayNameFor(dateObj){
  return weekdayDE[dateObj.getDay()];
}


function formatHHMMFromMinutes(mins){
  const m = ((mins%1440)+1440)%1440;
  const hh = String(Math.floor(m/60)).padStart(2,"0");
  const mm = String(m%60).padStart(2,"0");
  return `${hh}:${mm}`;
}

function getRangesForDay(r, dayName){
  const entry = (r.openingHours||[]).find(x => x.day === dayName);
  return entry ? parseTimeRanges(entry.time) : [];
}

/**
 * Returns:
 *  { open: boolean, nextType: "open"|"close"|null, nextMinutes: number|null, nextTime: string|null }
 * nextMinutes = minutes until next change (open/close)
 * nextTime = "HH:MM" time of that change
 */
function getOpenStatus(r){
  const now = new Date();
  const today = dayNameFor(now);
  const minutes = now.getHours()*60 + now.getMinutes();

  // Helper to iterate today's ranges and find if we're currently inside one.
  const todayRanges = getRangesForDay(r, today);

  // 1) Check if open due to yesterday crossing midnight
  const y = new Date(now);
  y.setDate(now.getDate()-1);
  const yesterday = dayNameFor(y);
  const yRanges = getRangesForDay(r, yesterday);
  for(const rng of yRanges){
    if(rng.end < rng.start){
      // Open after midnight until rng.end
      if(minutes < rng.end){
        const minsLeft = rng.end - minutes;
        return {
          open: true,
          nextType: "close",
          nextMinutes: minsLeft,
          nextTime: formatHHMMFromMinutes(rng.end)
        };
      }
    }
  }

  // 2) Check if open in today's ranges
  for(const rng of todayRanges){
    if(rng.end >= rng.start){
      if(minutes >= rng.start && minutes < rng.end){
        const minsLeft = rng.end - minutes;
        return {
          open: true,
          nextType: "close",
          nextMinutes: minsLeft,
          nextTime: formatHHMMFromMinutes(rng.end)
        };
      }
    } else {
      // Crosses midnight: open from start until 24:00 today AND after midnight handled above
      if(minutes >= rng.start){
        const minsLeft = (1440 - minutes) + rng.end;
        return {
          open: true,
          nextType: "close",
          nextMinutes: minsLeft,
          nextTime: formatHHMMFromMinutes(rng.end)
        };
      }
    }
  }

  // 3) Not open now -> find next opening time (today or future days)
  // First: later today
  const laterTodayStarts = todayRanges
    .map(rng => rng.start)
    .filter(start => start != null && minutes < start)
    .sort((a,b)=>a-b);

  if(laterTodayStarts.length){
    const start = laterTodayStarts[0];
    return {
      open: false,
      nextType: "open",
      nextMinutes: start - minutes,
      nextTime: formatHHMMFromMinutes(start)
    };
  }

  // Next days (up to 7)
  const order = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
  const todayIdx = order.indexOf(today);
  for(let offset=1; offset<=7; offset++){
    const day = order[(todayIdx + offset) % 7];
    const ranges = getRangesForDay(r, day);
    if(!ranges.length) continue;
    const starts = ranges.map(rng=>rng.start).filter(s=>s!=null).sort((a,b)=>a-b);
    if(!starts.length) continue;
    const start = starts[0];
    const minsUntil = (1440 - minutes) + (offset-1)*1440 + start;
    return {
      open: false,
      nextType: "open",
      nextMinutes: minsUntil,
      nextTime: formatHHMMFromMinutes(start)
    };
  }

  return { open:false, nextType:null, nextMinutes:null, nextTime:null };
}

function isOpenNow(r){
  return getOpenStatus(r).open === true;
}


function escapeHTML(s){ return (s||"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"); }
function digitsOnlyPhone(raw){ return (raw||"").replaceAll(" ","").replaceAll("/",""); }
function domainOf(url){ try { return new URL(url).hostname.replace(/^www\./,""); } catch { return ""; } }
function splitAddress(addr){
  if(!addr) return {street:"", city:""};
  const parts = addr.split(",");
  const street = (parts[0]||"").trim();
  const city = parts.slice(1).join(",").trim();
  return {street, city};
}

function locationLabel(loc){
  if(!loc) return "";
  if(loc==="Both") return "Aalen + Wasseralfingen";
  return loc.split(",").map(s=>s.trim()).filter(Boolean).join(" + ");
}

/* Toast */
let toastTimer=null;
function showToast(text, buttonText, onClick, ms=5200){
  if(!toast) return;
  toast.innerHTML = `<div class="toast__text">${escapeHTML(text)}</div>${buttonText?`<button class="toast__btn" id="toastBtn">${escapeHTML(buttonText)}</button>`:""}`;
  toast.classList.add("toast--show");
  const btn=document.getElementById("toastBtn");
  if(btn && onClick){ btn.onclick=()=>{ try{ onClick(); } finally{ hideToast(); } }; }
  clearTimeout(toastTimer);
  toastTimer=setTimeout(hideToast, ms);
}
function hideToast(){ if(!toast) return; toast.classList.remove("toast--show"); toast.innerHTML=""; }

/* Brand click = Startseite (Reset) */
document.querySelector(".brand")?.addEventListener("click", ()=>{
  if(elSearch) elSearch.value="";
  if(elOpenToday) elOpenToday.checked=false;
  if(elOpenNow) elOpenNow.checked=false;
  if(elHasLunch) elHasLunch.checked=false;
  if(elCuisine) elCuisine.value="";
  if(elLocation) elLocation.value="";
  if(elDelivery) elDelivery.checked=false;
  window.scrollTo({top:0, behavior:"smooth"});
  render();
});

/* Ort options */
const LOCATION_OPTIONS = ["", "Aalen", "Wasseralfingen"];

function initLocationFilter(){
  if(!elLocation) return;
  // Store base labels for count rendering
  if(elLocation.options[0]) elLocation.options[0].dataset.label = elLocation.options[0].textContent || "Alle";
  while(elLocation.options.length>1) elLocation.remove(1);
  LOCATION_OPTIONS.slice(1).forEach(o=>{
    const opt=document.createElement("option");
    opt.value=o; opt.textContent=o;
    opt.dataset.label = o;
    elLocation.appendChild(opt);
  });
}

function locationMatches(r, selected){
  if(!selected) return true;
  const loc=(r.location||"");
  if(!loc) return false;
  if(loc==="Both") return true;
  return loc.split(",").map(s=>s.trim()).includes(selected);
}

/* Cuisine options with special groups */
const CUISINE_OPTIONS = ["", "Asiatisch", "Bowls", "Burger", "Deutsch", "Döner/Pizza", "Griechisch", "Indisch", "Italienisch", "Kroatisch", "Sushi", "Thailändisch", "Vietnamesisch"];
function initCuisineFilter(){
  if(!elCuisine) return;
  // Store base labels for count rendering
  if(elCuisine.options[0]) elCuisine.options[0].dataset.label = elCuisine.options[0].textContent || "Alle";
  while(elCuisine.options.length>1) elCuisine.remove(1);
  CUISINE_OPTIONS.slice(1).forEach(c=>{
    const opt=document.createElement("option");
    opt.value=c; opt.textContent=c;
    opt.dataset.label = c;
    elCuisine.appendChild(opt);
  });
  // Falls ein alter, ungültiger Wert (z.B. "Lieferung") gesetzt war, zurücksetzen
  if(elCuisine.value && !CUISINE_OPTIONS.includes(elCuisine.value)) elCuisine.value="";

}

function cuisineMatches(r, selected){
  if(!selected) return true;
  // Ausnahme: Gourmet-Express soll im Küchenfilter immer erscheinen.
  if(r.id==="gourmetexpress") return true;
  const primary = (r.cuisine||"")===selected;
  const extra = Array.isArray(r.extraCuisines) && r.extraCuisines.includes(selected);
  return primary || extra;
}

function hasLunch(r){
  // Filter "Hat Mittagstisch": include Gourmet Express as requested
  if(r.id==="gourmetexpress") return true;
  return r.lunchType==="pdf" || r.lunchType==="link";
}

function render(){
  syncFilterVisuals();
  const q=(elSearch?.value||"").trim().toLowerCase();
  const onlyOpenToday=!!elOpenToday?.checked;
  const onlyOpenNow=!!elOpenNow?.checked;
  const cuisine=elCuisine?.value||"";
  const location=elLocation?.value||"";
  const filterLunch=!!elHasLunch?.checked;
  const onlyDelivery=!!elDelivery?.checked;

  // --- Base match helpers ---
  const textMatches = (r) => !q
    || r.name.toLowerCase().includes(q)
    || (r.info||"").toLowerCase().includes(q)
    || (r.cuisine||"").toLowerCase().includes(q)
    || (r.address||"").toLowerCase().includes(q);

  
  // Counts for filter chips (faceted / aufbauend):
  // Each counter is computed from the current result set with ALL active filters applied,
  // except the toggle itself.
  function baseForChip(exclude){
    return restaurants.filter(r=>{
      const openTodayOk = (exclude==="openToday") ? true : (!onlyOpenToday || isOpenTodayByRestDay(r));
      const openNowOk   = (exclude==="openNow")   ? true : (!onlyOpenNow   || isOpenNow(r));
      const lunchOk     = (exclude==="hasLunch")  ? true : (!filterLunch   || hasLunch(r));
      const deliveryOk  = (exclude==="delivery")  ? true : (!onlyDelivery  || isDelivery(r));
      const matchCuisine  = cuisineMatches(r, cuisine);
      const matchLocation = locationMatches(r, location);
      return textMatches(r) && openTodayOk && openNowOk && lunchOk && deliveryOk && matchCuisine && matchLocation;
    });
  }

  if(elCountOpenToday){
    const base = baseForChip("openToday");
    elCountOpenToday.textContent = String(base.filter(isOpenTodayByRestDay).length);
  }
  if(elCountOpenNow){
    const base = baseForChip("openNow");
    elCountOpenNow.textContent = String(base.filter(isOpenNow).length);
  }
  if(elCountHasLunch){
    const base = baseForChip("hasLunch");
    elCountHasLunch.textContent = String(base.filter(hasLunch).length);
  }
  if(elCountDelivery){
    const base = baseForChip("delivery");
    elCountDelivery.textContent = String(base.filter(isDelivery).length);
  }


  // --- Counters for dropdowns (Küche / Ort) ---
  // For Küche: apply all active filters EXCEPT the cuisine dropdown itself.
  const baseForCuisineCounts = restaurants.filter(r=>{
    const openTodayOk = !onlyOpenToday || isOpenTodayByRestDay(r);
    const openNowOk = !onlyOpenNow || isOpenNow(r);
    const matchLocation = locationMatches(r, location);
    const matchLunch = !filterLunch || hasLunch(r);
    const matchDelivery = !onlyDelivery || isDelivery(r);
    return textMatches(r) && openTodayOk && openNowOk && matchLocation && matchLunch && matchDelivery;
  });

  // For Ort: apply all active filters EXCEPT the location dropdown itself.
  const baseForLocationCounts = restaurants.filter(r=>{
    const openTodayOk = !onlyOpenToday || isOpenTodayByRestDay(r);
    const openNowOk = !onlyOpenNow || isOpenNow(r);
    const matchCuisine = cuisineMatches(r, cuisine);
    const matchLunch = !filterLunch || hasLunch(r);
    const matchDelivery = !onlyDelivery || isDelivery(r);
    return textMatches(r) && openTodayOk && openNowOk && matchCuisine && matchLunch && matchDelivery;
  });

  // Update cuisine option labels with counts
  if(elCuisine){
    const opts = Array.from(elCuisine.options);
    for(const opt of opts){
      const label = opt.dataset.label || opt.textContent || "";
      const val = opt.value || "";
      const count = val
        ? baseForCuisineCounts.filter(r=>cuisineMatches(r, val)).length
        : baseForCuisineCounts.length;
      opt.textContent = `${label} (${count})`;
    }
  }

  // Update location option labels with counts
  if(elLocation){
    const opts = Array.from(elLocation.options);
    for(const opt of opts){
      const label = opt.dataset.label || opt.textContent || "";
      const val = opt.value || "";
      const count = val
        ? baseForLocationCounts.filter(r=>locationMatches(r, val)).length
        : baseForLocationCounts.length;
      opt.textContent = `${label} (${count})`;
    }
  }

  const filtered = restaurants.filter(r=>{
    const openTodayOk = !onlyOpenToday || isOpenTodayByRestDay(r);
    const openNowOk = !onlyOpenNow || isOpenNow(r);
    const matchCuisine=cuisineMatches(r,cuisine);
    const matchLocation=locationMatches(r,location);
    const matchLunch=!filterLunch || hasLunch(r);
    const matchDelivery = !onlyDelivery || isDelivery(r);
    return textMatches(r) && openTodayOk && openNowOk && matchCuisine && matchLocation && matchLunch && matchDelivery;
  });

  // Sortierung: Geöffnete zuerst (A–Z), danach geschlossene (A–Z)
  // (Zuerst alphabetisch sortieren, dann nach Status aufteilen.)
  filtered.sort((a,b)=> a.name.localeCompare(b.name,"de"));

  const openList = [];
  const closedList = [];
  for(const r of filtered){
    (getOpenStatus(r).open ? openList : closedList).push(r);
  }

  // Ensure layout stays correct even when filter UI changes height.
  // (Kept intentionally simple now that the active-count badge is removed.)
  try{
    if(!document.body.classList.contains('ios-scroll') && typeof window.__pwSetTopbarH === 'function'){
      requestAnimationFrame(() => window.__pwSetTopbarH());
    }
  }catch(_e){}

  if(filtered.length===0){
    elGrid.innerHTML = `
      <div class="empty" role="status" aria-live="polite">
        <div class="empty__title">Keine Treffer</div>
        <div class="empty__text">Probier eine andere Suche oder setze die Filter zurück.</div>
        <button class="btn btn--ghost btn--tiny empty__btn" type="button" id="emptyReset">Filter zurücksetzen</button>
      </div>`;
    const btn = document.getElementById("emptyReset");
    btn?.addEventListener("click", resetAllFilters);
    return;
  }

  // Render: Überschriften + offene Restaurants zuerst, geschlossene ganz unten
  const parts = [];
  if(openList.length){
    parts.push(`<div class="grid__heading" role="heading" aria-level="2">Derzeit geöffnet</div>`);
    parts.push(...openList.map(r=>tileHTML(r)));
  }
  if(closedList.length){
    parts.push(`<div class="grid__heading" role="heading" aria-level="2">Derzeit geschlossen</div>`);
    parts.push(...closedList.map(r=>tileHTML(r)));
  }
  elGrid.innerHTML = parts.join("");

  document.querySelectorAll("[data-open]").forEach(tile=>{
    tile.addEventListener("click",(e)=>{
      if(e.target.closest("[data-action]")) return;
      openModal(tile.dataset.open);
    });
  });
}

function tileHTML(r){
  const status = getOpenStatus(r);
  const open = status.open;
  const pillOpen = open
    ? `<span class="pill pill--open" data-status-pill>Geöffnet</span>`
    : `<span class="pill pill--closed" data-status-pill>Geschlossen</span>`;
  const nextLine = "";
  const restPill = `<span class="pill pill--restday">Ruhetag: ${escapeHTML(r.restDay||"—")}</span>`;
  const hoursTile = Array.isArray(r.openingHours) && r.openingHours.length
    ? (() => {
        const order = { "Montag":1, "Dienstag":2, "Mittwoch":3, "Donnerstag":4, "Freitag":5, "Samstag":6, "Sonntag":7 };
        const oh = [...r.openingHours].sort((a,b)=> (order[(a.day||"").trim()]||99) - (order[(b.day||"").trim()]||99));
        const stacked = true;
        return `<div class="tile__hours ${stacked ? "tile__hours--stacked" : ""}" aria-label="Öffnungszeiten">
          <div class="tile__hours-title">Öffnungszeiten</div>
          <div class="tile__hours-grid">
            ${oh.map(o=>{
              const day = (o.day||"").trim();
              const time = (o.time||"").trim();
              const closed = /geschlossen/i.test(time);
              const isToday = day === todayName();
              return `<div class="tile__hours-item ${closed?"is-closed":""} ${isToday?"is-today":""}"><span class="tile__hours-day">${escapeHTML(day)}</span><span class="tile__hours-time">${escapeHTML(time)}</span></div>`;
            }).join("")}
          </div>
        </div>`;
      })()
    : "";
  const pill = `<div class="pillcol">${pillOpen}${restPill}</div>`;
  const infoLine=r.info?`<div class="tile__info">${escapeHTML(r.info)}</div>`:`<div class="tile__info"> </div>`;
  const cuisineLine = r.cuisine ? `<div class="tile__cuisine">${escapeHTML(r.cuisine)}</div>` : "";

  return `<article class="tile ${open?"":"tile--closed"}" data-open="${r.id}">
    <div class="tile__top">
      <div>
        <div class="tile__headrow">
          <div class="tile__name">${r.name}</div>
        </div>
        ${cuisineLine}
        ${infoLine}
      </div>
      ${pill}
    </div>
    <div class="tile__meta">
      <div>
        <div>☎ ${escapeHTML(r.phone)}</div>
        ${(()=>{ const a=splitAddress(r.address); return a.street?`<div>⌂ ${escapeHTML(a.street)}</div>${a.city?`<div>${escapeHTML(a.city)}</div>`:""}`:""; })()}
      </div>
      ${hoursTile}
    </div>
    ${buildActions(r)}
  </article>`;
}

function actionLink(label, href, icon, disabled=false, attrs="", extraClass=""){
  if(disabled || !href){
    return `<span data-action="disabled" class="action action--disabled ${extraClass}">${icon} ${label}</span>`;
  }
  return `<a data-action="link" class="action ${extraClass}" href="${href}" ${attrs}>${icon} ${label}</a>`;
}

function buildActions(r){
  const tel=digitsOnlyPhone(r.phone);
  const callLabel = r.callLabel || "Anrufen";
  const call = actionLink(callLabel, tel ? `tel:${tel}` : "", "☎", !tel, "", "action--secondary");

  // These have no PDFs yet -> keep visible but disabled
  const forceDisabled = (false);

  // Remove lunch button entirely for La Bussola and Niyo
  const hideLunch = (r.id === "labussola" || r.id === "niyo" || r.id === "anh" || r.id === "soulbowl" || r.id === "dafernando" || r.id === "burgeria" || r.id === "koenigkebab" || r.id === "lepalme" || r.id === "sangam" || r.id === "riverkwai" || r.id === "rambazamba" || r.id === "marmaris" || r.id === "duran" || r.id === "litluis" || r.id === "kyoto" || r.id === "losteria" || r.id === "rauchfang" || r.id === "larustica");

  const lunchHref = (r.lunchType==="pdf"||r.lunchType==="link") ? r.lunchURL : "";
  const menuHref  = (r.menuType==="pdf"||r.menuType==="link") ? r.menuURL  : "";

  const lunch = (!hideLunch && !!lunchHref) ? actionLink("Mittagstisch", lunchHref, "🥗", forceDisabled || !lunchHref, 'target="_blank" rel="noopener"', "action--secondary") : "";
  // Menu should be neutral (same visual weight as "Anrufen")
  const menu  = actionLink("Speisekarte",  menuHref,  "📋", forceDisabled || !menuHref,  'target="_blank" rel="noopener"', "action--secondary");

  return `<div class="tile__actions">${call}${lunch}${menu}</div>`;
}

/* Modal */
const modal=document.getElementById("modal");
const mTitle=document.getElementById("mTitle");
const mMeta=document.getElementById("mMeta");
const mPills=document.getElementById("mPills");
const mContact=document.getElementById("mContact");
const mLunch=document.getElementById("mLunch");
const mMenu=document.getElementById("mMenu");
const lunchCard=document.getElementById("lunchCard");

modal?.addEventListener("close", ()=>{ currentModalId = null; });


function openModal(id){
  currentModalId = id;
  const r=restaurants.find(x=>x.id===id);
  if(!r) return;

  const open=isOpenNow(r);
  mTitle.textContent=r.name;
  mMeta.textContent=open?"Geöffnet":`Geschlossen (Ruhetag: ${r.restDay||"—"})`;
  mPills.innerHTML=[
    `<span class="pill ${open?"pill--open":"pill--closed"}">${open?"Geöffnet":"Geschlossen"}</span>`,
    r.cuisine?`<span class="pill pill--neutral">${escapeHTML(r.cuisine)}</span>`:"",
    `<span class="pill pill--neutral">Ruhetag: ${r.restDay||"—"}</span>`,
    r.info?`<span class="pill pill--neutral">${escapeHTML(r.info)}</span>`:""
  ].filter(Boolean).join("");

  const tel=digitsOnlyPhone(r.phone);
  const phoneHTML = tel
    ? `<a href="tel:${tel}">${escapeHTML(r.phone)}</a>`
    : `<span>${escapeHTML(r.phone || "--")}</span>`;
  mContact.innerHTML = `
    <div><b>Telefon:</b> ${phoneHTML}</div>
    
    ${r.address?(()=>{const a=splitAddress(r.address); const txt = a.city?`⌂ ${escapeHTML(a.street)}<br>${escapeHTML(a.city)}`:`⌂ ${escapeHTML(a.street)}`; return `<div style="margin-top:8px"><b>Adresse:</b> <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r.address)}" target="_blank" rel="noopener">${txt}</a></div>`;})():""}
    <div class="smallhint">Tipp: Safari → Teilen → „Zum Dock hinzufügen“ (wie eine App).</div>
  `;

  // Lunch card hidden for La Bussola and Niyo
  if(r.id === "labussola" || r.id === "niyo" || r.id === "anh" || r.id === "dafernando" || r.id === "burgeria" || r.id === "koenigkebab"){
    lunchCard.style.display="none";
  } else {
    lunchCard.style.display="";
    if(r.lunchType==="pdf" && r.lunchURL){
      mLunch.innerHTML = `<div class="embed embed--loading"><div class="embed__skeleton skeleton"></div><iframe src="${r.lunchURL}" loading="lazy"></iframe></div>
        <div class="smallhint"><a href="${r.lunchURL}" target="_blank" rel="noopener">Mittagstisch in neuem Tab öffnen</a></div>`;
    } else if(r.lunchType==="link" && r.lunchURL){
      mLunch.innerHTML = `<a href="${r.lunchURL}" target="_blank" rel="noopener">Mittagstisch</a>
        <div class="smallhint">${escapeHTML(domainOf(r.lunchURL))}</div>`;
    } else {
      lunchCard.style.display="none";
    }
  }

  if(r.menuType==="pdf" && r.menuURL){
    mMenu.innerHTML = `<div class="embed embed--loading"><div class="embed__skeleton skeleton"></div><iframe src="${r.menuURL}" loading="lazy"></iframe></div>
      <div class="smallhint"><a href="${r.menuURL}" target="_blank" rel="noopener">Speisekarte in neuem Tab öffnen</a></div>`;
  } else if(r.menuType==="link" && r.menuURL){
    mMenu.innerHTML = `<a href="${r.menuURL}" target="_blank" rel="noopener">Speisekarte</a>
      <div class="smallhint">${escapeHTML(domainOf(r.menuURL))}</div>`;
  } else {
    mMenu.innerHTML = `<span>Wird nachgereicht.</span>`;
  }

  // Loading states: remove skeleton overlay when iframes are ready
  try{
    modal.querySelectorAll('.embed.embed--loading iframe').forEach(ifr=>{
      const wrap = ifr.closest('.embed');
      if(!wrap) return;
      const done = ()=> wrap.classList.remove('embed--loading');
      ifr.addEventListener('load', done, { once:true });
      // safety: if browser doesn't fire load for cached PDFs
      setTimeout(done, 1400);
    });
  }catch(_e){}

  modal.showModal();
}

/* Events */
elSearch?.addEventListener("input", ()=>{
  applyQuickFiltersFromQuery(elSearch.value);
  render();
});
elOpenToday?.addEventListener("change", render);
elOpenNow?.addEventListener("change", render);
elCuisine?.addEventListener("change", ()=>{ quickState.cuisine = false; render(); });
elLocation?.addEventListener("change", ()=>{ quickState.location = false; render(); });
elHasLunch?.addEventListener("change", ()=>{ quickState.lunch = false; render(); });
elDelivery?.addEventListener("change", ()=>{ quickState.delivery = false; render(); });

// Reset is available via the empty-state button only

initCuisineFilter();
  initLocationFilter();

/* Live Status Update: "Geöffnet/Geschlossen" + "Schließt in … / Öffnet um …" */
let currentModalId = null;

function statusSubText(st){
  if(st.nextType === "close" && typeof st.nextMinutes === "number" && st.nextTime){
    const m = Math.max(0, Math.round(st.nextMinutes));
    return `Schließt in ${m} Min (um ${st.nextTime})`;
  }
  if(st.nextType === "open" && st.nextTime){
    return `Öffnet um ${st.nextTime}`;
  }
  return "";
}

function updateVisibleStatuses(){
  // Update visible tiles without rebuilding the whole list (keeps scroll stable).
  document.querySelectorAll(".tile[data-open]").forEach(tile=>{
    const id = tile.dataset.open;
    const r = restaurants.find(x=>x.id===id);
    if(!r) return;
    const st = getOpenStatus(r);
    const pill = tile.querySelector("[data-status-pill]");
    const sub  = tile.querySelector("[data-status-sub]");
    if(pill){
      pill.textContent = st.open ? "Geöffnet" : "Geschlossen";
      pill.classList.toggle("pill--open", !!st.open);
      pill.classList.toggle("pill--closed", !st.open);
    }
    if(sub){
      sub.textContent = statusSubText(st);
    }
    tile.classList.toggle("tile--closed", !st.open);
  });

  // Keep chip counter "Jetzt geöffnet" current (without rerender).
  if(elCountOpenNow){
    const q=(elSearch?.value||"").trim().toLowerCase();
    const cuisine=elCuisine?.value||"";
    const location=elLocation?.value||"";
    const textMatches = (r) => !q
      || r.name.toLowerCase().includes(q)
      || (r.info||"").toLowerCase().includes(q)
      || (r.cuisine||"").toLowerCase().includes(q)
      || (r.address||"").toLowerCase().includes(q);
    const baseForCounts = restaurants.filter(r=>{
      const openTodayOk = !onlyOpenToday || isOpenTodayByRestDay(r);
      const lunchOk = !filterLunch || hasLunch(r);
      const deliveryOk = !onlyDelivery || isDelivery(r);
      return textMatches(r) && cuisineMatches(r,cuisine) && locationMatches(r,location) && openTodayOk && lunchOk && deliveryOk;
    });
    elCountOpenNow.textContent = String(baseForCounts.filter(isOpenNow).length);
  }

  // Update modal status if open
  if(modal && modal.open && currentModalId){
    const r = restaurants.find(x=>x.id===currentModalId);
    if(r){
      const st = getOpenStatus(r);
      const extra = statusSubText(st);
      mMeta.textContent = st.open ? `Geöffnet${extra?` — ${extra}`:""}` : `Geschlossen${extra?` — ${extra}`:""} (Ruhetag: ${r.restDay||"—"})`;
      const pillEl = mPills?.querySelector(".pill--open, .pill--closed");
      if(pillEl){
        pillEl.textContent = st.open ? "Geöffnet" : "Geschlossen";
        pillEl.classList.toggle("pill--open", !!st.open);
        pillEl.classList.toggle("pill--closed", !st.open);
      }
    }
  }
}

function skeletonGrid(count=7){
  if(!elGrid) return;
  const tile = () => `
    <article class="tile tile--skeleton">
      <div class="sk-stack">
        <div class="sk-row"><div class="sk-line big skeleton sk-w-70"></div></div>
        <div class="sk-row"><div class="sk-line skeleton sk-w-40"></div></div>
        <div class="sk-row"><div class="sk-line skeleton sk-w-90"></div></div>
        <div class="sk-row"><div class="sk-line skeleton sk-w-60"></div></div>
      </div>
    </article>`;
  elGrid.innerHTML = Array.from({length:count}, tile).join('');
}

let __firstPaint = true;
function firstRenderWithSkeleton(){
  if(!__firstPaint) return render();
  __firstPaint = false;
  skeletonGrid(7);
  setTimeout(render, 140);
}

firstRenderWithSkeleton();

/* First-run hint */
const HINT_KEY="kks_dock_hint_v1";
if(!localStorage.getItem(HINT_KEY)){
  localStorage.setItem(HINT_KEY,"1");
  showToast("Tipp: Safari → Teilen → „Zum Dock hinzufügen“ (wie eine App).","Ok",null,8000);
}

/* Back to top */
const toTop=document.getElementById("toTop");
function updateToTop(){
  if(!toTop) return;
  const y=window.scrollY||document.documentElement.scrollTop||0;
  // show after ~1-2 screen heights
  const threshold = Math.max(520, Math.round(window.innerHeight * 1.4));
  if(y>threshold) toTop.classList.add("toTop--show");
  else toTop.classList.remove("toTop--show");
}
toTop?.addEventListener("click",()=>window.scrollTo({top:0, behavior:"smooth"}));
window.addEventListener("scroll", updateToTop, {passive:true});
updateToTop();

/* PWA update notice */
if("serviceWorker" in navigator){
  window.addEventListener("load", async ()=>{
    try{
      const reg=await navigator.serviceWorker.register("sw.js");
      reg.addEventListener("updatefound", ()=>{
        const sw=reg.installing;
        if(!sw) return;
        sw.addEventListener("statechange", ()=>{
          if(sw.state==="installed" && navigator.serviceWorker.controller){
            showToast("Neue Version verfügbar.","Neu laden",()=>window.location.reload(),12000);
          }
        });
      });
    }catch(_){}
  });
}



// Mobile (iPhone/Android): Topbar should scroll away (not fixed/sticky)
(function(){
  try{
    const ua = navigator.userAgent || '';
    const isIPhone = /iPhone|iPod/i.test(ua);
    const isAndroidPhone = /Android/i.test(ua) && /Mobile/i.test(ua);
    if(isIPhone){
      document.body.classList.add('ios-scroll');
      document.documentElement.style.setProperty('--topbar-h','0px');
    }
    if(isAndroidPhone){
      document.body.classList.add('android-scroll');
      document.documentElement.style.setProperty('--topbar-h','0px');
    }
  }catch(_e){}
})();

/* --- Sticky/Fixed Topbar spacer (Safari/iOS reliable) --- */
(function(){
  if(document.body.classList.contains('ios-scroll')) return;
  const topbar = document.querySelector(".topbar");
  if(!topbar) return;
  const setH = () => {
    // Use offsetHeight so it includes safe-area padding
    document.documentElement.style.setProperty("--topbar-h", topbar.offsetHeight + "px");
  };

  // Expose helper so we can re-sync spacing immediately when header content toggles
  // (e.g. when "Filter zurücksetzen" is shown/hidden in browsers without ResizeObserver).
  try{ window.__pwSetTopbarH = setH; }catch(_e){}
  setH();
  window.addEventListener("resize", () => requestAnimationFrame(setH));
  window.addEventListener("orientationchange", () => setTimeout(setH, 250));

  // Keep spacing correct when header content changes (e.g., "Filter zurücksetzen" appears)
  try{
    if('ResizeObserver' in window){
      const ro = new ResizeObserver(() => requestAnimationFrame(setH));
      ro.observe(topbar);
    }
  }catch(_e){}
})();
