/* Label inspector: made-up packs, their mistakes, the rule book and the phone-call questions.
   f and b are the rows on the front and back: [kind, text, note, small tag].
   bad = [row that changes, what it becomes (null = left out), name of the mistake, reason, source]. */
window.LABELS = {
  src: {
    gs1: ["GS1: does the barcode prefix show the country of origin?","https://support.gs1.org/support/solutions/articles/43000734188-does-the-gs1-prefix-first-3-digits-of-the-ean-13-barcode-number-show-the-country-of-origin-"],
    barcol: ["GS1 UK: what colour should a barcode be","https://gs1uk.org/knowledge-hub/barcodes/what-colour-should-a-barcode-be"],
    quiet: ["GS1 UK: what is a quiet zone","https://www.gs1uk.org/knowledge-hub/barcodes/what-is-a-quiet-zone"],
    fssai: ["FSSAI: Labelling and Display Regulations compendium, 4 December 2026","https://www.fssai.gov.in/docs/food-law/regulations/Comp_Labelling_Display_Version_IX_04_12_2026.pdf"],
    lm: ["Legal Metrology (Packaged Commodities) Rules 2011, amended to February 2026 (Khaitan & Co copy)","https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf"],
    net: ["US 21 CFR 101.7: net quantity of contents (Cornell LII)","https://www.law.cornell.edu/cfr/text/21/101.7"],
    ing: ["US 21 CFR 101.4: naming and ordering ingredients (Cornell LII)","https://www.law.cornell.edu/cfr/text/21/101.4"],
    alg: ["FDA: food allergies, read the label","https://www.fda.gov/consumers/consumer-updates/have-food-allergies-read-label"],
    uk: ["GOV.UK: packaging and labelling of food","https://www.gov.uk/government/publications/packaging-and-labelling/packaging-and-labelling"],
    ukdate: ["GOV.UK: giving food information to consumers","https://www.gov.uk/guidance/food-labelling-giving-food-information-to-consumers"],
    emark: ["GOV.UK: packaged goods weights and measures","https://www.gov.uk/guidance/packaged-goods-weights-and-measures-regulations"],
    ric: ["ANSI: what resin codes mean","https://blog.ansi.org/ansi/resin-identification-codes-rics-astm-d7611/"],
    pao: ["HPRA Ireland: cosmetic product labelling","https://www.hpra.ie/regulation/cosmetics/labelling-and-claims/cosmetic-products-labelling"],
    barrier: ["Packaging Gateway: choosing barrier packaging","https://www.packaging-gateway.com/features/how-to-choose-the-right-barrier-packaging/"],
    print: ["Refine Packaging: choosing a printing method","https://refinepackaging.com/?p=6169"],
    grav: ["EcoPackables: digital and gravure pouches compared","https://www.ecopackables.com/blogs/news/pouches-digital-vs-gravure-printing"],
    finish: ["Packaging Digest: choosing a carton finish","https://www.packagingdigest.com/packaging-design/how-to-choose-the-right-finish-for-your-carton"],
    rigid: ["PackMojo: rigid box or folding carton","https://packmojo.com/blog/rigid-box-vs-folding-carton/"],
    bleed: ["3M: packaging dieline requirements (PDF)","https://multimedia.3m.com/mws/media/2619412O/global-packaging-dieline-requirements.pdf"],
    gloss: ["University of Wisconsin: print glossary","https://kb.wisc.edu/doitprint/glossary.php"],
    pms: ["Fujifilm: Pantone and CMYK compared","https://print-us.fujifilm.com/news-updates/pantone-vs-cmyk/"],
    de: ["Konica Minolta: what is ΔE","https://sensing.konicaminolta.eu/mi-en/colourblogtop/colour-blog/whatisdeltae"],
    corr: ["Fibre Box Association: what is corrugated","https://www.fibrebox.org/what-is-corrugated"],
    xr: ["X-Rite: colour consistency on packs","https://www.xrite.com/blog/cpg-color-accuracy-consistency"],
    srch: ["Attention, Perception, & Psychophysics (2024): colour and form in search","https://link.springer.com/article/10.3758/s13414-024-02899-2"],
    firm: ["US 21 CFR 101.5: name and place of business (Cornell LII)","https://www.law.cornell.edu/cfr/text/21/101.5"],
    algq: ["FDA: food allergen questions and answers, edition 5 (PDF)","https://www.fda.gov/media/117410/download"],
    ukalg: ["GOV.UK: food allergen labelling technical guidance","https://www.gov.uk/government/publications/food-allergen-labelling-and-information-requirements-technical-guidance/food-allergen-labelling-and-information-requirements-technical-guidance"],
    eu: ["EU Regulation 1169/2011, text of 1 April 2025 (EUR-Lex)","https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02011R1169-20250401"]
  },
  rules: {
    "in": [
      "Green dot inside a green square, on the front near the name.",
      "Weight at least 2.5 mm tall on a 100 to 500 cm² front, with clear space round it.",
      "Price says it includes all taxes.",
      "A made-on or packed date and a use-by date. Best before isn’t enough.",
      "“Contains” for allergens in the recipe. “May contain” is for traces.",
      "Address, phone, email and fssai number. Imports add the country.",
      "Barcode: dark bars on white, clear space both sides.",
      "Read every word. Typos count."
    ],
    "us": [
      "Net weight sits at the bottom of the front, starts “Net Wt” and doesn’t boast.",
      "Ingredients run heaviest first, each by its common name.",
      "All nine major allergens named, sesame too, and which tree nut.",
      "Company name, city, state, ZIP. “Distributed by” if someone else made it.",
      "Barcode: dark bars on white, clear space both sides.",
      "Read every word. Typos count."
    ],
    "uk": [
      "Allergens stand out inside the ingredient list, with no second “Contains” box.",
      "Food name and weight seen together.",
      "A percentage for any ingredient in the product’s name.",
      "“Use by” if it could turn unsafe, “best before” if it only goes stale. One is needed.",
      "A postal address, in the UK for food sold in Great Britain.",
      "A small x at least 1.2 mm tall.",
      "Barcode: dark bars on white, clear space both sides.",
      "Read every word. Typos count."
    ]
  },
  packs: {
    in: [
      { n: "ZUBBO", c: "#fde047", c2: "#ff8a1f", pic: "chilli", of: "Masala puffs, 250 cm² front",
        f: [["name","ZUBBO"],["food","Masala corn puffs"],["veg","","Green dot, green square, on the front. Correct."],["net","Net quantity 60 g","","2.5 mm tall"]],
        b: [["txt","Ingredients: corn grits (62%), palm oil, spice mix, milk solids, salt."],["box","Contains: Milk"],["mrp","MRP ₹20.00 (incl. of all taxes)  ₹0.33 per g"],["txt","MFD: DEC 2026   USE BY: MAY 2027"],["txt","Zubbo Foods, Plot 9, Indore 452001. Customer care: 1800 000 000, care@zubbo.example"],["txt","fssai Lic. No. 10000000000000"],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["f3",["net","Net quantity 60 g","","1 mm tall"],"Weight too small","A front between 100 and 500 cm² needs numerals at least 2.5 mm tall. These are 1 mm.","lm"],
          ["b2",["mrp","MRP ₹20.00   ₹0.33 per g"],"Price wording incomplete","It has to say the price includes all taxes. “MRP ₹20.00” alone doesn’t.","lm"],
          ["b6",["bar","","","tight"],"Barcode can’t breathe","The bars run into the frame. Scanners need blank space at each side to see where the code starts.","quiet"],
          ["f2",null,"Veg mark missing","A vegetarian food needs the green dot in a green square on the front, near the name.","fssai"],
          ["f1",["food","Masala corn pufs"],"Spelling mistake","“Pufs”. Nobody checks the big words, because everybody assumes somebody else did.",""]
        ] },
      { n: "KROTI", c: "#fdba74", c2: "#e8322f", pic: "cookie", of: "Almond cookies, 180 cm² front",
        f: [["name","KROTI"],["food","Almond butter cookies"],["veg","","Green dot, green square, on the front. Correct."],["net","Net quantity 150 g","","3 mm tall"]],
        b: [["txt","Ingredients: wheat flour, butter (22%), sugar, almonds (12%), salt."],["box","Contains: wheat, milk, almonds"],["mrp","MRP ₹90.00 (incl. of all taxes)  ₹0.60 per g"],["txt","Packed: DEC 2026   USE BY: APR 2027"],["txt","Kroti Bakers, 14 Mill Road, Ludhiana 141001. fssai Lic. No. 10000000000000"],["txt","Complaints: Kroti Bakers, 1800 000 000, care@kroti.example"],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["f2",["veg0","","A dot with no square."],"Veg mark drawn wrong","The green dot needs its green square. A dot on its own isn’t the mark.","fssai"],
          ["b1",["box","May contain: wheat, milk, almonds"],"“May contain” for real ingredients","They’re in the recipe, so it must start with “Contains”. “May contain” is only for traces.","fssai"],
          ["b3",["txt","Packed: DEC 2026. Best before 4 months from packing."],"No use-by date","“Best before” is an optional extra in India. It can’t replace the use-by or expiry date.","fssai"],
          ["b5",null,"No customer care contact","A pack must give a name, address, phone and email for complaints.","lm"],
          ["f1",["food","Almond buttter cookies"],"Spelling mistake","Three Ts in butter. Read big words letter by letter, backwards if it helps.",""]
        ] },
      { n: "DAPPU", c: "#fb7185", c2: "#fde047", pic: "garlic", of: "Imported chilli sauce, 140 cm² front",
        f: [["name","DAPPU"],["food","Red chilli sauce"],["veg","","Green dot, green square, on the front. Correct."],["net","Net quantity 200 g"]],
        b: [["txt","Ingredients: red chilli (48%), water, sugar, vinegar, salt, garlic."],["mrp","MRP ₹240.00 (incl. of all taxes)  ₹1.20 per g"],["txt","MFD: OCT 2026   USE BY: OCT 2027"],["txt","Imported by Dappu India, 5 Dock Road, Mumbai 400001. Customer care: 1800 000 000, care@dappu.example"],["txt","Country of origin: Thailand"],["txt","fssai logo, Lic. No. 10000000000000"],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["f3",["netx","HOT!  Net 200 g  HOT!"],"Words crowding the weight","Keep blank space around the quantity. Those “HOT!” bursts sit right against it.","lm"],
          ["b6",["bar","","","red"],"Red bars don’t scan","Shop scanners shine red light, so red bars vanish against white.","barcol"],
          ["b4",null,"Country of origin missing","An imported pack must name the country it was made in.","lm"],
          ["b5",null,"Licence number missing","Imported food carries the importer’s licence number and the FSSAI logo.","fssai"],
          ["f1",["food","Red chilli suace"],"Spelling mistake","“Suace”. Swapped letters are the hardest typo to see, because your brain fixes them for you.",""]
        ] }
    ],
    us: [
      { n: "WOTTLE", c: "#bef264", c2: "#fff3d6", pic: "nut", of: "Almond granola, 40 sq in front",
        f: [["name","WOTTLE"],["food","Honey almond granola"],["net","Net Wt 12 oz (340 g)"]],
        b: [["txt","Ingredients: rolled oats, almonds, honey, sunflower oil, salt."],["txt","Contains: Almonds"],["txt","Keep in a cool, dry place."],["txt","Distributed by Wottle Foods, 12 Pine St, Denver, CO 80202"],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["top",null,"Net weight in the wrong place","It belongs in the bottom 30% of the front. This one’s at the very top.","net"],
          ["b0",["txt","Ingredients: salt, sunflower oil, honey, almonds, rolled oats."],"Ingredients in the wrong order","Heaviest first. Nobody makes granola that’s mostly salt.","ing"],
          ["b4",["bar","","","tight"],"Barcode can’t breathe","The bars run into the frame. Scanners need blank space at each side to see where the code starts.","quiet"],
          ["b3",null,"No company name or address","The pack has to name the maker, packer or distributor, with city, state and ZIP.","firm"],
          ["f1",["food","Honey almond granloa"],"Spelling mistake","“Granloa”. Spellcheck doesn’t run on outlined type.",""]
        ] },
      { n: "SNURF", c: "#7dd3fc", c2: "#ffffff", pic: "cookie", of: "Tahini crackers, 40 sq in front",
        f: [["name","SNURF"],["food","Tahini crackers"],["net","Net Wt 8 oz (227 g)"]],
        b: [["txt","Ingredients: enriched wheat flour, tahini, olive oil, sea salt."],["txt","Contains: Wheat, Sesame"],["txt","Baked by a partner bakery. Distributed by Snurf Foods, Austin, TX 78701"],["txt","Store in a dry place."],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["f2",["net","8 oz (227 g)"],"“Net weight” left out","A weight needs the words “Net Wt” beside it. Otherwise 8 oz could be fluid ounces.","net"],
          ["b1",["txt","Contains: Wheat"],"Sesame not declared","Tahini is ground sesame, and sesame is one of the nine major allergens.","alg"],
          ["b2",["txt","Baked by a partner bakery. Snurf Foods, Austin, TX 78701"],"Doesn’t say who did what","Snurf didn’t bake these, so its name needs “Distributed by” or “Manufactured for” in front.","firm"],
          ["b4",["bar","","","rev"],"Barcode in reverse","White bars on a dark panel can’t be read. Scanners want dark on light.","barcol"],
          ["f1",["food","Tahini crakers"],"Spelling mistake","A C went missing. It’s always the word in the biggest type.",""]
        ] },
      { n: "BLORPO", c: "#c4b5fd", c2: "#fde047", pic: "nut", of: "Trail mix, 60 sq in front",
        f: [["name","BLORPO"],["food","Fruit and nut trail mix"],["net","Net Wt 16 oz (454 g)"]],
        b: [["txt","Ingredients: raisins, peanuts, almonds, sunflower seeds, cane sugar, salt."],["txt","Contains: Peanuts, Almonds"],["txt","Distributed by Blorpo Inc., 20 Elm St, Boise, ID 83702"],["txt","Reseal after opening."],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["f2",["net","Net Wt GIANT 16 oz (454 g)"],"Showing off in the net weight","The amount can’t carry words that make it sound bigger.","net"],
          ["b0",["txt","Ingredients: raisins, peanuts, almonds, vegetable matter, sweetener, salt."],"Vague ingredient names","Each ingredient needs its own common name. “Vegetable matter” could be anything.","ing"],
          ["b1",["txt","Contains: Peanuts, Tree nuts"],"Tree nut not named","FDA wants the type of nut, so this should say almonds.","algq"],
          ["b4",["bar","","","burst"],"Something in the quiet space","That sale burst covers the blank space beside the bars. Nothing prints there.","quiet"],
          ["f1",["food","Friut and nut trail mix"],"Spelling mistake","“Friut”. You read the shape of a word, not the letters.",""]
        ] }
    ],
    uk: [
      { n: "NOMPA", c: "#f9a8d4", c2: "#ffffff", pic: "berry", of: "Strawberry oat bars, 120 cm² side",
        f: [["name","NOMPA"],["food","Strawberry oat bars"],["txt","Source of fibre"],["net","160 g"]],
        b: [["html","Ingredients: <b>OATS</b> (48%), golden syrup, butter (<b>MILK</b>), dried strawberries (9%), salt."],["txt","Best before: 30 June 2027"],["txt","Store in a cool, dry place."],["txt","Nompa Foods, 6 Orchard Lane, Leeds LS1 0AA"],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["b0",["txt","Ingredients: oats (48%), golden syrup, butter (milk), dried strawberries (9%), salt."],"Allergens don’t stand out","Oats and milk must look different from the other words, usually in bold.","ukalg"],
          ["back",["txt","Net quantity 160 g"],"Weight hidden on the back","Name and net quantity must be seen at the same time. Here you’d turn the pack over.","ukdate"],
          ["b3",["txt","Made by Nompa. Say hi: hello@nompa.example"],"No postal address","The business address must be a physical one. An email doesn’t count.","uk"],
          ["b0",["html","Ingredients: <b>OATS</b>, golden syrup, butter (<b>MILK</b>), dried strawberries, salt."],"How much strawberry?","Strawberry and oats are in the name, so each needs its percentage.","eu"],
          ["f1",["food","Strawbery oat bars"],"Spelling mistake","One R short. The word you’ve seen 400 times is the one you stop reading.",""]
        ] },
      { n: "LUMBI", c: "#fef08a", c2: "#a8e043", pic: "garlic", of: "Fresh garlic mayo dip, 95 cm² side",
        f: [["name","LUMBI"],["food","Fresh garlic mayonnaise dip"],["txt","Keep refrigerated"],["net","170 g"]],
        b: [["html","Ingredients: rapeseed oil, water, pasteurised <b>EGG</b> yolk, garlic (4%), vinegar, <b>MUSTARD</b>, salt."],["txt","Use by: 14 January 2027"],["txt","Lumbi Kitchen, 3 Quay Street, Bristol BS1 4XX. Once opened, eat within 2 days.","","1.2 mm x-height"],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["add1",["box","Contains: egg, mustard"],"Allergens said twice","UK guidance marks them inside the ingredient list. A second box repeating them isn’t allowed.","ukalg"],
          ["b1",["txt","Best before: 14 January 2027"],"Wrong kind of date","A chilled dip that could make you ill needs “Use by”. “Best before” is about quality.","eu"],
          ["b2",["tiny","Lumbi Kitchen, 3 Quay Street, Bristol BS1 4XX. Once opened, eat within 2 days.","","0.7 mm x-height"],"Print too small","On a pack this size a small “x” must be at least 1.2 mm tall.","uk"],
          ["f3",null,"No net quantity","A packed food over 5 g has to say how much is inside.","uk"],
          ["f1",["food","Fresh garlic mayonaise dip"],"Spelling mistake","Mayonnaise has two Ns. It’s one of the most misspelt words on a deli shelf.",""]
        ] },
      { n: "RUKKO", c: "#5eead4", c2: "#2450d8", pic: "chip", of: "Crinkle crisps for Great Britain, 300 cm² side",
        f: [["name","RUKKO"],["food","Crinkle cut crisps"],["net","150 g"]],
        b: [["html","Ingredients: potatoes, sunflower oil, sour cream powder (<b>MILK</b>), <b>WHEAT</b> flour, salt."],["txt","Best before: 30 April 2027"],["txt","Rukko UK, 8 Haven Way, Hull HU1 0AA"],["txt","Store in a cool, dry place."],["bar","","Dark bars on white with clear ends. It scans."]],
        bad: [
          ["b0",["html","Ingredients: potatoes, sunflower oil, sour cream powder (<b>MILK</b>), wheat flour, salt."],"One allergen missed","Milk stands out but wheat doesn’t. Every allergen gets the same treatment.","ukalg"],
          ["b2",["txt","Rukko BV, 8 Havenweg, Rotterdam"],"Address outside the UK","Food sold in Great Britain needs an address in the UK, Channel Islands or Isle of Man.","uk"],
          ["b4",["bar","","","tight"],"Barcode can’t breathe","The bars run into the frame. Scanners need blank space at each side to see where the code starts.","quiet"],
          ["b1",null,"No date at all","Packed food needs either “best before” or “use by”.","uk"],
          ["f1",["food","Crinkle cut crips"],"Spelling mistake","“Crips”. A real reprint starts with one missing letter.",""]
        ] }
    ]
  },
  /* [level, question, right answer, three wrong ones, why, source] */
  calls: [
    [0,"A barcode number starts with 890. What does that tell you?","Which GS1 office gave out the number","The product was made in India","The product passed a quality check","The price band","The first digits show which GS1 member organisation issued the number. The product itself can be made anywhere.","gs1"],
    [0,"Which barcode is safest to print?","Black bars on white","Red bars on white","White bars on black","Gold foil bars on cream","Scanners shine red light and look for contrast. Red bars vanish and reversed ones can’t be read.","barcol"],
    [0,"You sell at ₹100. A shop wants a 20% margin on the selling price. What do you charge the shop, ignoring tax?","₹80","₹83.33","₹120","₹75","A margin is a share of the selling price. 20% of 100 is 20, so the shop pays 80."],
    [0,"Same shop, but now it wants a 25% mark-up on what it pays you. Shelf price is still ₹100. What does it pay?","₹80","₹75","₹125","₹77.50","Pay ₹80, add 25% of 80, and you reach ₹100. A 25% mark-up and a 20% margin are the same deal."],
    [0,"A triangle of arrows with a 5 inside is on a tub. What does it promise?","Only the type of plastic","It will be recycled","It’s made of recycled plastic","It can be reused five times","It’s a resin code: 5 is polypropylene. It says nothing about whether your town can recycle it.","ric"],
    [0,"Which printing method usually suits a first run of 300 boxes?","Digital","Gravure","Flexo","Offset with five spot colours","Digital needs no plates, so you aren’t spreading a big set-up bill over 300 boxes.","print"],
    [0,"Your chips go soft two weeks after packing. What’s the first suspect?","Moisture getting through the pack or seal","The colour of the ink","The size of the logo","Too much air in the design","Dry snacks soften when they take up water vapour. Check the film’s moisture barrier and the seal.","barrier"],
    [0,"Your pack will be sold mainly on a phone app. What matters most?","The name reads at thumbnail size","A long story on the front","Six awards on the front","Very fine line drawing","On an app your pack is about the size of a stamp. If the name doesn’t read there, nothing else gets a chance."],
    [0,"A dieline is","the flat outline that shows where to cut and fold","the date a pack expires","a queue at the printer","the line under a logo","It’s the map of the pack laid flat. The artwork is placed on it before printing."],
    [0,"Which two dates must an Indian packed food show?","Date of making or packing, and use-by or expiry","Best before, and date of sale","Date of design, and date of printing","Only best before","“Best before” is an optional extra in India. It can’t replace the use-by or expiry date.","fssai"],
    [0,"In India, what sits around the green dot on vegetarian food?","A green square outline","Nothing","A green triangle","A white circle","The mark is a filled green circle inside a green-outlined square, on the front near the name.","fssai"],
    [0,"You made 5,000 pouches at ₹6 and changed the recipe. The ingredient list is now wrong. What’s the honest cost?","₹30,000 of pouches plus the reprint","Nothing, people don’t read it","Only the new artwork","Only the ink","5,000 × ₹6 = ₹30,000 of packs you can’t use as they are. Lock the recipe before you print."],
    [0,"Which question should you answer before “what colour should it be?”","Who picks it up, where, and next to what","Which font is trending","Should the logo be bigger","Gloss or matte","A colour only stands out against its neighbours. You can’t choose it until you know who they are."],
    [0,"What is a “primary pack”?","The one that touches the product","The biggest box","The first design you made","The one the courier sees","The bottle, pouch or tube is primary. The carton around it is secondary, and the shipping box comes after that."],
    [0,"How many units do you sell to earn back a ₹60,000 design bill if you keep ₹12 on each?","5,000","500","7,200","50,000","60,000 ÷ 12 = 5,000 units."],
    [0,"Which is usually cheaper to ship empty to your factory?","Folding cartons, because they travel flat","Rigid gift boxes","Both cost the same","It depends on the logo","Rigid boxes don’t collapse, so you pay to move air.","rigid"],
    [0,"In people’s first glance at a crowded shelf, what guides them to an item most?","Its colour","Its small print","Its barcode","Its weight","In lab search tasks, knowing the colour helped people reach the right object faster than knowing its form.","srch"],
    [1,"US food: where does the net weight go on a normal front panel?","In the bottom 30%","Next to the logo","Top left corner","Anywhere on the back","It goes in the bottom 30% of the front panel, in lines parallel to the base. Tiny panels of 5 square inches or less are let off.","net"],
    [1,"US food: in what order do ingredients go?","Heaviest first","A to Z","Healthiest first","In the order you add them","Descending order by weight. Things at 2% or less can be grouped at the end.","ing"],
    [1,"Which is the newest of the nine major US food allergens?","Sesame","Mustard","Soy","Celery","Sesame joined the list, with labelling needed from 1 January 2023.","alg"],
    [1,"UK packed food: how should allergens appear?","Picked out inside the ingredient list","Only on the website","In a box on the lid","In red ink by law","They must stand out in the list, for example in bold. No particular colour is required.","uk"],
    [1,"UK food: which two things must a shopper see without turning the pack?","Name of the food and net quantity","Price and barcode","Logo and slogan","Address and date","They have to be in the same field of vision. Drinks over 1.2% alcohol add their strength too.","ukdate"],
    [1,"UK food: “use by” is for","foods that could be unsafe after the date","all foods","dry foods only","foods that lose their crunch","“Use by” is about safety. Selling food past that date is a criminal offence. “Best before” is about quality.","ukdate"],
    [1,"Your two-colour label becomes four spot colours. Ordered by offset, what changes?","More plates and set-up, so it costs more","Nothing","It gets cheaper","It must be printed on foil","In offset, every spot colour needs its own unit on the press and its own clean-up.","pms"],
    [1,"You want 3,000 pouches in each of four flavours. Gravure or digital?","Digital, because there are no cylinders to pay for","Gravure, because it’s older","Gravure, because 3,000 is a huge run","Neither can print pouches","Gravure needs an engraved cylinder for each colour, and each flavour may need its own. It pays off on long runs.","grav"],
    [1,"Which finish adds a separate step after printing?","Hot foil stamping","Water-based varnish on the press","Cold foil on the press","Plain black ink","Hot foil is stamped later with its own metal die. Cold foil and varnish can go on during the print run.","finish"],
    [1,"Why does film lamination cost more than a varnish on the same box?","It’s an extra step after printing","It needs a designer","It’s always imported","It uses more ink","The printed sheets go through another machine to have the film stuck on.","finish"],
    [1,"Shelf price is £2.40 with 20% VAT inside. What’s the price before VAT?","£2.00","£1.92","£2.20","£2.16","Divide by 1.20. Taking 20% off gives £1.92, which is the usual mistake."],
    [1,"A brand reorders its red pouch from a new printer. What should it send?","A colour reference and a signed sample","A phone photo","The words “same red”","A screenshot of the website","Each printer and material shifts colour. Measured values with a physical sample keep them close.","xr"],
    [1,"You have five flavours. How should the packs relate?","Same layout, one clear thing changes","Five unrelated designs","Identical, with the flavour on the back","Different logos","Shoppers should spot the family first and the flavour second. If too much changes, you lose the block of colour on the shelf."],
    [1,"What does ℮ next to a weight mean?","Packed under the average quantity system","Made in Europe","Eco-friendly","Can be sold online","It’s the packer’s statement that the batch meets the average-weight rules. It’s voluntary.","emark"],
    [1,"A face cream shows an open jar with 12M. It means","good for 12 months after opening","made 12 months ago","12 ml inside","expires in December","The open-jar symbol gives the months of use after opening.","pao"],
    [1,"Your case holds 24 packs and the shop sells 6 a week. How long does one case last?","Four weeks","Two weeks","Six weeks","A day","24 ÷ 6 = 4. If your use-by date is close, a smaller case saves the shop from throwing stock away."],
    [1,"Which claim is safest to print?","One you can prove with a document today","One a rival is using","One your printer suggested","One that rhymes","If someone asks for proof, you need it on file. “Everyone else says it” isn’t proof."],
    [1,"Indian MRP: which wording is complete?","MRP ₹50.00 (incl. of all taxes)","Price ₹50","MRP ₹50 + GST","₹50 only","It must be clear that it’s the maximum price and that all taxes are in it.","lm"],
    [2,"What bleed does 3M’s packaging guide give as an example for paperboard?","3 mm","0.5 mm","15 mm","None","3 mm for paperboard and 8 mm for corrugated. Always check your own printer’s figure.","bleed"],
    [2,"How should cut and crease lines be set up in the file?","Each type as its own named spot colour","All in plain black","As a flattened JPEG","In RGB","Separate spot colours let the printer pick out each line type and keep them out of the printed image.","bleed"],
    [2,"What is trapping?","Spreading one ink slightly under its neighbour to hide gaps","Locking the file","Holding stock at customs","Sealing a pouch","Presses never line up perfectly. A small overlap stops white slivers showing.","gloss"],
    [2,"What causes moiré?","Dot patterns meeting at a bad angle","Cheap paper","Too much varnish","Old software","When screens of dots clash you get an unwanted wavy pattern, often on photos of fabric.","gloss"],
    [2,"A quiet zone on an EAN-13 at 100% size is at least","3.63 mm left and 2.31 mm right","1 mm all round","10 mm left and right","Not needed","Uneven, and easy to forget when the code is squeezed into a corner.","quiet"],
    [2,"Two printed reds measure ΔE 0.6 apart. Side by side, most people will","see no difference","see a clear difference","think one is orange","reject the batch","Under 1 is taken as invisible. Around 3 and above it’s clearly visible.","de"],
    [2,"Which ink job can’t be done with CMYK alone?","A true metallic","A photo of a mango","A pale grey","A brown","Metallics and fluorescents sit outside what four process inks can make.","pms"],
    [2,"You’re printing a pale yellow logo on brown kraft board. What do you ask for?","White ink underneath","More yellow","A bigger logo","Matte varnish","Inks are see-through, so the brown shows. A white base gives the yellow something to sit on.","xr"],
    [2,"On a normal tuck-end carton, why might the top lid art sit upside down on the dieline?","It has to read properly once folded","Printers like it","To save ink","It’s a mistake every time","It depends which wall the lid hinges on. A lid hinged at the back often needs turning. Fold a paper copy to check."],
    [2,"Corrugated board gets its stacking strength when","the flutes stand upright","the flutes lie flat","the board is painted","the box is square","On end, the arches act like small columns.","corr"],
    [2,"Which flutes give the best print surface for a retail box?","Small ones such as E and F","The biggest you can find","Any size prints the same","Flutes don’t affect print","Finer flutes give better graphics. Bigger ones give more cushioning and stacking strength.","corr"],
    [2,"Aluminium foil is a superb barrier until","it gets pinholes or cracks from flexing","it’s printed","it meets paper","it’s cooled","Handling damage lets oxygen and moisture through.","barrier"],
    [2,"India: front panel is 300 cm². Minimum height of the net quantity numerals?","2.5 mm","1 mm","4 mm","6 mm","From above 100 up to 500 cm², it’s 2.5 mm for normal printing.","lm"],
    [2,"UK: minimum x-height of required text on a pack whose biggest side is 200 cm²?","1.2 mm","0.5 mm","2 mm","3 mm","It drops to 0.9 mm only when the largest surface is under 80 cm².","uk"],
    [2,"You place a 900 pixel wide photo at 3 inches wide. What resolution prints?","300 pixels per inch","900 pixels per inch","72 pixels per inch","2,700 pixels per inch","900 ÷ 3 = 300. Stretch it to 6 inches and you’re down to 150."],
    [2,"A round jar is 70 mm across. Roughly how long is a label that wraps all the way?","220 mm","140 mm","70 mm","350 mm","Pi times 70 is about 220 mm. Add a few millimetres for the overlap."],
    [2,"Small emboss, centred on the panel. What might save a separate press run?","Striking it while the box is die cut","Printing it twice","Using thinner board","Skipping the dieline","A small centred emboss can be struck in the cutting step. One near a crease needs its own run.","finish"]
  ]
};
