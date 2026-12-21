// Sample content: names, plans and prices are made up and must be read as samples.
import type { Trip, TripDay } from '../types/trip'
import andamanImg from '../assets/trips/andaman-marine.svg'
import darjeelingImg from '../assets/trips/darjeeling-tea-trails.svg'
import goaImg from '../assets/trips/goa-science-coast.svg'
import jaipurImg from '../assets/trips/jaipur-heritage.svg'
import keralaImg from '../assets/trips/kerala-backwaters.svg'
import ladakhImg from '../assets/trips/ladakh-stars.svg'
import manaliImg from '../assets/trips/manali-snow-camp.svg'
import rishikeshImg from '../assets/trips/rishikesh-adventure.svg'

/** Builds the day-by-day plan from [title, description] pairs, numbering from Day 1. */
function plan(...days: [title: string, description: string][]): TripDay[] {
  return days.map(([title, description], index) => ({ day: index + 1, title, description }))
}

function trip(t: Omit<Trip, 'days'>): Trip {
  return { ...t, days: t.itinerary.length }
}

export const trips: Trip[] = [
  trip({
    slug: 'manali-snow-camp',
    name: 'Manali Snow Camp',
    destination: 'Manali, Himachal Pradesh',
    pricePerStudentInr: 18500,
    months: ['Dec', 'Jan', 'Feb'],
    ageGroup: { min: 12, max: 16 },
    summary:
      'Five crisp days in the Himalayan snow: learn the basics of skiing, build igloos and discover how mountain communities live through winter.',
    highlights: ['Beginner skiing at Solang Valley', 'Igloo-building workshop', 'Visit to Hadimba Temple', 'Bonfire night with local folk songs'],
    itinerary: plan(
      ['Arrive in Manali', 'Check in at the camp, safety briefing and a gentle walk through Old Manali.'],
      ['Snow skills', 'Layering, walking on snow and a first lesson on skis at Solang Valley.'],
      ['Igloo day', 'Teams design and build an igloo while learning how snow insulates.'],
      ['Culture and forests', 'Hadimba Temple, cedar forests and a talk with a local family about winter life.'],
      ['Farewell', 'Morning reflection circle, certificates and departure.'],
    ),
    included: ['Stay in heated camp tents', 'All meals', 'Ski gear and instructors', 'Travel from Chandigarh', '24×7 trip leaders and first aid'],
    image: { src: manaliImg, alt: 'Snowy Himalayan peaks above pine trees at night' },
    featured: true,
  }),
  trip({
    slug: 'jaipur-heritage',
    name: 'Jaipur Heritage Trail',
    destination: 'Jaipur, Rajasthan',
    pricePerStudentInr: 12500,
    months: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
    ageGroup: { min: 10, max: 14 },
    summary:
      'Forts, palaces and an astronomical observatory: a living history lesson in the Pink City, with craft workshops along the way.',
    highlights: ['Amber Fort at sunrise', 'Jantar Mantar sundial challenge', 'Block-printing workshop', 'Evening at Chokhi Dhani'],
    itinerary: plan(
      ['Welcome to the Pink City', 'Arrive, check in and walk through Hawa Mahal and the old bazaars.'],
      ['Forts and kings', 'Amber Fort and Jaigarh Fort with a history storyteller.'],
      ['Science of the sky', 'Jantar Mantar instruments and a sundial-building challenge.'],
      ['Crafts and goodbye', 'Block-printing workshop in Sanganer, then departure.'],
    ),
    included: ['Hotel stay (3 nights)', 'All meals', 'Entry tickets and guides', 'AC coach in Jaipur', 'Workshop materials'],
    image: { src: jaipurImg, alt: 'Illustration of a red fort with battlements under a golden sky' },
    featured: true,
  }),
  trip({
    slug: 'kerala-backwaters',
    name: 'Kerala Backwaters Discovery',
    destination: 'Alleppey and Kumarakom, Kerala',
    pricePerStudentInr: 21000,
    months: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    ageGroup: { min: 11, max: 15 },
    summary:
      'Glide through palm-fringed canals, study wetland birds and learn how coir and spices travel from village to world.',
    highlights: ['Night on a houseboat', 'Kumarakom bird sanctuary walk', 'Coir-making village visit', 'Kathakali make-up demonstration'],
    itinerary: plan(
      ['Arrive in Kochi', 'Fort Kochi walk: Chinese fishing nets and spice warehouses.'],
      ['Houseboat day', 'Board a houseboat in Alleppey and keep a wetland journal.'],
      ['Birds and villages', 'Kumarakom bird sanctuary and a coir-making village.'],
      ['Arts of Kerala', 'Kathakali demonstration and a Kerala cooking class.'],
      ['Homeward', 'Reflection session and transfer to Kochi.'],
    ),
    included: ['Hotel and houseboat stays', 'All meals', 'Naturalist guide', 'Travel within Kerala', 'Life jackets and safety crew'],
    image: { src: keralaImg, alt: 'Illustration of a houseboat on calm green backwaters' },
    featured: true,
  }),
  trip({
    slug: 'rishikesh-adventure',
    name: 'Rishikesh Adventure Week',
    destination: 'Rishikesh, Uttarakhand',
    pricePerStudentInr: 14000,
    months: ['Mar', 'Apr', 'May', 'Oct', 'Nov'],
    ageGroup: { min: 13, max: 17 },
    summary:
      'Rafting, rope courses and riverside camping that build teamwork and confidence by the Ganga.',
    highlights: ['Grade I–II river rafting', 'High-rope course', 'Ganga Aarti at Triveni Ghat', 'Riverside camping'],
    itinerary: plan(
      ['Camp set-up', 'Arrive at the riverside camp, team games and safety talk.'],
      ['On the river', 'Rafting lesson and a short guided run on gentle rapids.'],
      ['Ropes and trust', 'High-rope course and team challenges.'],
      ['Waterfall trek', 'Trek to Neer Garh waterfall and evening Ganga Aarti.'],
    ),
    included: ['Camp tents', 'All meals', 'Certified rafting and rope instructors', 'Travel from Haridwar', 'Safety gear'],
    image: { src: rishikeshImg, alt: 'Illustration of a red raft on a winding river between green hills' },
  }),
  trip({
    slug: 'darjeeling-tea-trails',
    name: 'Darjeeling Tea Trails',
    destination: 'Darjeeling, West Bengal',
    pricePerStudentInr: 19500,
    months: ['Mar', 'Apr', 'May', 'Oct', 'Nov'],
    ageGroup: { min: 11, max: 15 },
    summary:
      'From leaf to cup: walk tea estates, ride the toy train and watch sunrise over Kanchenjunga.',
    highlights: ['Toy train joy ride', 'Tea estate and factory tour', 'Tiger Hill sunrise', 'Himalayan Mountaineering Institute'],
    itinerary: plan(
      ['Up the hills', 'Drive from Bagdogra to Darjeeling and settle in.'],
      ['Sunrise and steam', 'Tiger Hill sunrise and the toy train to Ghum.'],
      ['Leaf to cup', 'Tea estate walk, factory tour and tasting.'],
      ['Mountaineers', 'Himalayan Mountaineering Institute and zoo visit.'],
      ['Monastery and goodbye', 'Ghum Monastery, then back to Bagdogra.'],
    ),
    included: ['Hotel stay', 'All meals', 'Toy train tickets', 'Local guides', 'Travel from Bagdogra'],
    image: { src: darjeelingImg, alt: 'Illustration of terraced tea hills beneath a snowy peak' },
  }),
  trip({
    slug: 'andaman-marine',
    name: 'Andaman Marine Explorers',
    destination: 'Port Blair and Havelock, Andaman Islands',
    pricePerStudentInr: 32000,
    months: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    ageGroup: { min: 13, max: 17 },
    summary:
      'Coral reefs, mangroves and island history: a hands-on marine biology trip with snorkelling in clear water.',
    highlights: ['Guided snorkelling at Elephant Beach', 'Mangrove kayak', 'Cellular Jail light and sound show', 'Reef survey with a marine biologist'],
    itinerary: plan(
      ['Port Blair', 'Arrive, Cellular Jail visit and light and sound show.'],
      ['To Havelock', 'Ferry to Havelock and a beach clean-up.'],
      ['Under the sea', 'Snorkelling lesson and a guided reef survey.'],
      ['Mangroves', 'Kayaking through mangroves and a journal session.'],
      ['Radhanagar Beach', 'Sunset at Radhanagar and a talk on island ecology.'],
      ['Home again', 'Ferry back to Port Blair and flight home.'],
    ),
    included: ['Resort stay', 'All meals', 'Ferry tickets', 'Snorkelling gear and certified guides', 'Marine biologist sessions'],
    image: { src: andamanImg, alt: 'Illustration of fish and coral in clear blue sea' },
  }),
  trip({
    slug: 'ladakh-stars',
    name: 'Ladakh Under the Stars',
    destination: 'Leh and Hanle, Ladakh',
    pricePerStudentInr: 38500,
    months: ['Jun', 'Jul', 'Aug', 'Sep'],
    ageGroup: { min: 14, max: 17 },
    summary:
      'High-altitude astronomy at one of the darkest skies in India, with monasteries and desert landscapes on the way.',
    highlights: ['Night-sky session at Hanle Dark Sky Reserve', 'Thiksey Monastery morning prayers', 'Telescope workshop', 'Magnetic Hill science stop'],
    itinerary: plan(
      ['Arrive in Leh', 'Rest day to get used to the altitude.'],
      ['Leh walk', 'Leh Palace, Shanti Stupa and a gentle market walk.'],
      ['Monasteries', 'Thiksey Monastery prayers and Hemis Monastery.'],
      ['Road to Hanle', 'Scenic drive with a Magnetic Hill science stop.'],
      ['Stargazing', 'Telescope workshop and night-sky session.'],
      ['Back to Leh', 'Return drive and farewell dinner.'],
      ['Departure', 'Flight home.'],
    ),
    included: ['Hotel and homestay', 'All meals', 'Oxygen support and medic', 'Astronomy educator and telescopes', 'Travel within Ladakh'],
    image: { src: ladakhImg, alt: 'Illustration of a starry night sky and crescent moon over dark mountains' },
  }),
  trip({
    slug: 'goa-science-coast',
    name: 'Goa Science and Coast',
    destination: 'Panaji, Goa',
    pricePerStudentInr: 16000,
    months: ['Nov', 'Dec', 'Jan', 'Feb'],
    ageGroup: { min: 10, max: 14 },
    summary:
      'Tides, sand and science: ocean research visits, a spice farm and old Goa churches, with plenty of beach time.',
    highlights: ['National Institute of Oceanography visit', 'Spice plantation tour', 'Old Goa heritage walk', 'Tide-pool exploration'],
    itinerary: plan(
      ['Arrive in Goa', 'Check in and an evening tide-pool walk.'],
      ['Ocean science', 'Visit the National Institute of Oceanography and the science centre.'],
      ['Spices and heritage', 'Spice plantation tour and Old Goa churches.'],
      ['Beach day and goodbye', 'Beach games, reflection circle and departure.'],
    ),
    included: ['Hotel stay', 'All meals', 'Entry tickets and guides', 'AC coach in Goa', 'Lifeguard-supervised beach time'],
    image: { src: goaImg, alt: 'Illustration of a palm tree on a sunny beach by the sea' },
  }),
]

export function findTrip(slug: string | undefined): Trip | undefined {
  return trips.find((t) => t.slug === slug)
}
