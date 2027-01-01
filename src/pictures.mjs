// One picture per article: images/articles/covers/<slug>.webp (960 x 600). It's the thumbnail everywhere and the first picture on the page.
// [alt, caption, who took it, licence, file name on Wikimedia Commons]. No credit = our own work.
const F = '2020-05-06_13_25_24_A_sample_of_Chef_Boyardee_Beef_Ravioli_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg';
const SA = 'CC BY-SA 4.0', BY2 = 'CC BY 2.0', PD = 'public domain';
const P = {
  '7up-new-can-design': ['Old 7UP can beside the new flat 7UP logo'], 'oreo-new-logo': ['Old tilted Oreo logo beside the new flat one'], 'tostitos-new-bag-design': ['Old Tostitos bag beside the new Tostitos logo'], 'lays-new-packaging-india': ['Old Lay’s packet beside the new Lay’s logo'],
  'thums-up-new-logo-2026': ['Can of Thums Up with the old logo'], 'jif-new-logo-label-2026': ['The old Jif logo with its black shadow'], 'pg-tips-new-packaging-2026': ['PG Tips packs from 2020'],
  'amstel-new-logo-bottle-2026': ['Amstel bottle from 2011 with a round red and white label', 'An older Amstel bottle, photographed in 2011. It’s here for the round label, it isn’t the pack that was just replaced.', 'LeeKeoma', PD, 'Amstel_Premium_Lager.JPG'],
  'bar-keepers-friend-new-packaging': ['Gold Bar Keepers Friend can from 2010 with a blue label and no apostrophe', 'A can from 2010. Look, no apostrophe.', 'Beefyt', 'CC0', 'BarKeepersFriend.jpg'],
  'betty-crocker-new-packaging': ['Back of a vintage Betty Crocker cake mix box with Betty’s portrait', 'The back of a very old cake mix box from New Zealand, with Betty herself on it.', 'Auckland Museum', 'CC BY 4.0', 'Packet,_food_product_(AM_2015.4.49-2).jpg'],
  'newtons-new-packaging': ['Two rows of Fig Newtons in a plastic tray', 'What’s inside. Fig Newtons in their tray, 2020.', 'Famartin', SA, '2020-07-01_21_36_05_A_pack_of_Nabisco_Fig_Newtons_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg'],
  'otoki-jin-ramen-new-packaging': ['Bowl of spicy Jin Ramen from above', 'A bowl of spicy Jin Ramen. The pack has to make you want this.', 'Mobius6', SA, 'Jin_Ramen_(spicy)_20210731_002.jpg'],
  'india-gate-basmati-new-packaging': ['Bowl of long grain rice with vegetables on an Indian thali', 'Long grain rice on a thali. This is the picture every basmati bag is selling.', 'Sannidhishetty', SA, 'Traditional_Indian_Veg_Meal_Platter.jpg'],
  'truly-indian-packaging-redesign': ['Indian thali with roti, papad, rice and curries', 'A thali with the kind of food this brand freezes and ships.', 'Sannidhishetty', SA, 'Traditional_Indian_Veg_Meal_Platter.jpg'],
  'truff-hot-sauce-rebrand': ['Shop wall with hundreds of hot sauce bottles', 'A hot sauce wall in a shop. This is the crowd a bottle has to stand out in.', 'Tom Harpel', BY2, 'All_kinds_of_hot_sauce.jpg'],
  'dinshaws-new-logo-packaging': ['Dinshaw’s shop sign in Nagpur with the old red script logo', 'The old script logo on a Dinshaw’s shop in Nagpur.', 'Slyronit', SA, 'Dinshaw%27s,_Dharampeth,_Nagpur.jpg'],
  'hindi-on-packaging': ['Hand painted Hindi sign on a street food cart in Nagpur', 'A painted cart in Nagpur. Nobody had to ask what he sells.', 'Slyronit', SA, 'Dinshaw%27s,_Dharampeth,_Nagpur.jpg'],
  'id-fresh-batter-new-packaging': ['Masala dosa with chutney and sambar', 'The reason anybody buys dosa batter.', 'Afsarnayakkan', SA, 'Masala_dosa_(10915).jpg'],
  'natures-path-new-packaging-2026': ['Cereal boxes on supermarket shelves', 'A cereal shelf in a Tesco. No Nature’s Path here, but this is the company it keeps.', 'Vauxford', SA, 'Tesco_Supermarket_(Cereal).jpg'],
  'kids-packaging-design-2026': ['Children’s cereal boxes with a yellow monster on a shelf', 'The kids’ end of a cereal shelf. Everybody has a face.', 'Vauxford', SA, 'Tesco_Supermarket_(Cereal).jpg'],
  'carling-rebrand-2026': ['Pint of lager on a wooden pub table', 'A pint of lager in a British pub. Another brand’s, but the same job.', 'No Swan So Fine', SA, 'Pint_of_Taddy_Lager_in_Ye_Olde_Murenger_House,_High_Street,_Newport,_August_2026_01.jpg'],
  'cadbury-old-gold-new-packaging': ['Broken pieces of dark chocolate', 'Dark chocolate, not Old Gold itself. The pack has to feel this rich.', 'SKopp', 'CC BY-SA 3.0', 'Cooking_chocolate_with_packaging.jpg'],
  'bikaji-new-logo-packaging': ['Heaps of bhujia in a Jaipur shop', 'Loose bhujia in a Jaipur shop. The heap was here before any packet.', 'Nagarjun Kandukuru', BY2, 'Shop_selling_Bikaneri_bhujia_in_Jaipur.jpg'],
  'bhuja-rebrand-packaging': ['Bowl of crunchy Indian snack mix', 'Snack mix in a bowl. Not Bhuja’s own, but you know the taste.', 'J.P.Lon', PD, 'Bombaymix.jpg'],
  'honeysticks-crayons-packaging': ['Colourful crayons in a yellow box', 'Crayons, not Honeysticks. Try to make a box that competes with this.', 'Aaron Burden', 'CC0', 'Crayons_beside_child_coloring_(Unsplash).jpg'],
  'doosra-snack-packaging-redesign': ['Roasted makhana in a steel bowl', 'Roasted makhana. Indian snacks look like this at home, and abroad nobody knows the name.', 'Sannidhishetty', SA, 'Phool_Makhana_(Roasted_Fox_Nuts).jpg'],
  'waterloo-sparkling-water-redesign': ['Top of a green sparkling water can', 'A rival’s can. This whole shelf is loud, so quiet has to be done well.', 'Fauxey', SA, 'Can_of_La_Croix.jpg'],
  'tanica-bottle-redesign': ['Glass of orange aperitif with ice and an orange slice', 'An aperitif doing its job. This one isn’t Tanica.', 'Geolina163', SA, 'Aperol_Spritz_2014a.jpg'],
  'tata-soulfull-nutri-drink-plus-packaging': ['Close up of finger millet grains', 'Ragi, the millet this brand grew up on.', 'Sengai Podhuvan', 'CC BY-SA 3.0', 'Food_grain_finger_millet.jpg'],
  'morningstar-farms-packaging-redesign': ['Two MorningStar Farms veggie burgers in a pan', 'Two MorningStar Farms burgers in a pan.', 'Thomson200', 'CC0', 'Two_Morningstar_Farms_Tomato_%26_Basil_Pizza_veggie_burgers_on_a_frying_pan.jpg'],
  'chef-boyardee-new-packaging': ['Chef Boyardee beef ravioli in tomato sauce', 'Chef Boyardee ravioli, straight from the can.', 'Famartin', SA, F],
  'magic-spoon-new-packaging': ['Long supermarket shelf full of cereal boxes', 'A cereal aisle in Norway. This is the noise Magic Spoon walked into.', 'Wolfmann', SA, 'Meny_Supermarket,_Bergen_Storsenter_(shopping_mall),_Bergen,_Norway,_2017-10-31_cereals_etc.jpg'],
  'big-flat-packaging-trend': ['Supermarket aisle with crowded shelves', 'A shelf from 2017. Loud, messy, and never boring.', 'Wolfmann', SA, 'Meny_Supermarket,_Bergen_Storsenter_(shopping_mall),_Bergen,_Norway,_2017-10-31_cereals_etc.jpg'],
  'fix-my-curls-rebrand': ['Row of black hair care bottles in a salon', 'Hair care bottles in a salon, none of them Fix My Curls. See how dark and serious they are.', 'Pittigrilli', SA, 'Hair_shampoos,_conditioners_and_other_hair_care_products_in_liter_bottles_for_use_in_hair_salon.jpg'],
  'every-man-jack-new-packaging': ['Dark blue men’s deodorant label with simple white type', 'Another brand’s deodorant. Dark blue, wood, white letters. Men’s grooming loves this look.', 'Notional Target', SA, 'Deodorant_stick_(front_label).jpg'],
  'mother-dairy-new-milk-packet-2026': ['Milk pouches falling into a basket from a filling machine', 'Milk pouches coming off a filling machine at a small dairy in Pakistan. Same pack, different brand.', 'USAID Pakistan', PD, 'Milk_bag_packaging_machine.jpg'],
  'milk-packet-colours-india': ['Orange Ponlait milk packet from Puducherry', 'A milk packet from Puducherry. It’s orange, and it’s standardised milk, not full cream.', 'Manimaran96', 'CC0', 'Ponlait_milk_packet_cover_front.jpg'],
  'brands-bringing-back-old-logos': ['Old Japanese shampoo bottles beside a cash register', 'Old shampoo bottles in a Japanese shop. You can see why brands miss this.', 'saname777', BY2, 'Vintage_Shampoo_Bottles_in_Japan.jpg'],
  'schweppes-new-logo-can-redesign': ['Schweppes tonic water and ginger ale packs from 2014', 'Schweppes in Hong Kong, 2014. An older design than the one I compare below, but the ribbon was already there.', '水水', SA, 'Schweppes_sodas.JPG'],
  'fda-nutrition-label-indian-exporters': ['Nutrition Facts panel on an American can', 'A Nutrition Facts panel on an American can. This one is the older format, so don’t copy it.', 'Lhe3460', SA, 'Spam_Can_Nutritional_Label.jpg'],
  'how-to-get-a-barcode': ['Barcode on the back of a red food pouch', 'A barcode on a pouch. White box, clear space around it, dark bars. That’s all it asks for.', 'Chenspec', SA, 'Barcode_on_food_products_in_Israel_05.jpg'],
  'packaging-design-cost': ['Two printers checking sheets at an offset press', 'Sheets being checked at an offset press.', 'David Peters', 'CC BY-SA 3.0', 'Offset_printing_at_Watermark_Press,_San_Francisco,_California.jpg'],
  'namkeen-packaging-india': ['Tubs of loose namkeen in an Indian market', 'Loose namkeen in a market. Every tub looks different. The packets don’t.', 'Prashant Sahu', SA, 'Indian_Snacks_(Namkeen).jpg'],
  'how-many-seconds-shoppers-look-at-packaging': ['Long supermarket aisle with full shelves on both sides', 'One aisle. Now count how many packs you really looked at.', 'Wilfredo Rodríguez', SA, 'Aisle_in_L_Intermarche_supermarket_in_Quebec_City.jpg'],
  'ppwr-dates-for-small-brands': ['Recycling containers outside flats in Lithuania', 'Recycling containers in Lithuania. This is where your pack ends up, and the law starts from here.', 'Viskonsas', 'CC BY 4.0', 'Recycling_bins_in_Druskininkai_2023.jpg'],
  'uk-packaging-epr-small-brands': ['Plastic bag recycling bins in a British supermarket', 'Soft plastic bins in a Sainsbury’s.', 'Andy Li', 'CC0', 'Plastic_bags_recycling_bins_in_a_Sainsbury%27s.jpg'],
  'red-hexagon-food-label-india': ['Pile of blue and red chips packets', 'Chips packets in a shop, 2019. No warning label on the front.', 'Gaurav Dhwaj Khadka', SA, 'Lays.jpg'],
  'shrinkflation-small-pack-pricing-india': ['Pile of small green chips packets', 'Small chips packets in a shop, 2019.', 'Gaurav Dhwaj Khadka', SA, 'Lays.jpg'],
  'indian-rebrands-2026': ['Old Thums Up can beside old Lay’s packets', 'Two from the table, in their old clothes. Thums Up in 2014 and Lay’s in 2019.', 'John Hoey', BY2, 'Thum%27s_Up_(15124224444).jpg', 'Gaurav Dhwaj Khadka', SA, 'Lays.jpg'],
  'packaging-design-for-blinkit-zepto': ['Potapop chips canisters on a purple background', 'Potapop, one of ours. One big name and one face, so it still works small.'],
  'how-to-launch-a-sauce-brand-in-india': ['Mister Truk sauce bottles in a row', 'Mister Truk, a sauce range we designed.'],
  'pouch-vs-jar-vs-bottle': ['Funtrip Thousand Island dressing in a clear jar', 'A clear jar lets the sauce do the selling. This is Funtrip, one of ours.'],
  'matte-vs-glossy-packaging': ['Pink Cloudpop gummies jar on a swing', 'Cloudpop, one of ours.'],
  'spot-uv-foil-matte-finish-cost': ['Alison Cosmetics logo in cream on a gold background', 'Alison Cosmetics, a logo we made. A thin drawing like this is where the finish matters.'],
  'how-to-brief-a-packaging-designer': ['Tangyo cereal box with cornflakes on a table', 'Tangyo, one of ours. Every box like this starts with somebody’s brief.'],
  'funtrip-mayo-packaging-redesign': ['Funtrip veg mayo pouch'], 'mister-truk-ketchup-label-redesign': ['Mister Truk sauce range'], 'the-oat-project-packaging-redesign': ['The Oat Project mixed berry cup'],
};
// Real before and after photos (made by src/realpics.py). Everything here beats the list above.
const REAL = { '7up-new-can-design': '7UP can', 'chef-boyardee-new-packaging': 'Chef Boyardee beef ravioli can', 'newtons-new-packaging': 'Fig Newtons pack', 'truff-hot-sauce-rebrand': 'TRUFF hot sauce bottle', 'morningstar-farms-packaging-redesign': 'MorningStar Farms nuggets bag', 'magic-spoon-new-packaging': 'Magic Spoon cereal box', 'honeysticks-crayons-packaging': 'Honeysticks crayons box', 'carling-rebrand-2026': 'Carling cans and pint glass', 'bhuja-rebrand-packaging': 'Bhuja snack bag', 'oreo-new-logo': 'Oreo logo', 'tostitos-new-bag-design': ['Old Tostitos Scoops bag', 'new Tostitos logo'], 'lays-new-packaging-india': ['Old Lay’s packets', 'new Lay’s logo'],
  'yorkshire-tea-new-packaging': 'Yorkshire Tea decaf box', 'wild-turkey-cola-new-can': 'Wild Turkey and Cola can', 'jus-rol-new-packaging': 'Jus-Rol shortcrust pastry pack', 'queen-anne-new-packaging': 'Queen Anne cordial cherries box', 'body-shop-british-rose-body-butter': 'The Body Shop British Rose Body Butter lid', 'biotiful-kefir-new-packaging': 'Biotiful kefir bottle', 'cumin-club-new-packaging': 'Cumin Club paneer tikka masala pouch', 'archie-rose-straight-rye-bottle': 'Archie Rose rye whisky bottle',
  'the-oat-project-packaging-redesign': 'The Oat Project cup', 'funtrip-mayo-packaging-redesign': 'Funtrip veg mayo pouch', 'mister-truk-ketchup-label-redesign': 'Mister Truk ketchup bottle' };
export const isReal = slug => slug in REAL;
const OWN_BRAND = /^(amstel|bar-keepers|betty|schweppes|thums|jif|pg-tips|dinshaws)/; // the picture shows the brand itself, so it needs no explaining
const lic = l => { const m = l.match(/^CC (BY(?:-SA)?) (\d\.\d)$/); return m ? `<a href="https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}" target="_blank" rel="license nofollow noopener">${l}</a>` : l; };
const one = (who, l, f) => `<a href="https://commons.wikimedia.org/wiki/File:${f}" target="_blank" rel="nofollow noopener">${who}</a>, ${lic(l)}`;
export const cover = slug => {
  const src = `images/articles/covers/${slug}.webp`;
  if (REAL[slug]) { const r = REAL[slug]; return { src, alt: Array.isArray(r) ? `${r[0]} beside the ${r[1]}` : `${r}, before and after: the old one beside the new one` }; }
  return P[slug] && { src, alt: P[slug][0], cap: P[slug][2] && !OWN_BRAND.test(slug) ? P[slug][1] : '', credit: P[slug][2] ? `${one(...P[slug].slice(2, 5))}${P[slug][5] ? ` and ${one(...P[slug].slice(5, 8))}` : ''}, cropped` : '' };
};
// every free-licence photo still on the site, for /picture-credits
export const creditList = () => Object.keys(P).filter(s => !REAL[s] && P[s][2]).map(s => [s, cover(s).credit]).concat([['lays-new-packaging-india', one('Gaurav Dhwaj Khadka', SA, 'Lays.jpg') + ', cropped']]);
