/**
 * File: constants/destinations.ts
 * Description: Immersive curated mock travel destinations for discovery swipe deck.
 * Author: Staff UX & Architecture Engineer
 */

import { Destination } from '../types';

export const INITIAL_SWIPE_DESTINATIONS: Destination[] = [
    {
        id: 'dest-kyoto-japan',
        name: 'Kyoto',
        tagline: 'Whispers of shrines and silent bamboo groves',
        country: 'Japan',
        continent: 'Asia',
        imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
        imageAlt: 'Golden Pavilion (Kinkaku-ji) reflecting on the tranquil pond in Kyoto, Japan surrounded by lush autumn foliage',
        description: 'The cultural heart of Japan. A city of over two thousand temples, shrines, and traditional wooden machiya houses where geisha culture still treads softly through narrow streets.',
        categories: ['culture', 'history', 'culinary'],
        geoLocation: { latitude: 35.0116, longitude: 135.7681 },
        priceRange: 3,
        bestTimeToVisit: 'October - November (Autumn foliage) & April (Cherry blossom)',
        rating: 4.9,
        culturalStory: {
            title: 'The Way of Tea (Chado)',
            narrative: 'In Kyoto, tea is not merely a beverage; it is a spiritual practice of mindfulness. Rooted in Zen Buddhism, the tea ceremony focuses on four principles: harmony (wa), respect (kei), purity (sei), and tranquility (jaku). Engaging in the ceremony invites guests to pause, quiet the mind, and experience the beauty of transient moments in clean, simple wooden tea houses.',
            historicalContext: 'Perfected in the 16th century by Sen no Rikyu in Kyoto, standardizing the rustic wabi-cha style.',
            culturalEtiquetteHints: [
                'Always remove your shoes before entering a tatami room.',
                'Rotate the tea bowl clockwise twice before drinking to avoid drinking from the front designs.'
            ]
        },
        hiddenGems: [
            {
                name: 'Otagi Nenbutsu-ji Temple',
                description: 'A secluded hillside temple hosting 1200 whimsical stone statues representing rakan (disciples of Buddha), each carved with a unique, playful facial expression.',
                locationDetails: 'Deep in the western Arashiyama district, accessible via a quiet forest walk.',
                accessibilityNotes: 'Includes gravel paths and stone steps; partial wheelchair access available with assistance.'
            }
        ],
        immersiveExperiences: [
            {
                title: 'Dawn Zen Meditation & Matcha Whispering',
                description: 'Sit with a resident monk in a sub-temple of Kennin-ji, learning breathing arts before grinding your own ceremonial matcha.',
                durationEstimate: '3 hours',
                localGuideRecommendation: true
            }
        ]
    },
    {
        id: 'dest-reykjavik-iceland',
        name: 'Reykjavik & The South Coast',
        tagline: 'Where hot fires fuse with frozen glaciers',
        country: 'Iceland',
        continent: 'Europe',
        imageUrl: 'https://images.unsplash.com/photo-1504829857797-ddff28127792?q=80&w=800&auto=format&fit=crop',
        imageAlt: 'Dynamic northern lights sweeping over a snow-clad church on a volcanic ridge near Reykjavik, Iceland',
        description: 'A gateway to the rawest elements of Earth. From steam-plumed geothermal fields and cascading basalt waterfalls to black sand shores and high-energy art scenes.',
        categories: ['adventure', 'nature', 'wellness'],
        geoLocation: { latitude: 64.1466, longitude: -21.9426 },
        priceRange: 4,
        bestTimeToVisit: 'September - March (Aurora season) & June - August (Midnight sun)',
        rating: 4.8,
        culturalStory: {
            title: 'The Huldufólk (Hidden People)',
            narrative: 'Icelandic folklore is rich with tales of Elves living in rocks and lava formations. Respect for these hidden beings is so deep that construction projects, including major roads, are often rerouted or paused to avoid disrupting elf dwellings. It represents the deeply rooted bond between Icelanders and their volatile, unpredictable natural environment.',
            historicalContext: 'Origins date back to the early Viking settlement, explaining geographical wonders through epic mythological sagas.',
            culturalEtiquetteHints: [
                'Do not litter or step on fragile volcanic moss, which takes decades to regenerate.'
            ]
        },
        hiddenGems: [
            {
                name: 'Seljavallalaug Secret Pool',
                description: 'Iceland’s oldest outdoor geothermal pool, built nestled deep in a narrow volcanic valley, collecting naturally warm water oozing out of hillsides.',
                locationDetails: 'Tucked off Route 1 near Skógar, requiring a 20-minute gorge hike.',
                accessibilityNotes: 'Requires navigating uneven rocky terrain and crossing a shallow stream.'
            }
        ],
        immersiveExperiences: [
            {
                title: 'Glacier Cave Blue Ice Trek',
                description: 'Explore the crystalline sub-glacial tunnels of Vatnajökull with a glaciologist, witnessing compressed ice glowing deep cobalt.',
                durationEstimate: '5 hours',
                localGuideRecommendation: true
            }
        ]
    },
    {
        id: 'dest-marrakech-morocco',
        name: 'Marrakech',
        tagline: 'A mosaic sensory dream of spices and song',
        country: 'Morocco',
        continent: 'Africa',
        imageUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=800&auto=format&fit=crop',
        imageAlt: 'Intricate geometric tilework radiating in a central courtyard of a historic riad in Marrakech, Morocco',
        description: 'A dizzying labyrinth of narrow alleys, aromatic spice pyramids, and vibrant souks enclosed within imposing clay-red ramparts.',
        categories: ['culture', 'culinary', 'history'],
        geoLocation: { latitude: 31.6295, longitude: -7.9811 },
        priceRange: 2,
        bestTimeToVisit: 'March - May & September - November',
        rating: 4.7,
        culturalStory: {
            title: 'Gnawa Echoes & Healing Rhythms',
            narrative: 'Gnawa music is a spiritual, rhythmic healing music that blends sub-Saharan African, Arabic, and Berber influences. Through hypnotic repetitions of metal castanets (qraqeb) and the low hum of the three-stringed lute (gimbri), performers create trance-like states. It served as a spiritual preservation tool for enslaved people and remains a vibrant pillar of local healing culture.',
            historicalContext: 'Formed by communities brought north through trans-Saharan trade routes dating back to the 11th century.',
            culturalEtiquetteHints: [
                'Ask permission before taking photos of street performers in Jemaa el-Fnaa; they expect a small tip.'
            ]
        },
        hiddenGems: [
            {
                name: 'Le Jardin Secret',
                description: 'An elegantly restored, historic 19th-century palace complex hosting two separate botanical gardens representing paradise as described in the Quran.',
                locationDetails: 'Located inside the busy Mouassine district of the Medina, behind tall sandstone walls.',
                accessibilityNotes: 'Mostly flat paths; paved and accessible, with quiet seating spots.'
            }
        ],
        immersiveExperiences: [
            {
                title: 'Medina Spice Secrets & Riad Bakehouse',
                description: 'Harvest fresh mint and spices from Medina gardens and learn to bake traditional flatbread (khobz) in a communal street wood-oven.',
                durationEstimate: '4 hours',
                localGuideRecommendation: true
            }
        ]
    }
];
