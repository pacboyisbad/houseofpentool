import { area, hero, city, sec, two, side, a } from './_region.mjs';
const cities = [['chennai', 'Chennai'], ['madurai', 'Madurai'], ['salem', 'Salem'], ['erode', 'Erode'], ['tiruchirappalli', 'Tiruchirappalli'], ['sivakasi', 'Sivakasi'], ['tirunelveli', 'Tirunelveli']];
const U = {
  indica: 'https://indiantelevision.com/mam/cavinkare-refreshes-indica-easy-packaging-with-tamannaah-bhatia/', velv: 'https://www.magzter.com/es/stories/newspaper/The-New-Indian-Express-Coimbatore/RCPL-RELAUNCHES-VELVETTE-BRAND-IN-CHENNAI',
  app: 'https://www.magzter.com/nb/stories/newspaper/The-New-Indian-Express-Madurai/GI-TAG-SOUGHT-FOR-MADURAI-APPALAM-THOTHAL-HALWA', sago: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2230307', erode: 'https://www.dtnext.in/news/tamilnadu/gi-tag-fails-to-boost-erode-manjal-demand',
  mur: 'https://www.magzter.com/nb/stories/newspaper/The-New-Indian-Express-Tiruchy/LOGO-RELEASED-FOR-GITAGGED-MANAPPARAI-MURUKKU', siv: 'https://indiaseatradenews.com/allcargo-gati-strengthens-logistics-for-sivakasi-printing-sector/',
  halwa: 'https://www.dtnext.in/news/tamilnadu/iruttu-kadai-halwa-wins-food-connoisseurs-india-awards-2026-honour', ban: 'https://tnpcb.gov.in/pdf_2024/SUPBanSep2023.pdf',
};
export default {
  slug: 'tamil-nadu', city: 'Tamil Nadu', country: 'India', region: true, cities,
  line: 'A town of 450 printers, a dark shop with a trademark and sago’s first trip to Canada.',
  title: 'Packaging Design in Tamil Nadu: Chennai, Madurai, Salem',
  desc: 'Packaging and branding guide for Chennai, Madurai, Salem, Erode, Tiruchirappalli, Sivakasi and Tirunelveli: famous foods, GI lessons, printers and the ban.',
  h1: ['Packaging design in', 'Tamil Nadu.'], area: area(cities.map(c => c[1])),
  body: hero('rose', 'Packaging design in', 'Tamil Nadu.', 'This state has two things most food brands would kill for: towns that are famous for one dish, and a town that prints for the whole country. We help you join them up. House of Pentool is a remote design studio in India with no office in Tamil Nadu.', cities, `<li><a class="tag" href="{{root}}locations/coimbatore">Coimbatore, own page</a></li>`)
  + side('', 'Begin where the presses are', city('sivakasi', 'Sivakasi', `<p>Most people know Sivakasi for crackers. For you it’s the cluster of ${a(U.siv, 'more than 450 printing and packaging companies')}. Its goods go out to every side of the country, with about a third of one carrier’s load heading north and a third west.</p>
<p>That makes it a sensible place to price cartons, labels, calendars and gift boxes, even if you live in Chennai. A few things to settle before you send a file:</p>
<ol><li>Ask for a printed proof on your board. A screen image or a digital print on glossy paper tells you very little.</li>
<li>Send Pantone numbers for your two main colours and allow a small difference in writing. Humidity and board change the shade.</li>
<li>Find out their busy season. Calendars and Deepavali work can fill presses for weeks, so book food cartons early.</li>
<li>Ask who does the die-cutting. If it goes to another shed, get a cut sample from there.</li></ol>
<p>The low price per box comes from quantity. For a first run of 1,000, a digital printer near you may be cheaper once you count freight.</p>`))
  + sec('lime', 'Famous foods and who gets to use the name', two(
    city('tirunelveli', 'Tirunelveli', `<p>Iruttu Kadai means “dark shop”. It opened in 1900 by the Nellaiappar temple, lit by one bulb, and still sells halwa only from 5 to 10 in the evening. In 2021 the Supreme Court ruled that ${a(U.halwa, 'nobody else may use the name for halwa')}. In 2026 it won a national sweet shop award.</p>
<p>No logo, no box to speak of, and it’s one of the strongest food brands in the state. What it owns is a name, a time and a queue. A new halwa brand shouldn’t copy the dark. Find your own strange true fact and put that on the lid.</p>
<p>For the pack, think ghee. Tirunelveli halwa weeps, so use a grease-proof tub inside a paper sleeve, and print the date it was stirred.</p>`),
    city('tiruchirappalli', 'Tiruchirappalli', `<p>Manapparai, just outside Trichy, is murukku country. The snack got its GI tag in 2023, and its makers ${a(U.mur, 'unveiled a common logo in September 2025')}.</p>
<p>A shared logo helps only if every pack shows it the same way. If you’re in the association, give it a fixed corner on your front panel and keep your own name bigger. One tells people it’s the real thing. The other tells them whose is best.</p>
<p>Murukku breaks. Use a rigid jar or a pouch inside a tube, never a loose bag in a carrier. A round tub that holds one full spiral, visible from the top, sells itself at the airport.</p>`),
    city('madurai', 'Madurai', `<p>In summer 2025 the state’s science council, with a makers’ and sellers’ association, ${a(U.app, 'applied for a GI tag for Madurai appalam')}. We haven’t seen a report of it being granted, so don’t print the tag yet.</p>
<p>Appalam packs have looked the same for decades: a clear bag, a paper slip, a goddess. Change one thing. Show it fried. A raw appalam is a beige disc, and a young cook in Bengaluru may never have seen the golden, blistered end. Add “20 seconds in hot oil, or 60 in a microwave”, after you’ve tested both.</p>
<p>For jasmine, the city’s older GI name, scent goes in hours. Sell the garland in a damp cotton wrap inside a small ventilated box and print the picking time.</p>`)))
  + sec('', 'Crops that need a kitchen story', two(
    city('salem', 'Salem', `<p>In February 2026 a half-tonne of GI-tagged Salem sago went to Canada. It was the first direct export by Sagoserve, ${a(U.sago, 'a co-operative of 334 makers')}. Small lot, big step, because sago normally leaves as a nameless sack.</p>
<p>Javvarisi has an image problem outside the south: people think it’s for sick days and fasts. But the same pearl is in bubble tea and gluten-free baking. A two-sided pack could do it. Payasam and khichdi on the front for Indian homes. On an export pack, lead with “tapioca pearls” and keep “Salem sago” as the name of origin.</p>
<p>Show grain size at real scale on the bag. Cooks ruin sago by soaking the wrong size for the wrong time.</p>`),
    city('erode', 'Erode', `<p>Erode turmeric was tagged in March 2019. Seven months later farmers told DT Next that ${a(U.erode, 'the tag hadn’t moved demand or price at all')}. Buyers abroad wanted organic, and nobody was explaining the tag to shoppers.</p>
<p>It’s the most useful GI story on this page. A tag is permission to use a name. It isn’t advertising. If you sell Erode manjal, spend on three things it won’t do for you: a test report per batch, a reason to choose it over Salem’s or Sangli’s, and a pack for one use, such as a small jar for golden milk.</p>
<p>Turmeric stains. A flip cap with a tiny hole and a dark band round the neck will look clean on a kitchen shelf after a month. A white label won’t.</p>`)))
  + side('sun', 'The big city plays with old names', city('chennai', 'Chennai', `<p>CavinKare ${a(U.indica, 'redesigned its Indica Easy hair colour packs')} in July 2026, from the 18 ml size up to 180 ml, and left the product alone. A few months earlier, in October 2025, Reliance ${a(U.velv, 'brought Velvette back in Chennai')}, a Tamil Nadu personal care name many parents remember.</p>
<p>Both moves say something about this market. People here are loyal to names they grew up with, and they expect the pack to keep up. If your family has an old brand sleeping in a cupboard, ask around before you invent a new one. Check that the trademark is still yours. Then keep the old lettering, clean up everything round it and price it for today.</p>
<p>In shops, sachets still hang in strips by the counter. Design the strip as one picture: ten small packs that make a wall of colour. And test your colours under a yellow bulb, because that’s the light most of them live in.</p>`))
  + sec('tint', 'Plastic: check before you order', `<p>Tamil Nadu bans 28 kinds of single-use plastic, and ${a(U.ban, 'the pollution board’s own table')} includes water pouches, plastic-coated cups, carry bags of every thickness and the film round sweet boxes. A 2020 order also took away the exemption for some factory-sealed packs, and that point has been argued in court. So ask your converter for the current position in writing. Our <a href="{{root}}locations/coimbatore">Coimbatore page</a> goes into more detail, with a food pack fair coming up there in July 2027.</p>`)
  + side('', 'If you want to work with us', `<p>Bring the dish, the town and the person who makes it best. We’ll ask you to describe the taste to someone who’s never had it, and we’ll write down the words you use. Those words usually end up on the pack.</p>
<p>We draw the Tamil with a native reader from your side approving each letter, set the English beside it and prepare files the way a Sivakasi press likes them: outlined fonts, clear die lines, varnish on its own layer. You choose the printer.</p>`),
  faqs: [
    ['Should Tamil or English be bigger on the pack?', 'For sale inside the state, Tamil first is a strong choice and people warm to it. For Bengaluru, Mumbai and apps, make them equal or lead with English. You can print two fronts on the same back.'],
    ['We’re one of forty shops selling the same famous snack. How do we stand out?', 'By being specific. The year you opened, the oil you use, the hour you fry. Pick one thing the other thirty-nine can’t say and repeat it everywhere.'],
    ['Can we get small quantities printed in Sivakasi?', 'Many presses there prefer volume. Ask for the smallest run and its price before you design. For test runs, go to a digital label or carton printer first.'],
  ],
  sources: [
    { name: 'India Seatrade News: Sivakasi’s printers, January 2025', url: U.siv }, { name: 'DT Next: Iruttu Kadai Halwa, October 2026', url: U.halwa }, { name: 'New Indian Express: Manapparai murukku logo, September 2025', url: U.mur }, { name: 'New Indian Express: GI application for Madurai appalam, August 2025', url: U.app },
    { name: 'PIB: Salem sago to Canada, February 2026', url: U.sago }, { name: 'DT Next: Erode turmeric after its tag, October 2019', url: U.erode }, { name: 'Indian Television: Indica Easy packs, July 2026', url: U.indica }, { name: 'New Indian Express: Velvette returns, October 2025', url: U.velv }, { name: 'Tamil Nadu Pollution Control Board: banned items', url: U.ban },
  ],
  checked: '29 December 2026',
  cta: ['Tell us how it tastes', 'Describe your product to us on a free call as if we’d never eaten it.'],
  tools: ['dieline-generator', 'label-requirement-checker', 'unit-sale-price-calculator'], toolsTitle: 'Tools before you go to press',
};
