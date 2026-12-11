import { useEffect, useMemo, useState } from 'react'
import {
  FiBarChart2,
  FiBell,
  FiCalendar,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiFacebook,
  FiHeadphones,
  FiHome,
  FiInfo,
  FiInstagram,
  FiMap,
  FiMapPin,
  FiMenu,
  FiMessageCircle,
  FiPlayCircle,
  FiSearch,
  FiSend,
  FiStar,
  FiSun,
  FiUsers,
  FiX,
  FiYoutube,
} from 'react-icons/fi'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const fallbackDestinations = [
  {
    id: 1,
    name: 'Lake Hayq',
    location: 'Tehulderie',
    rating: '4.7',
    distance: '70 km',
    temperature: '18-24°C',
    category: 'Nature',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 2,
    name: 'Dessie Hayq Estifanos Monastery',
    location: 'Hayq',
    rating: '4.8',
    distance: '72 km',
    temperature: '18-22°C',
    category: 'Heritage',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 3,
    name: 'Borena-Saynt Worehimeno National Park',
    location: 'South Wollo',
    rating: '4.6',
    distance: '100 km',
    temperature: '16-22°C',
    category: 'Nature',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 4,
    name: 'Dessie Museum',
    location: 'Dessie',
    rating: '4.5',
    distance: '12 km',
    temperature: '20-26°C',
    category: 'Culture',
    image:
      'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=700&q=85',
  },
  {
    id: 5,
    name: 'Wore Ilu Historical Heritage',
    location: 'Wore Ilu',
    rating: '4.5',
    distance: '60 km',
    temperature: '17-23°C',
    category: 'Heritage',
    image:
      'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=700&q=85',
  },
]

const communityExperiences = [
  ['Village Hospitality', 'Share meals, stories and daily life with welcoming local families.', '⌂', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=85'],
  ['Community Craft', 'Meet artisans preserving weaving, pottery and traditional skills.', '✦', 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=700&q=85'],
  ['Local Farming', 'Discover highland agriculture and sustainable community livelihoods.', '♣', 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=700&q=85'],
  ['Community Tourism', 'Support locally managed routes, guides and conservation projects.', '◉', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=85'],
]

const showcaseDestinations = [
  {
    name: 'Lake Hayq (Hayq)',
    location: 'Hayq, South Wollo',
    rating: '4.7',
    distance: '70 km',
    temperature: '18-24°C',
    category: 'Lake',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Debre Hayq Estifanos Monastery',
    location: 'Debre Hayq, South Wollo',
    rating: '4.8',
    distance: '72 km',
    temperature: '18-22°C',
    category: 'Monastery',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Borena-Saynt Worehimeno National Park',
    location: 'Borena-Saynt, South Wollo',
    rating: '4.6',
    distance: '100 km',
    temperature: '16-22°C',
    category: 'National Park',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Dessie Museum',
    location: 'Dessie, South Wollo',
    rating: '4.5',
    distance: '12 km',
    temperature: '20-26°C',
    category: 'Museum',
    image: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Wore Ilu Historical Site',
    location: 'Wore Ilu, South Wollo',
    rating: '4.5',
    distance: '60 km',
    temperature: '17-23°C',
    category: 'Historical Site',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Wore Ilu Waterfall',
    location: 'Wore Ilu, South Wollo',
    rating: '4.7',
    distance: '61 km',
    temperature: '18-25°C',
    category: 'Waterfall',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=700&q=88',
  },
]

const destinationTabs = [
  ['All Destinations', 'all-destinations', '◉'],
  ['Natural Attractions', 'natural', '▲'],
  ['Historical Sites', 'historical', '▥'],
  ['Religious Sites', 'religious', '✦'],
  ['Cultural Attractions', 'cultural', '◉'],
  ['National Parks & Wildlife', 'wildlife', '♞'],
  ['Lakes', 'lakes', '≋'],
  ['Mountains', 'mountains', '▲'],
  ['Waterfalls', 'waterfalls', '▥'],
  ['Forests', 'forests', '♣'],
]

const tourPackages = [
  {
    name: 'South Wollo Heritage Tour',
    location: 'Dessie Zuria Woreda',
    duration: '1 Day',
    temperature: '18-24°C',
    rating: '4.8',
    price: '$45',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Waterfall Adventure Tour',
    location: 'Wore Ilu Woreda',
    duration: '1 Day',
    temperature: '17-23°C',
    rating: '4.7',
    price: '$35',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Nature & Hiking Tour',
    location: 'Guba Lafto Woreda',
    duration: '1 Day',
    temperature: '16-22°C',
    rating: '4.6',
    price: '$120',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Lake Hayq Tour',
    location: 'Tehulderie Woreda',
    duration: '1 Day',
    temperature: '18-24°C',
    rating: '4.5',
    price: '$30',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Cultural Tour',
    location: 'Dessie Woreda',
    duration: '1 Day',
    temperature: '17-23°C',
    rating: '4.4',
    price: '$40',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Wore Ilu Heritage Tour',
    location: 'Wore Ilu Woreda',
    duration: '1 Day',
    temperature: '17-23°C',
    rating: '4.7',
    price: '$40',
    category: 'Historical',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=700&q=85',
  },
]

const tourPackageTabs = [
  ['All Packages', '24', '◉'],
  ['Nature Tours', '3', '▲'],
  ['Cultural Tours', '7', '◉'],
  ['Adventure Tours', '5', '▲'],
  ['Historical Tours', '4', '▥'],
  ['Family Tours', '3', '♟'],
  ['Custom Tours', '4', '⌁'],
]

const hotels = [
  {
    name: 'South Wollo Paradise Hotel',
    location: 'Dessie Zuria Woreda',
    rating: '4.8',
    amenities: ['Free Wi-Fi', 'Restaurant'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Woreilu Resort Hotel',
    location: 'Woreilu Woreda',
    rating: '4.7',
    amenities: ['Free Wi-Fi', 'Swimming Pool'],
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Dessie Comfort Hotel',
    location: 'Dessie Woreda',
    rating: '4.6',
    amenities: ['Free Wi-Fi', 'Parking'],
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Guba Lafto Hotel',
    location: 'Guba Lafto Woreda',
    rating: '4.5',
    amenities: ['Free Wi-Fi', 'Restaurant'],
    image: 'https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Kurshe Hotel',
    location: 'Kurshe Woreda',
    rating: '4.4',
    amenities: ['Free Wi-Fi', 'Parking'],
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=85',
  },
]

const naturalGroups = [
  {
    title: 'Lakes of South Wollo',
    icon: '♒',
    items: [
      ['Lake Hayq', 'Tehulderie Woreda', '70 km', '18-24°C', '4.7', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=85'],
      ['Lake Logo', 'Tehulderie Woreda', '78 km', '18-24°C', '4.5', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=500&q=85'],
      ['Lake Ardibo', 'Kalu Woreda', '82 km', '19-24°C', '4.5', 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85'],
      ['Lake Haybar', 'Tehulderie Woreda', '45 km', '18-22°C', '4.4', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Mountains and Highland Landscapes',
    icon: '▲',
    items: [
      ['Mount Tossa', 'Ambasel Woreda', '5 km', '14-22°C', '4.8', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=85'],
      ['Yegof Mountain', 'Dessie', '15 km', '14-24°C', '4.6', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=500&q=85'],
      ['Karkur Saynt Highlands', 'Saynt Woreda', '25 km', '16-20°C', '4.2', 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Parks and Forests',
    icon: '♣',
    items: [
      ['Borena-Saynt Worehimeno National Park', 'South Wollo', '100 km', '13-19°C', '4.2', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=85'],
      ['Denkoro Forest', 'Saynt Woreda', '115 km', '14-19°C', '4.7', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=500&q=85'],
      ['Harego Forest', 'Dessie Area', '18 km', '15-21°C', '4.4', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=500&q=85'],
      ['Bededo Forest', 'South Wollo', '28 km', '15-21°C', '4.3', 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Waterfalls, Rivers and Wetlands',
    icon: '▥',
    items: [
      ['Beloch Waterfall', 'Dessie', '10 km', '16-22°C', '4.6', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=500&q=85'],
      ['Alansha Marsh', 'Tehulderie Woreda', '22 km', '15-21°C', '4.3', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=85'],
      ['Gerado River', 'Dessie Area', '12 km', '16-22°C', '4.2', 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=500&q=85'],
      ['Borena / Cheffa River', 'Kalu Woreda', '40 km', '18-25°C', '4.3', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=500&q=85'],
    ],
  },
]

const historicalGroups = [
  {
    title: 'Historical Palaces & Buildings',
    icon: '▥',
    items: [
      ['King Michael’s Palace', 'Dessie', '70 km', '18-24°C', '4.8', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Ayteyef Addarash Hall', 'Dessie', '12 km', '16-24°C', '4.6', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Museums & Cultural Heritage',
    icon: '▤',
    items: [
      ['Dessie Museum', 'Dessie', '12 km', '17-23°C', '4.7', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Wollo Cultural Centre', 'Dessie', '60 km', '17-23°C', '4.6', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Historical Monasteries',
    icon: '⛪',
    items: [
      ['Hayq Estifanos Monastery', 'Lake Hayq, Tehulderie', '70 km', '18-24°C', '4.9', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Gishen Debre Kerbe', 'Ambasel Woreda', '115 km', '14-20°C', '4.9', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
      ['Tedbabe Maryam', 'Ambasel Woreda', '120 km', '15-21°C', '4.7', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Abba Tsegie Dengil Monastery', 'Wegdi', '145 km', '14-20°C', '4.5', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Jiru Saint Arsama', 'Borena Saynt', '100 km', '16-22°C', '4.5', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Historical Churches',
    icon: '✝',
    items: [
      ['Dabra Salem St. George Church', 'Wore Ilu', '85 km', '16-22°C', '4.7', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Wore Ilu Mikael Church', 'Wore Ilu', '85 km', '16-22°C', '4.6', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
      ['Makana Silase Church', 'Wore Ilu', '90 km', '16-22°C', '4.5', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Tenta Mikael Church', 'Tenta', '75 km', '15-21°C', '4.6', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Aba Giorgis Ze Garcha Church', 'South Wollo', '100 km', '15-21°C', '4.5', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Battlefields & Heritage Sites',
    icon: '⚔',
    items: [
      ['Amba Mariam / Magdala Site', 'Tenta Woreda', '70 km', '18-22°C', '4.8', 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=500&q=85'],
      ['Tomb of Ato Getawdewos', 'Ambasel Woreda', '120 km', '15-21°C', '4.6', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Gishen Kidus Gabriel Church', 'Ambasel', '115 km', '14-19°C', '4.7', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Medhane Alem Church', 'Dessie', '12 km', '16-24°C', '4.6', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
    ],
  },
]

const religiousGroups = [
  {
    title: 'Famous Monasteries and Pilgrimage Sites',
    icon: '✝',
    items: [
      ['Hayq Estifanos Monastery', 'Lake Hayq, Tehulderie', '70 km', '18-24°C', '4.9', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Gishen Debre Kerbe Monastery', 'Ambasel Woreda', '115 km', '14-19°C', '4.9', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
      ['Tedbabe Maryam Monastery', 'Ambasel Woreda', '120 km', '15-21°C', '4.7', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Jiru Saint Arsama Monastery', 'Borena Saynt', '100 km', '16-20°C', '4.6', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Aba Giorgis Ze Garcha Monastery', 'South Wollo', '95 km', '16-22°C', '4.8', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
      ['Wore Ilu Kidane Mihret Monastery', 'Wore Ilu', '85 km', '15-21°C', '4.7', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Religious Churches',
    icon: '⛪',
    items: [
      ['St. Gabriel Cathedral Church', 'Dessie', '12 km', '16-23°C', '4.8', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Debre Mewi Kidane Mihret Church', 'Dessie', '14 km', '17-23°C', '4.7', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
      ['Gishen Kidus Gabriel Church', 'Ambasel', '115 km', '14-19°C', '4.8', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Historical Mosques and Islamic Shrines',
    icon: '☪',
    items: [
      ['Jamma Negus Mosque', 'Wore Ilu', '85 km', '15-21°C', '4.6', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=500&q=85'],
      ['Sheikh Hussein Jibril Shrine', 'Wegdi', '100 km', '15-21°C', '4.3', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Mejit Mosque', 'Kombolcha', '60 km', '19-25°C', '4.6', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Muslim Spiritual Retreats',
    icon: '☾',
    items: [
      ['Wollo Ziyara Centre', 'Dessie', '10 km', '17-23°C', '4.5', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=500&q=85'],
      ['Tenta Spiritual Heritage Site', 'Tenta', '70 km', '18-22°C', '4.4', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
    ],
  },
]

const culturalGroups = [
  {
    title: 'Cultural Museums & Cultural Centers',
    icon: '▤',
    items: [
      ['Dessie Museum', 'Dessie', '12 km', '17-23°C', '4.7', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Wollo Bahir Amba Cultural Center', 'Dessie', '15 km', '16-23°C', '4.8', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
      ['Wollo Danil Amba Cultural Hall', 'Dessie', '14 km', '16-23°C', '4.6', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Traditional Markets & Trading Centers',
    icon: '◫',
    items: [
      ['Dessie Traditional Market', 'Dessie', '10 km', '18-24°C', '4.6', 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=500&q=85'],
      ['Tenta Market', 'Tenta', '72 km', '15-21°C', '4.5', 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=500&q=85'],
      ['Kombolcha Traditional Market', 'Kombolcha', '22 km', '19-25°C', '4.6', 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=500&q=85'],
      ['Hayq Local Market', 'Hayq', '70 km', '18-24°C', '4.5', 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=500&q=85'],
      ['Wore Ilu Traditional Market', 'Wore Ilu', '85 km', '16-22°C', '4.6', 'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Traditional Cultural & Heritage Buildings',
    icon: '▥',
    items: [
      ['Ayteyef Addarash Hall', 'Dessie', '12 km', '16-24°C', '4.8', 'https://images.unsplash.com/photo-1524498250077-390f9e378fc0?auto=format&fit=crop&w=500&q=85'],
      ['King Michael’s Palace', 'Dessie', '11 km', '16-24°C', '4.9', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
      ['Traditional Wollo Heritage Buildings', 'Dessie', '14 km', '17-23°C', '4.6', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Traditional Music, Dance & Practices',
    icon: '♫',
    items: [
      ['Wollo Traditional Music', 'South Wollo', 'Regional', '16-23°C', '4.8', 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=500&q=85'],
      ['Wollo Traditional Dance', 'South Wollo', 'Regional', '16-23°C', '4.8', 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=500&q=85'],
      ['Traditional Wollo Coffee Ceremony', 'South Wollo', 'Regional', '16-23°C', '4.9', 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=500&q=85'],
      ['Wollo Clothing & Textiles', 'South Wollo', 'Regional', '16-23°C', '4.7', 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=500&q=85'],
      ['Wollo Traditional Wedding', 'South Wollo', 'Regional', '16-23°C', '4.8', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=500&q=85'],
    ],
  },
  {
    title: 'Food, Cuisine & Local Flavours',
    icon: '◇',
    items: [
      ['Wollo Culinary Heritage', 'Dessie', '12 km', '17-23°C', '4.8', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=500&q=85'],
      ['Traditional Injera Experience', 'South Wollo', 'Regional', '16-23°C', '4.7', 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=500&q=85'],
      ['Local Honey & Spices', 'Hayq', '70 km', '18-24°C', '4.6', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=500&q=85'],
    ],
  },
]

const wildlifeSpecies = [
  ['Ethiopian Wolf', 'Endemic canid', 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=500&q=85'],
  ['Gelada Baboon', 'Bleeding-heart Monkey', 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&w=500&q=85'],
  ['Menelik’s Bushbuck', 'Highland Antelope', 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=500&q=85'],
  ['Walia Ibex', 'Rare mountain goat', 'https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=500&q=85'],
  ['Highland Birdlife', 'Endemic & migratory', 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=500&q=85'],
]

const notableLakes = [
  {
    name: 'Lake Ardibo (Hardibo)',
    location: 'Kalu, Tehulderie',
    rating: '4.6',
    description: 'Serene crater lake known for rich wetland birdlife and scenic mountain surroundings.',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Lake Logo',
    location: 'Tehulderie / Worebabo',
    rating: '4.5',
    description: 'A serene highland water body ideal for tranquil eco-tourism and nature walks.',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Lake Haybar',
    location: 'Ambasel Woreda',
    rating: '4.4',
    description: 'Lush mountain-fringed lake known for agriculture, wildlife, wetlands, and picturesque valley views.',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Lake Golbo & Seasonal Wetlands',
    location: 'Ambasel / Dessie Zone',
    rating: '4.3',
    description: 'Seasonal water bodies with migratory birds and wetland biodiversity.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=85',
  },
]

const majorPeaks = [
  {
    name: 'Mount Tossa (Tosa)',
    location: 'Dessie',
    subtitle: 'Viewpoint & Trekking',
    rating: '4.9',
    description: 'Dessie’s iconic peak offering breathtaking panoramic vistas, hiking trails, waterfalls, and historic scenic lookouts over the city and valleys.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Mount Yegof',
    location: 'Kalu / Kombolcha',
    subtitle: 'Natural Forest Reserve',
    rating: '4.8',
    description: 'Dramatic mountain feature with lush indigenous forests, diverse wildlife, rich bird species, and excellent eco-hiking paths.',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=85',
  },
  {
    name: 'Tungi Mountain',
    location: 'Wegdi',
    subtitle: 'Rugged Escarpment',
    rating: '4.7',
    description: 'Remote imposing highland peak with sheer escarpments, traditional villages, and stunning sunrise and sunset vistas.',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=85',
  },
]

const parkPeaks = [
  ['Kabu Kora', 'Borena-Saynt', 'A dramatic volcanic peak', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=85'],
  ['Mossebit Mountain', 'Borena-Saynt', 'A scenic rocky ridge', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=500&q=85'],
  ['Galokab Mountain', 'Borena-Saynt', 'A remote alpine terrain', 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=500&q=85'],
  ['Shifooh Kora', 'Borena-Saynt', 'A striking valley view', 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=500&q=85'],
  ['Gulas Mountain', 'Borena-Saynt', 'An iconic highland summit', 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=500&q=85'],
]

const protectedForests = [
  {
    name: 'Yegof Forest',
    location: 'Kalu / Kombolcha',
    rating: '4.8',
    description: 'A majestic highland forest bordering Kombolcha, famous for dense indigenous juniper and diverse flora.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Degan Forest',
    location: 'Wegdi',
    rating: '4.6',
    description: 'A serene mountain forest reserve protecting native flora, walking trails and eco-tourism potential.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Harego Forest',
    location: 'Between Kalu and Dessie',
    rating: '4.5',
    description: 'A scenic forest reserve protecting highland watershed biodiversity, wildlife and serene trails.',
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=700&q=85',
  },
]

const waterfalls = [
  {
    name: 'Bora Bericha Waterfall',
    location: 'Guba Lafto Woreda',
    distance: '3.5 km',
    temperature: '18-24°C',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Dessie Waterfall',
    location: 'Dessie Zuria Woreda',
    distance: '5 km',
    temperature: '16-22°C',
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Mekane Yesus Waterfall',
    location: 'Wore Ilu Woreda',
    distance: '6 km',
    temperature: '17-23°C',
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Mareko Waterfall',
    location: 'Wore Ilu Woreda',
    distance: '7 km',
    temperature: '17-24°C',
    rating: '4.5',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=700&q=85',
  },
  {
    name: 'Yegof Waterfall',
    location: 'Kalu / Worebabo',
    distance: '8 km',
    temperature: '18-25°C',
    rating: '4.4',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=700&q=85',
  },
]

const serviceShowcaseCards = [
  {
    name: 'Lake Hayq Experience',
    location: 'Hayq, South Wollo',
    description: 'Explore the serene lake and historic island monastery.',
    rating: '4.8',
    category: 'Nature',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Debre Hayq Monastery',
    location: 'Debre Hayq, South Wollo',
    description: 'Discover sacred heritage and breathtaking views.',
    rating: '4.9',
    category: 'Heritage',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Borena-Saynt Park',
    location: 'Borena-Saynt, South Wollo',
    description: 'Wildlife, dramatic landscapes and guided adventure.',
    rating: '4.7',
    category: 'Wildlife',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Dessie Museum',
    location: 'Dessie, South Wollo',
    description: 'Explore history, culture and regional stories.',
    rating: '4.6',
    category: 'Culture',
    image: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Wore Ilu Historical Site',
    location: 'Wore Ilu, South Wollo',
    description: 'Walk through remarkable local heritage.',
    rating: '4.5',
    category: 'History',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Wore Ilu Waterfall',
    location: 'Wore Ilu, South Wollo',
    description: 'Experience nature at its most refreshing.',
    rating: '4.7',
    category: 'Waterfall',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=700&q=88',
  },
]

const servicePages = {
  'tourist-guide': {
    eyebrow: 'Local knowledge · Trusted expertise · Personal journeys',
    title: 'Tourist Guide Services',
    subtitle: 'Explore South Wollo with certified local guides',
    description: 'Discover hidden paths, cultural stories and memorable experiences with guides who know South Wollo best.',
    image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1800&q=90',
    accent: 'Find Your Guide',
    items: [
      ['Certified Local Guides', 'Experienced professionals with deep regional knowledge.', '♟'],
      ['Private & Group Tours', 'Flexible itineraries for solo visitors, families and groups.', '◉'],
      ['Culture & Heritage', 'Authentic stories at monasteries, palaces and communities.', '⌂'],
      ['Nature & Hiking', 'Safe routes through forests, mountains and waterfalls.', '▲'],
    ],
  },
  analytics: {
    eyebrow: 'Live insights · Tourism intelligence · Smarter decisions',
    title: 'Tourism Analytics & Reports',
    subtitle: 'Understand the growth of South Wollo tourism',
    description: 'Explore visitor trends, destination demand, bookings and regional tourism performance in one clear view.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=90',
    accent: 'Explore Insights',
    items: [
      ['Visitor Trends', 'Track seasonal demand and traveler behavior.', '↗'],
      ['Destination Insights', 'Compare interest across South Wollo attractions.', '◉'],
      ['Booking Performance', 'Monitor tours, hotels and service demand.', '▥'],
      ['Regional Reports', 'Export clear summaries for planning and growth.', '▤'],
    ],
  },
  support: {
    eyebrow: 'Always available · Local assistance · Visitor care',
    title: 'Visitor Support Services',
    subtitle: 'Reliable help throughout your South Wollo journey',
    description: 'Get practical support for travel planning, reservations, accessibility, safety and local information.',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1800&q=90',
    accent: 'Contact Support',
    items: [
      ['24/7 Visitor Help', 'Get assistance whenever you need it.', '◉'],
      ['Booking Assistance', 'Fast help with tours, hotels and itinerary changes.', '▥'],
      ['Travel & Safety', 'Local guidance for safe, comfortable travel.', '◆'],
      ['Accessibility Support', 'Clear assistance for visitors with specific needs.', '♿'],
    ],
  },
}

const touristGuides = [
  {
    name: 'Abebe Tadesse',
    specialty: 'Professional Tour Guide',
    experience: '5+ Years',
    language: 'Amharic',
    tours: '100+ Tours',
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Hiwet Alemu',
    specialty: 'Cultural & Heritage Guide',
    experience: '6+ Years',
    language: 'English, Amharic',
    tours: '120+ Tours',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Getachew Kebede',
    specialty: 'Nature & Hiking Guide',
    experience: '7+ Years',
    language: 'English, Amharic',
    tours: '90+ Tours',
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Selam Wonku',
    specialty: 'Heritage Tour Guide',
    experience: '6+ Years',
    language: 'English, Amharic',
    tours: '110+ Tours',
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Mekonnen Asnake',
    specialty: 'Travel Guide',
    experience: '5+ Years',
    language: 'English, Amharic',
    tours: '80+ Tours',
    rating: '4.6',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=88',
  },
  {
    name: 'Dagmawit Baye',
    specialty: 'Eco-Tourism Guide',
    experience: '7+ Years',
    language: 'English, Amharic',
    tours: '85+ Tours',
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=88',
  },
]

const qrDestinations = [
  ['Lake Hayq', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=500&q=85'],
  ['Debre Hayq Monastery', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85'],
  ['Wore Ilu Waterfall', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=500&q=85'],
  ['Dessie Museum', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85'],
]

const aiQuickActions = [
  ['Discover Destinations', '◉'],
  ['Book Hotels', '▤'],
  ['Tour Packages', '♟'],
  ['Check Weather', '☀'],
  ['GPS Navigation', '⌾'],
  ['Travel Alerts', '♟'],
]

const travelAlertCategories = [
  ['Weather Alerts', '☀', 'Get weather updates for your travel plan'],
  ['Travel Advisories', '◆', 'Know travel risks and safety alerts'],
  ['Road Conditions', '▥', 'Real-time road and route updates'],
  ['Events & Festivals', '▣', 'Do not miss local events and cultural festivals'],
  ['Tourism Updates', '▥', 'Latest news and announcements'],
  ['Emergency Alerts', '♟', 'Important emergency information'],
]

const latestTravelAlerts = [
  ['Pleasant Weather in South Wollo', 'Expect clear skies and comfortable temperatures this week.', '2h ago'],
  ['Road Open: Dessie – Wore Ilu', 'The road is now open for all vehicles.', '3h ago'],
  ['Wore Ilu Cultural Festival', 'Join us on August 25–27, 2026.', '5h ago'],
]

const weatherForecast = [
  ['Mon', 'Apr 28', '28° / 16°', 'Sunny', '☀'],
  ['Tue', 'Apr 29', '27° / 15°', 'Partly Cloudy', '🌤'],
  ['Wed', 'Apr 30', '25° / 14°', 'Light Rain', '🌧'],
  ['Thu', 'May 01', '27° / 15°', 'Sunny', '☀'],
  ['Fri', 'May 02', '26° / 15°', 'Partly Cloudy', '🌤'],
  ['Sat', 'May 03', '23° / 14°', 'Showers', '🌧'],
  ['Sun', 'May 04', '27° / 15°', 'Sunny', '☀'],
]

const nearbyAttractions = [
  ['Debre Hayq Monastery', '4.8', '2.5 km', 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=300&q=85'],
  ['Lake Hayq', '4.7', '8.0 km', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=300&q=85'],
  ['Wore Ilu Waterfall', '4.6', '12.3 km', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=300&q=85'],
]

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=90',
    kicker: 'Discover · Explore · Experience',
    title: 'Smart South Wollo',
    subtitle: 'An Integrated Web and Mobile Tourism',
    description: 'Discover the beauty of South Wollo—plan your trip, book services, and explore unforgettable destinations.',
  },
  {
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1800&q=90',
    kicker: 'Heritage · Culture · Story',
    title: 'Discover Living Heritage',
    subtitle: 'Sacred sites, timeless traditions, and local stories',
    description: 'Journey through South Wollo’s monasteries, historic places, and vibrant cultural communities.',
  },
  {
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=90',
    kicker: 'Adventure · Nature · Wonder',
    title: 'Explore the Highlands',
    subtitle: 'Wild landscapes, mountain trails, and hidden waterfalls',
    description: 'Experience the natural wonders of South Wollo with trusted local guides and smart travel tools.',
  },
]

const southWolloGallery = [
  {
    title: 'Living Culture',
    label: 'Culture',
    description: 'Community traditions, music and warm hospitality.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=88',
  },
  {
    title: 'Historic Palaces',
    label: 'Heritage',
    description: 'Remarkable architecture and stories carved through time.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=88',
  },
  {
    title: 'Sacred Sites',
    label: 'Religious',
    description: 'Monasteries and spiritual places of profound beauty.',
    image: 'https://images.unsplash.com/photo-1548625361-58a9b86aa83b?auto=format&fit=crop&w=900&q=88',
  },
  {
    title: 'Waterfall Wonders',
    label: 'Nature',
    description: 'Refresh your journey at South Wollo’s waterfalls.',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=88',
  },
  {
    title: 'Wild Highland Life',
    label: 'Wildlife',
    description: 'Wild landscapes and rare species in protected parks.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=88',
  },
]

const assistantQuickPrompts = [
  '3-day South Wollo itinerary from Dessie',
  'Trekking & highland tips for Borena Sayint',
  'Cultural etiquette & best time to visit Lake Hayq',
  'Hotels & local services near Kombolcha / Dessie',
]

const emergencyServices = [
  ['Debre Hayq Hospital', '2.5 km', '✚'],
  ['South Wollo Police Station', '3.2 km', '♟'],
  ['Fire Department', '4.1 km', '▥'],
]

const culturalPeopleHighlights = [
  ['Traditional Music & Dance', 'Rhythmic celebrations and living performance traditions.', '◉', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=85'],
  ['Local Handicrafts', 'Woven textiles, pottery, woodwork and artisan stories.', '✦', 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=700&q=85'],
  ['Festivals & Celebrations', 'Colorful community gatherings rooted in faith and heritage.', '▥', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=85'],
  ['Traditional Cuisine', 'Authentic flavors shared through welcoming local kitchens.', '♨', 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=85'],
]

const southWolloHistory = [
  ['Ancient Kingdoms', 'South Wollo has long been shaped by highland kingdoms, trade routes and strong local leadership.', 'Ancient Era', '◆'],
  ['Sacred Heritage', 'Monasteries, churches and pilgrimage traditions preserved knowledge, art and community identity.', 'Centuries of Faith', '✦'],
  ['Cultural Exchange', 'Markets and caravan routes connected communities across the Ethiopian highlands.', 'Historic Trade', '↗'],
  ['Modern South Wollo', 'Today, the region connects its deep heritage with education, tourism and sustainable growth.', 'Present Day', '◉'],
]

const travelTips = [
  ['Before You Travel', 'Check weather, permits, road conditions and the best season for your route.', '◉'],
  ['Respect Local Culture', 'Dress appropriately, ask permission before photos and follow community customs.', '✦'],
  ['Travel Safely', 'Keep valuables secure, share your itinerary and avoid isolated routes at night.', '◆'],
  ['Protect Nature', 'Stay on marked trails, avoid littering and respect wildlife and protected areas.', '♣'],
]

function ServicePage({ page }) {
  const service = servicePages[page]

  if (page === 'tourist-guide') {
    return (
      <section className="tourist-guide-page">
        <div className="tourist-guide-hero">
          <div className="tourist-guide-overlay" />
          <div className="tourist-guide-copy">
            <h1>South Wollo<br /><em>Tourist Guides</em></h1>
            <h2>Discover South Wollo with Expert Local Guides</h2>
            <p>Experience the beauty, culture and history of South Wollo<br />with knowledgeable and friendly guides.</p>
            <div className="tourist-guide-actions">
              <a href="#tourist-guides">Find a Guide <FiChevronRight /></a>
              <button type="button"><FiPlayCircle /> Watch Video</button>
            </div>
          </div>
          <div className="tourist-guide-script">Explore<br /><em>South Wollo...</em></div>
          <div className="tourist-guide-arrows">
            <button type="button" aria-label="Previous guide"><FiChevronLeft /></button>
            <button type="button" aria-label="Next guide"><FiChevronRight /></button>
          </div>
        </div>

        <div className="tourist-guide-content">
          <div className="tourist-guide-filterbar">
            <button type="button" className="active"><FiUsers /> All Guides (24)</button>
            <button type="button">Language <FiChevronDown /></button>
            <button type="button">Specialization <FiChevronDown /></button>
            <button type="button">Availability <FiChevronDown /></button>
            <button type="button">Rating <FiChevronDown /></button>
            <label>
              <FiCalendar />
              <input type="date" aria-label="Select guide date" />
            </label>
            <button type="button" className="tourist-guide-search"><FiSearch /> Search Guides <FiChevronRight /></button>
          </div>

          <div className="tourist-guide-grid" id="tourist-guides">
            {touristGuides.map((guide) => (
              <article className="tourist-guide-card" key={guide.name}>
                <div className="tourist-guide-image">
                  <img src={guide.image} alt={guide.name} />
                  <span className="tourist-guide-badge">★ Top Rated</span>
                  <b><FiStar /> {guide.rating}</b>
                </div>
                <div className="tourist-guide-body">
                  <h3>{guide.name} <span>✓</span></h3>
                  <p>{guide.specialty}</p>
                  <div><span>★ {guide.experience}</span><span>◉ {guide.language}</span></div>
                  <div><span>♟ {guide.tours}</span></div>
                  <button type="button">View Profile <FiChevronRight /></button>
                </div>
              </article>
            ))}
          </div>

          <div className="tourist-guide-panels">
            <article className="guide-map-panel">
              <div className="guide-map-heading"><FiMapPin /> Explore South Wollo on Map</div>
              <div className="guide-map-art">
                <span className="guide-map-pin one" />
                <span className="guide-map-pin two" />
                <span className="guide-map-pin three" />
                <span className="guide-map-pin four" />
                <span className="guide-map-pin five" />
                <strong>South Wollo</strong>
              </div>
              <button type="button">Open Map <FiChevronRight /></button>
            </article>

            <article className="guide-stats-panel">
              <div><FiUsers /> Guide Statistics</div>
              <strong>24 <small>Active Guides</small></strong>
              <strong>95% <small>Satisfaction Rate</small></strong>
              <div className="guide-stats-chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </article>

            <article className="guide-trust-panel">
              <div><FiUsers /> Why Choose Our Guides?</div>
              <span>✓ Local Expertise</span>
              <span>✓ Multilingual Support</span>
              <span>✓ Safe &amp; Reliable</span>
              <span>✓ Personalized Tours</span>
            </article>

            <article className="guide-assistant-panel">
              <div><FiMessageCircle /> AI Travel Assistant</div>
              <p>Need a guide?<br />I can help!</p>
              <div className="guide-assistant-avatar" aria-hidden="true">SW</div>
              <button type="button">Chat Now <FiChevronRight /></button>
            </article>
          </div>
        </div>
      </section>
    )
  }

  if (page === 'qr-tickets') {
    return (
      <section className="qr-ticket-page">
        <div className="qr-ticket-hero">
          <div className="qr-ticket-overlay" />
          <div className="qr-ticket-copy">
            <h1>South Wollo<br /><em>QR Tickets &amp; E-Pass</em></h1>
            <h2>Explore South Wollo with Smart &amp; Secure Digital Access</h2>
            <p>Get your QR ticket and E-Pass easily, enjoy hassle-free access<br />to destinations and attractions.</p>
            <div className="qr-ticket-actions">
              <a href="#qr-ticket-booking">Get QR Ticket <FiChevronRight /></a>
              <button type="button"><FiPlayCircle /> Watch Demo</button>
            </div>
          </div>
          <div className="qr-ticket-script">Discover<br /><em>South Wollo...</em></div>
          <div className="qr-ticket-arrows">
            <button type="button" aria-label="Previous QR pass"><FiChevronLeft /></button>
            <button type="button" aria-label="Next QR pass"><FiChevronRight /></button>
          </div>
        </div>

        <div className="qr-ticket-content">
          <div className="qr-ticket-main-grid">
            <article className="qr-pass-preview">
              <span>Secure • Fast • Reliable</span>
              <div className="qr-code-art" aria-label="Example South Wollo QR ticket">
                <i /><i /><i /><i /><i /><i /><i /><i /><i />
                <b>SW</b>
              </div>
              <strong>South Wollo<br />E-Pass</strong>
              <small>✓ Verified</small>
            </article>

            <article className="qr-ticket-booking" id="qr-ticket-booking">
              <h2><FiCalendar /> Book Your QR Ticket</h2>
              <div className="qr-ticket-steps">
                <span><b>1</b>Select Destination</span>
                <span><b>2</b>Choose Date</span>
                <span><b>3</b>Get QR Ticket</span>
                <span><b>4</b>Enjoy Your Tour</span>
              </div>
              <form onSubmit={(event) => event.preventDefault()} className="qr-ticket-form">
                <label>
                  <span><FiMapPin /> Select Destination</span>
                  <select defaultValue="">
                    <option value="" disabled>Choose a destination</option>
                    <option>Lake Hayq</option>
                    <option>Debre Hayq Estifanos Monastery</option>
                    <option>Borena-Saynt National Park</option>
                    <option>Wore Ilu Waterfall</option>
                  </select>
                </label>
                <label>
                  <span><FiCalendar /> Visit Date</span>
                  <input type="date" />
                </label>
                <label>
                  <span><FiUsers /> Visitors</span>
                  <select defaultValue="1">
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                  </select>
                </label>
                <button type="submit">Generate QR Ticket <FiChevronRight /></button>
              </form>
            </article>

            <article className="qr-benefits-panel">
              <h2>★ Key Benefits</h2>
              <span>✓ Fast &amp; Easy Access</span>
              <span>✓ Secure Verification</span>
              <span>✓ No Paper, Go Digital</span>
              <span>✓ Real-Time Validation</span>
              <span>✓ Better Tourism Experience</span>
              <div className="qr-phone-preview">
                <div className="qr-phone-screen">
                  <small>South Wollo</small>
                  <b>SW</b>
                  <span>VALID TICKET</span>
                </div>
              </div>
            </article>
          </div>

          <div className="qr-ticket-info-grid">
            <article className="qr-popular-panel">
              <div className="qr-info-heading"><FiMapPin /> Popular Destinations <button type="button">View All <FiChevronRight /></button></div>
              <div className="qr-popular-list">
                {qrDestinations.map(([name, image]) => (
                  <button type="button" key={name}><img src={image} alt="" /><span>{name}</span></button>
                ))}
              </div>
            </article>

            <article className="qr-bookings-panel">
              <div className="qr-info-heading"><FiClock /> Recent Bookings <button type="button">View All <FiChevronRight /></button></div>
              <div className="qr-booking-row"><span><b>Lake Hayq</b><small>Aug 25, 2026</small></span><em>Confirmed</em></div>
              <div className="qr-booking-row"><span><b>Wore Ilu Site</b><small>Aug 24, 2026</small></span><em className="pending">Pending</em></div>
              <div className="qr-booking-row"><span><b>Debre Hayq Monastery</b><small>Aug 23, 2026</small></span><em>Confirmed</em></div>
            </article>

            <article className="qr-travel-panel">
              <div className="qr-info-heading"><FiSun /> Travel Info</div>
              <div className="qr-weather"><strong>24°C</strong><span>☀</span><small>Mostly Sunny<br />H: 28° · L: 16°</small></div>
              <p><FiMapPin /> Lat: 11.9931° N<br />Lng: 39.5896° E</p>
              <button type="button">View Map <FiChevronRight /></button>
            </article>
          </div>
        </div>
      </section>
    )
  }

  if (page === 'ai-assistant') {
    return (
      <section className="ai-assistant-page">
        <div className="ai-assistant-hero">
          <div className="ai-assistant-overlay" />
          <div className="ai-assistant-copy">
            <h1>South Wollo<br /><em>AI Travel Assistant</em></h1>
            <h2>Your Smart Travel Companion in South Wollo</h2>
            <p>Get instant travel advice, discover hidden gems,<br />and plan your perfect journey.</p>
            <div className="ai-assistant-actions">
              <a href="#ai-chat">Start Chat Now <FiChevronRight /></a>
              <button type="button"><FiPlayCircle /> Watch Demo</button>
            </div>
          </div>
          <div className="ai-assistant-script">Explore<br /><em>South Wollo...</em></div>
          <div className="ai-assistant-arrows">
            <button type="button" aria-label="Previous assistant"><FiChevronLeft /></button>
            <button type="button" aria-label="Next assistant"><FiChevronRight /></button>
          </div>
        </div>

        <div className="ai-assistant-content">
          <div className="ai-assistant-main-grid">
            <article className="ai-welcome-panel">
              <div className="ai-robot-large" aria-hidden="true">
                <span>SW</span>
                <i>◉</i>
              </div>
              <div className="ai-welcome-message">
                <strong>Hello! 👋<br />I&apos;m your South Wollo AI Travel Assistant.</strong>
                <p>How can I help you today?</p>
              </div>
              <div className="ai-welcome-options">
                <span>Plan Your Trip</span>
                <span>Find Destinations</span>
                <span>Book Services</span>
                <span>Get Travel Tips</span>
              </div>
            </article>

            <article className="ai-chat-panel" id="ai-chat">
              <div className="ai-chat-heading">
                <div><span>SW</span><strong>South Wollo AI</strong><small>Online · Ready to help</small></div>
                <button type="button" aria-label="Chat options">•••</button>
              </div>
              <div className="ai-quick-actions">
                {aiQuickActions.map(([label, icon]) => (
                  <button type="button" key={label}><span>{icon}</span>{label}</button>
                ))}
              </div>
              <div className="ai-chat-thread">
                <div className="ai-chat-message assistant">
                  <span>SW</span>
                  <p><strong>Welcome to South Wollo! 👋</strong><br />Where would you like to go? You can ask me anything about travel in South Wollo.</p>
                </div>
                <div className="ai-chat-message user">
                  <p>Show me the best places to visit.</p>
                </div>
                <div className="ai-chat-message assistant compact">
                  <span>SW</span>
                  <p>Try Lake Hayq, Debre Hayq Monastery, Borena-Saynt National Park, and Wore Ilu Waterfall.</p>
                </div>
              </div>
              <form className="ai-chat-input" onSubmit={(event) => event.preventDefault()}>
                <input type="text" placeholder="Type your message..." aria-label="Message the South Wollo AI assistant" />
                <button type="submit" aria-label="Send message"><FiSend /></button>
              </form>
            </article>

            <article className="ai-benefits-panel">
              <h2>Travel Smart with AI</h2>
              <span>✓ Personalized Travel Plans</span>
              <span>✓ Real-time Information</span>
              <span>✓ Local Recommendations</span>
              <span>✓ Voice Support</span>
              <div className="ai-benefit-image">
                <img src="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=85" alt="South Wollo waterfall" />
                <strong>Explore Now <FiChevronRight /></strong>
              </div>
            </article>
          </div>

          <div className="ai-assistant-panels">
            <article className="ai-map-panel">
              <div><FiMapPin /> South Wollo on Map</div>
              <div className="ai-map-art">
                <span className="ai-map-pin one" />
                <span className="ai-map-pin two" />
                <span className="ai-map-pin three" />
                <span className="ai-map-pin four" />
                <strong>South Wollo</strong>
              </div>
              <button type="button">Open Map <FiChevronRight /></button>
            </article>

            <article className="ai-weather-panel">
              <div><FiSun /> Current Weather</div>
              <div><strong>24°C</strong><span>☀</span></div>
              <p>Mostly Sunny<br />H: 28° · L: 16°</p>
              <button type="button">View Forecast <FiChevronRight /></button>
            </article>

            <article className="ai-season-panel">
              <div><FiCalendar /> Best Time to Visit</div>
              <strong>October - March</strong>
              <p>Dry season for travel, trekking and photography.</p>
              <button type="button">Travel Tips <FiChevronRight /></button>
            </article>

            <article className="ai-why-panel">
              <div><FiUsers /> Why Choose Our AI Assistant?</div>
              <span>✓ Fast &amp; Accurate</span>
              <span>✓ Local Knowledge</span>
              <span>✓ 24/7 Support</span>
            </article>

            <article className="ai-social-panel">
              <div><FiSend /> Stay Connected</div>
              <div><FiFacebook /><FiSend /><FiYoutube /><FiInstagram /></div>
            </article>
          </div>
        </div>
      </section>
    )
  }

  if (page === 'travel-alerts') {
    return (
      <section className="travel-alerts-page">
        <div className="travel-alerts-hero">
          <div className="travel-alerts-overlay" />
          <div className="travel-alerts-copy">
            <h1>South Wollo<br /><em>Travel Alerts &amp; Notifications</em></h1>
            <h2>Stay Informed, Travel Safely</h2>
            <p>Get real-time alerts on weather, road conditions, events,<br />and important travel updates in South Wollo.</p>
            <div className="travel-alerts-actions">
              <a href="#latest-alerts">Subscribe for Alerts <FiChevronRight /></a>
              <button type="button"><FiBell /> View Notifications</button>
            </div>
          </div>
          <div className="travel-alerts-script">Be Informed...<br /><em>Explore More...</em></div>
          <div className="travel-alerts-arrows">
            <button type="button" aria-label="Previous alert"><FiChevronLeft /></button>
            <button type="button" aria-label="Next alert"><FiChevronRight /></button>
          </div>
        </div>

        <div className="travel-alerts-content">
          <div className="travel-alert-categories">
            {travelAlertCategories.map(([title, icon, description]) => (
              <button type="button" key={title}>
                <span>{icon}</span>
                <strong>{title}</strong>
                <small>{description}</small>
              </button>
            ))}
          </div>

          <div className="travel-alert-main-grid">
            <article className="latest-alerts-panel" id="latest-alerts">
              <div className="travel-alert-heading"><FiBell /> Latest Alerts <button type="button">View All <FiChevronRight /></button></div>
              {latestTravelAlerts.map(([title, description, time]) => (
                <div className="latest-alert-row" key={title}>
                  <span className="latest-alert-icon">{title.startsWith('Pleasant') ? '☀' : title.startsWith('Road') ? '▥' : '▣'}</span>
                  <div><strong>{title}</strong><p>{description}</p></div>
                  <span className="latest-alert-time">{time} <FiChevronRight /></span>
                </div>
              ))}
            </article>

            <article className="alert-subscription-panel">
              <div>
                <h2>Stay Connected<br /><em>Get Instant Alerts!</em></h2>
                <span>✓ Weather Forecast</span>
                <span>✓ Travel Advisories</span>
                <span>✓ Event Updates</span>
                <span>✓ Safety Notifications</span>
                <button type="button"><FiBell /> Enable Notifications</button>
              </div>
              <div className="alert-phone-preview" aria-hidden="true">
                <span>South Wollo</span>
                <strong>SW</strong>
                <small>Pleasant Weather<br />in South Wollo</small>
              </div>
            </article>

            <article className="alert-tools-panel">
              <div className="travel-alert-heading"><FiMap /> Quick Tools</div>
              <div className="alert-tools-grid">
                <button type="button"><span>☀</span>Weather</button>
                <button type="button"><span>⌾</span>Live Map</button>
                <button type="button"><span>◆</span>Safety</button>
                <button type="button"><span>♟</span>Alerts</button>
                <button type="button"><span>↗</span>Share</button>
                <button type="button"><span>◉</span>Contact Us</button>
                <button type="button"><span>?</span>Help</button>
                <button type="button"><span>⚙</span>Settings</button>
              </div>
            </article>
          </div>

          <div className="travel-alert-panels">
            <article className="alert-map-panel">
              <div><FiMapPin /> South Wollo on Map</div>
              <div className="alert-map-art">
                <span className="alert-map-pin one" />
                <span className="alert-map-pin two" />
                <span className="alert-map-pin three" />
                <span className="alert-map-pin four" />
                <strong>South Wollo</strong>
              </div>
              <button type="button">Open Map <FiChevronRight /></button>
            </article>

            <article className="alert-analytics-panel">
              <div><FiBarChart2 /> Tourism Analytics</div>
              <strong>25K+ <small>Visitors</small></strong>
              <div className="alert-chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </article>

            <article className="alert-newsletter-panel">
              <div><FiBell /> Subscribe for Updates</div>
              <small>Get the latest news &amp; alerts</small>
              <form onSubmit={(event) => event.preventDefault()}>
                <input type="email" required placeholder="Your email address" aria-label="Email address" />
                <button type="submit">Subscribe</button>
              </form>
            </article>

            <article className="alert-social-panel">
              <div><FiSend /> Follow Us</div>
              <div><FiFacebook /><FiSend /><FiYoutube /><FiInstagram /></div>
            </article>
          </div>
        </div>
      </section>
    )
  }

  if (page === 'weather') {
    return (
      <section className="weather-page">
        <div className="weather-hero">
          <div className="weather-overlay" />
          <div className="weather-copy">
            <h1>South Wollo<br /><em>Weather &amp; Best Time to Visit</em></h1>
            <h2>Discover the perfect time to explore South Wollo</h2>
            <p>With accurate weather forecasts and travel recommendations.</p>
            <div className="weather-actions">
              <a href="#weather-dashboard">☀ Check Weather Now <FiChevronRight /></a>
              <button type="button"><FiCalendar /> View Seasonal Guide</button>
            </div>
          </div>
          <div className="weather-script">Experience<br /><em>South Wollo...</em></div>
          <div className="weather-arrows">
            <button type="button" aria-label="Previous weather"><FiChevronLeft /></button>
            <button type="button" aria-label="Next weather"><FiChevronRight /></button>
          </div>
        </div>

        <div className="weather-content" id="weather-dashboard">
          <div className="weather-top-grid">
            <article className="current-weather-panel">
              <h2>Current Weather<br />in South Wollo</h2>
              <div className="current-weather-main">
                <span>☀</span>
                <strong>24°C</strong>
                <p>Mostly Sunny<br />H: 28° &nbsp; L: 16°</p>
              </div>
              <div className="current-weather-meta">
                <span>💧 Humidity<br /><b>52%</b></span>
                <span>≋ Wind<br /><b>12 km/h</b></span>
                <span>☀ Sunrise<br /><b>6:12 AM</b></span>
              </div>
              <small><FiMapPin /> South Wollo, Ethiopia</small>
            </article>

            <article className="weather-forecast-panel">
              <div className="weather-panel-heading">
                <h2><FiCalendar /> 7-Day Weather Forecast</h2>
                <button type="button">View Full Forecast <FiChevronRight /></button>
              </div>
              <div className="weather-forecast-grid">
                {weatherForecast.map(([day, date, temperature, condition, icon]) => (
                  <div className="weather-day" key={day}>
                    <strong>{day}</strong>
                    <small>{date}</small>
                    <span>{icon}</span>
                    <b>{temperature}</b>
                    <small>{condition}</small>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="weather-insights-grid">
            <article className="best-time-panel">
              <div><FiCalendar /> Best Time to Visit</div>
              <h2>✓ October – March</h2>
              <strong>(Dry &amp; Pleasant)</strong>
              <p>The best time to explore South Wollo with clear skies and comfortable temperatures.</p>
            </article>

            <article className="travel-seasons-panel">
              <div><FiSun /> Travel Seasons</div>
              <span><b>☀ Peak Season</b><small>Oct – Mar</small></span>
              <span><b>🌤 Shoulder Season</b><small>Apr – Jun</small></span>
              <span><b>🌧 Low Season</b><small>Jul – Aug</small></span>
            </article>

            <article className="weather-insights-panel">
              <div><FiInfo /> Weather Insights</div>
              <span>✓ Pleasant climate throughout the year</span>
              <span>✓ Best for hiking and outdoor activities</span>
              <span>✓ Carry a light jacket for cooler evenings</span>
            </article>

            <article className="weather-map-panel">
              <div><FiMapPin /> South Wollo Map</div>
              <div className="weather-map-art">
                <span className="weather-map-pin one" />
                <span className="weather-map-pin two" />
                <span className="weather-map-pin three" />
                <span className="weather-map-pin four" />
                <strong>South Wollo</strong>
              </div>
              <button type="button">Explore Map <FiChevronRight /></button>
            </article>
          </div>
        </div>
      </section>
    )
  }

  if (page === 'gps-navigation') {
    return (
      <section className="gps-navigation-page">
        <div className="gps-navigation-hero">
          <div className="gps-navigation-overlay" />
          <div className="gps-navigation-copy">
            <h1>South Wollo<br /><em>GPS Navigation</em></h1>
            <h2>Find Your Way, Explore South Wollo with Confidence</h2>
            <p>Get accurate directions, explore nearby destinations,<br />and enjoy a smooth travel experience.</p>
            <div className="gps-navigation-actions">
              <a href="#gps-route">Start Navigation <FiChevronRight /></a>
              <button type="button"><FiMap /> View Map</button>
            </div>
          </div>
          <div className="gps-navigation-script">Navigate...<br /><em>Explore More...</em></div>
          <div className="gps-navigation-arrows">
            <button type="button" aria-label="Previous navigation"><FiChevronLeft /></button>
            <button type="button" aria-label="Next navigation"><FiChevronRight /></button>
          </div>
        </div>

        <div className="gps-navigation-content">
          <div className="gps-navigation-main-grid">
            <article className="gps-route-panel" id="gps-route">
              <h2><FiMapPin /> Plan Your Route</h2>
              <label>
                <span>From</span>
                <div><FiMapPin /><select defaultValue=""><option value="" disabled>Your Location</option><option>Dessie</option><option>Kombolcha</option><option>Wore Ilu</option></select></div>
              </label>
              <label>
                <span>To</span>
                <div><FiSend /><select defaultValue=""><option value="" disabled>Select Destination</option><option>Lake Hayq</option><option>Debre Hayq Monastery</option><option>Borena-Saynt National Park</option></select></div>
              </label>
              <div className="gps-travel-modes">
                <button type="button" className="active"><span>▥</span>Car</button>
                <button type="button"><span>♞</span>Bike</button>
                <button type="button"><span>♟</span>Walking</button>
                <button type="button"><span>▤</span>Public Transit</button>
              </div>
              <button type="button" className="gps-directions-button"><FiSend /> Get Directions <FiChevronRight /></button>
            </article>

            <article className="gps-map-panel">
              <div className="gps-map-tabs"><button type="button" className="active">Map</button><button type="button">Satellite</button></div>
              <div className="gps-map-art">
                <span className="gps-route-line line-one" />
                <span className="gps-route-line line-two" />
                <span className="gps-map-pin start">Your Location</span>
                <span className="gps-map-pin destination">Debre Hayq<br />Monastery</span>
                <span className="gps-route-summary">42 min<br /><small>26.5 km</small></span>
              </div>
              <span className="gps-live-status">● Live Navigation Active</span>
              <div className="gps-map-controls"><button type="button">+</button><button type="button">−</button><button type="button">◎</button></div>
            </article>

            <div className="gps-side-panels">
              <article className="gps-nearby-panel">
                <div><FiStar /> Nearby Attractions <button type="button">View All <FiChevronRight /></button></div>
                {nearbyAttractions.map(([name, rating, distance, image]) => (
                  <button type="button" className="gps-nearby-item" key={name}>
                    <img src={image} alt="" />
                    <span><strong>{name}</strong><small>★ {rating} &nbsp; ↔ {distance}</small></span>
                    <FiChevronRight />
                  </button>
                ))}
              </article>

              <article className="gps-features-panel">
                <div><FiSend /> Navigation Features</div>
                <span>✓ Real-time Traffic</span>
                <span>✓ Offline Maps</span>
                <span>✓ Voice Guidance</span>
                <span>✓ Route Optimization</span>
                <span>✓ Nearby Places</span>
              </article>
            </div>
          </div>

          <div className="gps-support-grid">
            <article className="gps-map-summary">
              <div><FiMapPin /> South Wollo on Map</div>
              <div className="gps-mini-map">
                <span className="gps-mini-pin one" />
                <span className="gps-mini-pin two" />
                <span className="gps-mini-pin three" />
                <span className="gps-mini-pin four" />
              </div>
              <button type="button">Open Map <FiChevronRight /></button>
            </article>

            <article className="gps-tips-panel">
              <div><FiSun /> Travel Tips</div>
              <span>✓ Check weather before travel</span>
              <span>✓ Use main roads</span>
              <span>✓ Respect local culture</span>
              <span>✓ Keep belongings safe</span>
            </article>

            <article className="gps-weather-panel">
              <div><FiSun /> Current Weather</div>
              <div><strong>24°C</strong><span>☀</span></div>
              <p>Mostly Sunny<br />H: 28° · L: 16°</p>
              <button type="button">View Forecast <FiChevronRight /></button>
            </article>

            <article className="gps-support-panel">
              <div><FiHeadphones /> Travel Support</div>
              <strong>24/7 Support</strong>
              <p>(+251) 914 123 456</p>
              <button type="button">Contact Us <FiChevronRight /></button>
            </article>

            <article className="gps-assistant-panel">
              <div><FiMessageCircle /> AI Travel Assistant</div>
              <p>Need help?<br />Ask me!</p>
              <div aria-hidden="true">SW</div>
              <button type="button">Chat Now <FiChevronRight /></button>
            </article>
          </div>
        </div>
      </section>
    )
  }

  if (page === 'emergency-support') {
    return (
      <section className="emergency-support-page">
        <div className="emergency-support-hero">
          <div className="emergency-support-overlay" />
          <div className="emergency-support-copy">
            <h1>South Wollo<br /><em>Emergency Support</em></h1>
            <h2>Your Safety is Our Priority!</h2>
            <p>Get immediate help and support during your visit to South Wollo<br />with our 24/7 emergency services.</p>
            <div className="emergency-support-actions">
              <a href="tel:+251960886793">Emergency Helpline <FiChevronRight /></a>
              <button type="button"><FiInfo /> Safety Tips</button>
            </div>
          </div>
          <div className="emergency-support-script">Travel Safe...<br /><em>Explore More...</em></div>
          <div className="emergency-support-arrows">
            <button type="button" aria-label="Previous emergency support"><FiChevronLeft /></button>
            <button type="button" aria-label="Next emergency support"><FiChevronRight /></button>
          </div>
        </div>

        <div className="emergency-support-content">
          <div className="emergency-primary-grid">
            <article className="emergency-hotline-panel">
              <div><span>☎</span><strong>Emergency Helpline</strong></div>
              <h2>+251 960 886 793</h2>
              <p><i /> 24/7 Available</p>
              <a href="tel:+251960886793">☎ Call Now</a>
              <div className="emergency-hotline-avatar" aria-hidden="true">☎</div>
            </article>

            <article className="emergency-action-card">
              <span className="emergency-action-icon report">!</span>
              <h3>Report Emergency</h3>
              <p>Report incidents or request help</p>
              <button type="button">Report Now <FiChevronRight /></button>
            </article>

            <article className="emergency-action-card">
              <span className="emergency-action-icon medical">✚</span>
              <h3>Get Medical Help</h3>
              <p>Find nearby medical facilities</p>
              <button type="button">Find Hospital <FiChevronRight /></button>
            </article>

            <article className="emergency-action-card">
              <span className="emergency-action-icon alert">!</span>
              <h3>Safety Alerts</h3>
              <p>Get latest safety updates</p>
              <button type="button">View Alerts <FiChevronRight /></button>
            </article>

            <article className="emergency-action-card">
              <span className="emergency-action-icon support">◉</span>
              <h3>Contact Local Support</h3>
              <p>Talk to a local support team</p>
              <a href="tel:+251960886793">Contact Us <FiChevronRight /></a>
            </article>
          </div>

          <div className="emergency-support-grid">
            <article className="emergency-map-panel">
              <div><FiMapPin /> Safety Map – South Wollo <button type="button">View Full Map <FiChevronRight /></button></div>
              <div className="emergency-map-art">
                <span className="emergency-map-pin one" />
                <span className="emergency-map-pin two" />
                <span className="emergency-map-pin three" />
                <span className="emergency-map-pin four" />
                <span className="emergency-map-pin five" />
                <strong>South Wollo<br />Safe &amp; Secure</strong>
              </div>
            </article>

            <article className="emergency-tips-panel">
              <div><FiInfo /> Emergency Tips</div>
              <span>✓ Keep your belongings safe</span>
              <span>✓ Follow local instructions</span>
              <span>✓ Avoid travelling at night</span>
              <span>✓ In case of emergency, call <b>+251 960 886 793</b></span>
              <div className="emergency-shield" aria-hidden="true">◆<small>Your Safety<br />Our Priority</small></div>
            </article>

            <article className="emergency-services-panel">
              <div><FiMapPin /> Nearby Emergency Services</div>
              {emergencyServices.map(([name, distance, icon]) => (
                <div className="emergency-service-row" key={name}>
                  <span>{icon}</span>
                  <strong>{name}<small>{distance}</small></strong>
                  <button type="button">Get Directions <FiChevronRight /></button>
                </div>
              ))}
            </article>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="service-page">
      <div className="service-hero" style={{ '--service-image': `url("${service.image}")` }}>
        <div className="service-hero-overlay" />
        <div className="service-hero-copy">
          <span>{service.eyebrow}</span>
          <h1>{service.title}</h1>
          <h2>{service.subtitle}</h2>
          <p>{service.description}</p>
          <a href="#service-options">{service.accent} <FiChevronRight /></a>
        </div>
      </div>
      <div className="service-options" id="service-options">
        <div className="service-options-heading">
          <div>
            <span>Designed for South Wollo visitors</span>
            <h2>Professional support, every step of the way</h2>
          </div>
          <p>Reliable local expertise, clear information and a smooth visitor experience.</p>
        </div>
        <div className="service-options-grid">
          {service.items.map(([title, description, icon]) => (
            <article className="service-option-card" key={title}>
              <span>{icon}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <button type="button">Learn more <FiChevronRight /></button>
            </article>
          ))}
        </div>
        <div className="service-cta">
          <div>
            <span>Ready to begin?</span>
            <h2>Plan a smarter South Wollo experience.</h2>
          </div>
          <a href="#contact">Speak to our team <FiChevronRight /></a>
        </div>
      </div>
    </section>
  )
}

function Brand({ compact = false }) {
  return (
    <a className={`brand ${compact ? 'compact' : ''}`} href="#top">
      <span className="brand-emblem">
        <span className="mountain">▲</span>
        <span className="lake">≈</span>
      </span>
      <span className="brand-name">
        South Wollo
        <strong>Smart Tourism Hub</strong>
      </span>
    </a>
  )
}

function App() {
  const [destinations, setDestinations] = useState(fallbackDestinations)
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [destinationMenuOpen, setDestinationMenuOpen] = useState(false)
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false)
  const [aboutMenuOpen, setAboutMenuOpen] = useState(false)
  const [analyticsMenuOpen, setAnalyticsMenuOpen] = useState(false)
  const [page, setPage] = useState('home')
  const [heroSlide, setHeroSlide] = useState(0)
  const [headerScrolled, setHeaderScrolled] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [pageTransitioning, setPageTransitioning] = useState(false)
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false)
  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantInput, setAssistantInput] = useState('')
  const [assistantLoading, setAssistantLoading] = useState(false)
  const [assistantMessages, setAssistantMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your South Wollo travel assistant. Ask me about destinations, trekking, culture, local services or a practical itinerary.',
      actions: [],
    },
  ])
  const [language, setLanguage] = useState(() => localStorage.getItem('south-wollo-language') || 'English')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('south-wollo-theme') === 'dark')
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const [heroPaused, setHeroPaused] = useState(false)
  const [heroDirection, setHeroDirection] = useState(1)
  const [heroTouchStart, setHeroTouchStart] = useState(null)

  const navigate = (nextPage) => {
    if (nextPage === page) {
      setDestinationMenuOpen(false)
      setServicesMenuOpen(false)
      setAboutMenuOpen(false)
      setAnalyticsMenuOpen(false)
      setMenuOpen(false)
      return
    }
    setPageTransitioning(true)
    window.setTimeout(() => {
      setPage(nextPage)
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
    }, 240)
    window.setTimeout(() => setPageTransitioning(false), 620)
    setDestinationMenuOpen(false)
    setServicesMenuOpen(false)
    setAboutMenuOpen(false)
    setMenuOpen(false)
  }

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setInitialLoading(false), 1150)
    return () => window.clearTimeout(loaderTimer)
  }, [])

  useEffect(() => {
    fetch(`${API_URL}/api/destinations`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(({ data }) => {
        if (Array.isArray(data) && data.length) {
          setDestinations(
            data.map((item, index) => ({
              ...fallbackDestinations[index % fallbackDestinations.length],
              ...item,
            })),
          )
        }
      })
      .catch(() => {
        // The curated fallback keeps the site useful when the API is unavailable.
      })
  }, [])

  useEffect(() => {
    const closeMenus = (event) => {
      if (!event.target.closest('.destination-nav, .services-nav, .about-nav, .analytics-nav')) {
        setDestinationMenuOpen(false)
        setServicesMenuOpen(false)
        setAboutMenuOpen(false)
        setAnalyticsMenuOpen(false)
      }
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setDestinationMenuOpen(false)
        setServicesMenuOpen(false)
        setAboutMenuOpen(false)
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', closeMenus)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeMenus)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [])

  useEffect(() => {
    document.title =
      page === 'home'
        ? 'Smart South Wollo | Tourism Explorer'
        : `${page.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())} | Smart South Wollo`
  }, [page])

  useEffect(() => {
    if (page !== 'home' || heroPaused) return undefined
    const timer = window.setInterval(() => {
      setHeroDirection(1)
      setHeroSlide((current) => (current + 1) % heroSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [page, heroPaused])

  useEffect(() => {
    const handleScroll = () => setHeaderScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    localStorage.setItem('south-wollo-theme', darkMode ? 'dark' : 'light')
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('south-wollo-language', language)
  }, [language])

  useEffect(() => {
    if (page !== 'home' || typeof IntersectionObserver === 'undefined') return undefined

    const revealElements = document.querySelectorAll('.home-reveal')
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -35px' },
    )
    revealElements.forEach((element) => revealObserver.observe(element))

    const counters = document.querySelectorAll('[data-counter]')
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const element = entry.target
          const target = Number(element.dataset.counter)
          const suffix = element.dataset.suffix || ''
          const duration = 1100
          const startedAt = performance.now()
          const updateCounter = (now) => {
            const progress = Math.min((now - startedAt) / duration, 1)
            const eased = 1 - (1 - progress) ** 3
            element.textContent = `${Math.round(target * eased)}${suffix}`
            if (progress < 1) requestAnimationFrame(updateCounter)
          }
          requestAnimationFrame(updateCounter)
          counterObserver.unobserve(element)
        })
      },
      { threshold: 0.6 },
    )
    counters.forEach((counter) => counterObserver.observe(counter))

    return () => {
      revealObserver.disconnect()
      counterObserver.disconnect()
    }
  }, [page])

  const visibleDestinations = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return destinations
    return destinations.filter((item) =>
      `${item.name} ${item.location} ${item.category}`.toLowerCase().includes(query),
    )
  }, [destinations, search])

  const sendAssistantMessage = async (message) => {
    const text = message.trim()
    if (!text || assistantLoading) return

    setAssistantMessages((current) => [...current, { role: 'user', text, actions: [] }])
    setAssistantInput('')
    setAssistantLoading(true)

    try {
      const response = await fetch(`${API_URL}/api/assistant/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      if (!response.ok) throw new Error('Assistant request failed')
      const { data } = await response.json()
      setAssistantMessages((current) => [
        ...current,
        { role: 'assistant', text: data.answer, actions: data.actions || [] },
      ])
    } catch {
      setAssistantMessages((current) => [
        ...current,
        {
          role: 'assistant',
          text: 'The assistant is temporarily unavailable. Please try again or contact our South Wollo tourism team.',
          actions: ['Explore Destinations'],
        },
      ])
    } finally {
      setAssistantLoading(false)
    }
  }

  return (
    <div className="app">
      <div className={`page-loader ${initialLoading ? 'active' : ''}`} aria-hidden={!initialLoading}>
        <div className="page-loader-logo">
          <span className="brand-emblem"><span className="mountain">▲</span><span className="lake">≈</span></span>
          <strong>South Wollo</strong>
          <small>Smart Tourism Hub</small>
        </div>
        <div className="page-loader-line"><i /></div>
      </div>
      <div className={`page-transition ${pageTransitioning ? 'active' : ''}`} aria-hidden="true">
        <span>South Wollo</span>
        <small>Discover · Explore · Experience</small>
      </div>
      <div className="utility-bar">
        <div className="utility-inner">
          <a href="tel:+251960886793">☎ +251 960 886 793</a>
          <a href="mailto:info@southwollo.tour.et">✉ info@southwollo.tour.et</a>
          <a href="#gps-navigation" onClick={() => navigate('gps-navigation')}><FiMapPin /> South Wollo, Ethiopia</a>
          <button type="button" className="utility-weather utility-right" onClick={() => navigate('weather')}><FiSun /> 24°C | Mostly Sunny</button>
          <div className="utility-language-wrap">
            <button type="button" className="utility-language" aria-expanded={languageMenuOpen} onClick={() => setLanguageMenuOpen((open) => !open)}>
              {language === 'English' ? '🇬🇧 English' : '🇪🇹 አማርኛ'} <FiChevronDown />
            </button>
            {languageMenuOpen && (
              <div className="utility-language-menu">
                <button type="button" onClick={() => { setLanguage('English'); setLanguageMenuOpen(false) }}>🇬🇧 English</button>
                <button type="button" onClick={() => { setLanguage('Amharic'); setLanguageMenuOpen(false) }}>🇪🇹 አማርኛ</button>
              </div>
            )}
          </div>
          <button type="button" className="utility-icon" aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => setDarkMode((current) => !current)}>{darkMode ? '☀' : '🌙'}</button>
          <button type="button" className="utility-icon" aria-label="Focus destination search" onClick={() => {
            document.querySelector('.header-search input')?.focus()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}><FiSearch /></button>
          <button type="button" className="login" onClick={() => navigate('ai-assistant')}>👤 {language === 'English' ? 'Login / Register' : 'ግባ / ተመዝገብ'}</button>
        </div>
      </div>

      <header className={`main-header ${headerScrolled ? 'scrolled' : ''}`}>
        <Brand />
        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <nav className={menuOpen ? 'open' : ''}>
          <a className={page === 'home' ? 'active' : ''} href="#top" onClick={() => navigate('home')}><FiHome /> Home</a>
          <div className="destination-nav">
            <button
              type="button"
              className={`destination-nav-trigger ${['all-destinations', 'natural', 'historical', 'religious', 'cultural', 'wildlife', 'lakes', 'mountains', 'waterfalls', 'forests', 'tourist-attractions'].includes(page) ? 'active' : ''}`}
              aria-expanded={destinationMenuOpen}
              onClick={() => setDestinationMenuOpen((open) => !open)}
            >
              <FiMapPin /> Destinations <FiChevronDown />
            </button>
            {destinationMenuOpen && (
              <div className="destination-menu">
                <a href="#destinations" onClick={() => navigate('all-destinations')}>
                  <span className="menu-icon all">◉</span> All Destinations
                </a>
                <a href="#destinations" onClick={() => navigate('natural')}>
                  <span className="menu-icon nature">▲</span> Natural Attractions
                </a>
                <a href="#destinations" onClick={() => navigate('historical')}>
                  <span className="menu-icon history">🏛</span> Historical Sites
                </a>
                <a href="#destinations" onClick={() => navigate('religious')}>
                  <span className="menu-icon religion">⛪</span> Religious Sites
                </a>
                <a href="#destinations" onClick={() => navigate('cultural')}>
                  <span className="menu-icon culture">◉</span> Cultural Attractions
                </a>
                <a href="#destinations" onClick={() => navigate('wildlife')}>
                  <span className="menu-icon park">♞</span> National Parks &amp; Wildlife
                </a>
                <a href="#destinations" onClick={() => navigate('lakes')}>
                  <span className="menu-icon lake">≋</span> Lakes
                </a>
                <a href="#destinations" onClick={() => navigate('mountains')}>
                  <span className="menu-icon mountain">▲</span> Mountains
                </a>
                <a href="#destinations" onClick={() => navigate('waterfalls')}>
                  <span className="menu-icon waterfall">▥</span> Waterfalls
                </a>
                <a href="#destinations" onClick={() => navigate('forests')}>
                  <span className="menu-icon forest">♣</span> Forests
                </a>
              </div>
            )}
          </div>
          <div className="services-nav">
            <button
              type="button"
              className={`services-nav-trigger ${['services', 'tour-booking', 'hotel-booking', 'tourist-guide', 'qr-tickets', 'analytics', 'ai-assistant', 'travel-alerts', 'weather', 'gps-navigation', 'emergency-support'].includes(page) ? 'active' : ''}`}
              aria-expanded={servicesMenuOpen}
              onClick={() => {
                setServicesMenuOpen((open) => !open)
                if (page !== 'services') {
                  setPage('services')
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }
              }}
            >
              <FiUsers /> Services <FiChevronDown />
            </button>
            {servicesMenuOpen && (
              <div className="services-menu">
                <a href="#services" onClick={() => navigate('tour-booking')}>
                  <span className="service-menu-icon booking">▥</span>
                  <span><strong>Tour Booking</strong><small>Plan guided South Wollo trips</small></span>
                </a>
                <a href="#services" onClick={() => navigate('hotel-booking')}>
                  <span className="service-menu-icon hotel">▤</span>
                  <span><strong>Hotel Booking</strong><small>Find trusted local stays</small></span>
                </a>
                <a href="#services" onClick={() => navigate('tourist-guide')}>
                  <span className="service-menu-icon guide">♟</span>
                  <span><strong>Tourist Guide</strong><small>Meet certified local guides</small></span>
                </a>
                <a href="#services" onClick={() => navigate('qr-tickets')}>
                  <span className="service-menu-icon qr">▦</span>
                  <span><strong>QR Tickets &amp; E-Pass</strong><small>Fast digital entry passes</small></span>
                </a>
                <a href="#services" onClick={() => navigate('analytics')}>
                  <span className="service-menu-icon analytics">▥</span>
                  <span><strong>Analytics &amp; Reports</strong><small>Explore tourism insights</small></span>
                </a>
                <a href="#services" onClick={() => navigate('ai-assistant')}>
                  <span className="service-menu-icon alerts">♟</span>
                  <span><strong>AI Travel Assistant</strong><small>Smart trip recommendations</small></span>
                </a>
                <a href="#services" onClick={() => navigate('travel-alerts')}>
                  <span className="service-menu-icon weather">◒</span>
                  <span><strong>Travel Alerts &amp; Notifications</strong><small>Live travel updates</small></span>
                </a>
                <a href="#services" onClick={() => navigate('weather')}>
                  <span className="service-menu-icon weather">☀</span>
                  <span><strong>Weather &amp; Best Time</strong><small>Plan around local seasons</small></span>
                </a>
                <a href="#services" onClick={() => navigate('gps-navigation')}>
                  <span className="service-menu-icon gps">⌾</span>
                  <span><strong>GPS Navigation</strong><small>Explore routes and locations</small></span>
                </a>
                <a href="#services" onClick={() => navigate('emergency-support')}>
                  <span className="service-menu-icon support">◉</span>
                  <span><strong>Emergency Support</strong><small>24/7 visitor assistance</small></span>
                </a>
              </div>
            )}
          </div>
          <div className="about-nav">
            <button
              type="button"
              className={`about-nav-trigger ${['about', 'history', 'culture-people', 'tourist-attractions', 'local-communities', 'travel-tips'].includes(page) ? 'active' : ''}`}
              aria-expanded={aboutMenuOpen}
              onClick={() => {
                setAboutMenuOpen((open) => !open)
                if (page !== 'about') {
                  setPage('about')
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }
              }}
            >
              <FiInfo /> About South Wollo <FiChevronDown />
            </button>
            {aboutMenuOpen && (
              <div className="about-menu">
                <a href="#about" onClick={() => navigate('about')}>
                  <span className="about-menu-icon">i</span>
                  <span><strong>About South Wollo</strong><small>Our story and vision</small></span>
                </a>
                <a href="#history" onClick={() => {
                  setPage('history')
                  setAboutMenuOpen(true)
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }}>
                  <span className="about-menu-icon history">▥</span>
                  <span><strong>Our History</strong><small>Heritage and development</small></span>
                </a>
                <a href="#culture" onClick={() => {
                  setPage('culture-people')
                  setAboutMenuOpen(true)
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }}>
                  <span className="about-menu-icon people">♟</span>
                  <span><strong>Culture &amp; People</strong><small>Communities and traditions</small></span>
                </a>
                <a href="#tourist-attractions" onClick={() => {
                  setPage('tourist-attractions')
                  setAboutMenuOpen(true)
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }}>
                  <span className="about-menu-icon place">⌾</span>
                  <span><strong>Tourist Attractions</strong><small>Explore South Wollo places</small></span>
                </a>
                <a href="#communities" onClick={() => {
                  setPage('local-communities')
                  setAboutMenuOpen(true)
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }}>
                  <span className="about-menu-icon community">◉</span>
                  <span><strong>Local Communities</strong><small>Meet the people of South Wollo</small></span>
                </a>
                <a href="#travel-tips" onClick={() => {
                  setPage('travel-tips')
                  setAboutMenuOpen(true)
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }}>
                  <span className="about-menu-icon tips">◆</span>
                  <span><strong>Travel Tips &amp; Guidelines</strong><small>Plan safely and respectfully</small></span>
                </a>
                <a href="#plan-trip" onClick={() => navigate('ai-assistant')}>
                  <span className="about-menu-icon ai">◉</span>
                  <span><strong>Plan Your Trip</strong><small>Get personalized AI guidance</small></span>
                </a>
              </div>
            )}
          </div>
          <div className="analytics-nav">
            <button
              type="button"
              className={`analytics-nav-trigger ${['analytics', 'booking-analytics', 'booking-overview', 'booking-trends', 'destination-analytics', 'weather-analytics', 'reports-insights', 'zone-statistics'].includes(page) ? 'active' : ''}`}
              aria-expanded={analyticsMenuOpen}
              onClick={() => {
                setAnalyticsMenuOpen((open) => !open)
                if (page !== 'analytics') {
                  setPage('analytics')
                  window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
                }
              }}
            >
              <FiBarChart2 /> Analytics <FiChevronDown />
            </button>
            {analyticsMenuOpen && (
              <div className="analytics-menu">
                <a href="#analytics-overview" onClick={() => navigate('analytics')}><span>▥</span><b>Dashboard Overview</b></a>
                <a href="#analytics-overview" onClick={() => navigate('analytics')}><span>↗</span><b>Visitor Trends</b></a>
                <a href="#booking-analytics" onClick={() => navigate('booking-analytics')}><span>▤</span><b>Booking Analytics</b></a>
                <a href="#booking-overview" onClick={() => navigate('booking-overview')}><span>◉</span><b>Booking Overview</b></a>
                <a href="#booking-trends" onClick={() => navigate('booking-trends')}><span>↗</span><b>Booking Trends</b></a>
                <a href="#destination-analytics" onClick={() => navigate('destination-analytics')}><span>◉</span><b>Destination Analytics</b></a>
                <a href="#analytics-overview" onClick={() => navigate('analytics')}><span>♟</span><b>Seasonal Analysis</b></a>
                <a href="#weather-analytics" onClick={() => navigate('weather-analytics')}><span>▥</span><b>Weather Analytics</b></a>
                <a href="#reports-insights" onClick={() => navigate('reports-insights')}><span>▥</span><b>Reports &amp; Insights</b></a>
                <a href="#zone-statistics" onClick={() => navigate('zone-statistics')}><span>▥</span><b>Zone Statistics</b></a>
              </div>
            )}
          </div>
          <a className={page === 'contact' ? 'active' : ''} href="#contact" onClick={() => navigate('contact')}><FiSend /> Contact Us</a>
        </nav>
        <form className="header-search" onSubmit={(event) => {
          event.preventDefault()
          if (search.trim()) navigate('all-destinations')
        }}>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search destinations..."
          />
          <button type="submit" aria-label="Search destinations"><FiSearch /></button>
        </form>
      </header>

      <main id="top">
        {page === 'destination-analytics' ? (
          <section className="destination-analytics-page">
            <div className="destination-analytics-hero">
              <div className="destination-analytics-overlay" />
              <div className="destination-analytics-copy">
                <span>South Wollo Destination Intelligence</span>
                <h1>Destination Analytics</h1>
                <h2>Explore demand, performance and visitor interest</h2>
                <p>Compare destinations, understand visitor behavior,<br />and discover opportunities across South Wollo.</p>
                <div className="destination-analytics-actions">
                  <button type="button">Export Destination Report <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> Jan 01 – Dec 31, 2026</button>
                </div>
              </div>
              <div className="destination-analytics-script">Discover · Compare<br /><em>Grow Destinations...</em></div>
            </div>

            <div className="destination-analytics-content" id="destination-analytics">
              <div className="destination-analytics-kpis">
                <article><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=300&q=85" alt="" /><div><small>Top Destination</small><strong>Dessie</strong><span>★ 4.8 · 12.8K views</span></div></article>
                <article><span>◉</span><div><small>Total Destinations</small><strong>45</strong><em>↑ 12.5%</em></div></article>
                <article><span>♟</span><div><small>Total Views</small><strong>520K</strong><em>↑ 18.7%</em></div></article>
                <article><span>♞</span><div><small>Total Travelers</small><strong>325K</strong><em>↑ 16.3%</em></div></article>
                <article><span>▥</span><div><small>Total Bookings</small><strong>500+</strong><em>↑ 20.1%</em></div></article>
              </div>

              <div className="destination-analytics-filterbar">
                <div><button type="button" className="active">This Year</button><button type="button">Last Year</button><button type="button">Last 3 Years</button></div>
                <button type="button"><FiCalendar /> Jan 01 – Dec 31, 2026 <FiChevronDown /></button>
              </div>

              <div className="destination-analytics-grid">
                <article className="destination-performance-card">
                  <div className="destination-card-heading"><div><span>Visitor demand</span><h2>Destination Performance</h2></div><div><button type="button">Views</button><button type="button">Bookings</button></div></div>
                  <div className="destination-performance-chart">
                    {[['Dessie', 82, 68], ['Hayq', 74, 61], ['Lake Hayq', 69, 57], ['Wore Ilu', 64, 51], ['Borena-Saynt', 58, 47]].map(([name, views, bookings]) => (
                      <div key={name}><strong>{name}</strong><span><i style={{ height: `${views}%` }} /><i style={{ height: `${bookings}%` }} /></span></div>
                    ))}
                  </div>
                </article>

                <article className="destination-ranking-card">
                  <div className="destination-card-heading"><div><span>Most popular</span><h2>Top 5 Destinations</h2></div><button type="button">View Details <FiChevronRight /></button></div>
                  {[
                    ['Dessie', '95.2K Views', '↑ 22%', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Hayq', '88.7K Views', '↑ 20%', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=250&q=85'],
                    ['Lake Hayq', '55.1K Views', '↑ 18%', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Dessie Museum', '42.9K Views', '↑ 17%', 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=250&q=85'],
                    ['Wore Ilu', '38.1K Views', '↑ 15%', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=250&q=85'],
                  ].map(([name, views, growth, image], index) => (
                    <div className="destination-ranking-row" key={name}><b>{index + 1}</b><img src={image} alt="" /><span><strong>{name}</strong><small>{views}</small></span><em>{growth}</em></div>
                  ))}
                </article>

                <article className="destination-category-card">
                  <div className="destination-card-heading"><div><span>Destination mix</span><h2>Destination Categories</h2></div></div>
                  <div className="destination-category-donut"><div><strong>45</strong><small>Destinations</small></div></div>
                  <div className="destination-category-legend"><span><i />Historical <b>32.4%</b></span><span><i />Natural <b>28.9%</b></span><span><i />Cultural <b>23.1%</b></span><span><i />Religious <b>15.6%</b></span></div>
                </article>

                <article className="destination-season-card">
                  <div className="destination-card-heading"><div><span>Travel window</span><h2>Best Time to Visit</h2></div></div>
                  <strong>October – March</strong>
                  <p>Cool, pleasant weather with excellent conditions for sightseeing and trekking.</p>
                  <div className="destination-season-weather"><span>☀</span><b>24°C</b><small>Mostly Sunny</small></div>
                  <button type="button" onClick={() => navigate('weather')}>View Seasonal Guide <FiChevronRight /></button>
                </article>

                <article className="destination-map-card">
                  <div className="destination-card-heading"><div><span>Regional demand</span><h2>Destination Map – South Wollo</h2></div><button type="button" onClick={() => navigate('gps-navigation')}>View Map <FiChevronRight /></button></div>
                  <div className="destination-map-art">
                    <span className="destination-map-pin one">Dessie</span><span className="destination-map-pin two">Hayq</span><span className="destination-map-pin three">Lake Hayq</span><span className="destination-map-pin four">Wore Ilu</span>
                    <strong>South Wollo</strong>
                  </div>
                </article>

                <article className="destination-insights-card">
                  <div className="destination-card-heading"><div><span>Smart findings</span><h2>Insights &amp; Recommendations</h2></div></div>
                  <span>✓ Dessie remains the most popular destination</span>
                  <span>✓ Tourist interest in Lake Hayq is growing</span>
                  <span>✓ Promote Lake Hayq with cultural packages</span>
                  <span>✓ Enhance infrastructure in Wore Ilu</span>
                </article>

                <article className="destination-tools-card">
                  <div className="destination-card-heading"><div><span>Analysis tools</span><h2>Tools &amp; Actions</h2></div></div>
                  <button type="button">Download Report <FiChevronRight /></button>
                  <button type="button">View Full Analytics <FiChevronRight /></button>
                </article>

                <article className="destination-assistant-card">
                  <div><FiMessageCircle /> AI Travel Assistant</div>
                  <p>Plan your perfect trip with personalized destination recommendations.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => setAssistantOpen(true)}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'weather-analytics' ? (
          <section className="weather-analytics-page">
            <div className="weather-analytics-hero">
              <div className="weather-analytics-overlay" />
              <div className="weather-analytics-copy">
                <span>South Wollo Climate Intelligence</span>
                <h1>Weather Analytics</h1>
                <h2>Plan every journey with accurate climate insights</h2>
                <p>Explore temperatures, rainfall, humidity, wind,<br />seasonal patterns and district forecasts across South Wollo.</p>
                <div className="weather-analytics-actions">
                  <button type="button">Export Weather Report <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> Last 12 Months</button>
                </div>
              </div>
              <div className="weather-analytics-script">Plan · Prepare<br /><em>Travel Smart...</em></div>
            </div>

            <div className="weather-analytics-content" id="weather-analytics">
              <div className="weather-analytics-kpis">
                <article><span>☀</span><div><small>Current Temperature</small><strong>24°C</strong><em>Mostly Sunny</em></div></article>
                <article><span>▥</span><div><small>Weather Condition</small><strong>Sunny</strong><em>Clear skies</em></div></article>
                <article><span>◉</span><div><small>Humidity</small><strong>68%</strong><em>Comfortable</em></div></article>
                <article><span>≋</span><div><small>Wind Speed</small><strong>12 km/h</strong><em>Light breeze</em></div></article>
              </div>

              <div className="weather-analytics-grid">
                <article className="weather-trends-card">
                  <div className="weather-card-heading"><div><span>Climate performance</span><h2>Weather Trends – South Wollo</h2></div><div><button type="button" className="active">Temperature</button><button type="button">Rainfall</button><button type="button">Humidity</button></div></div>
                  <div className="weather-trends-chart">
                    <span className="weather-axis axis-one">30°C</span><span className="weather-axis axis-two">20°C</span><span className="weather-axis axis-three">10°C</span><span className="weather-axis axis-four">0°C</span>
                    <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                      <path className="weather-area" d="M0 150 C60 140 90 130 140 135 S225 112 280 118 S365 95 420 102 S515 73 570 82 S650 55 700 63 L700 220 L0 220 Z" />
                      <polyline className="weather-max" points="0,150 65,140 140,135 210,120 280,118 350,102 420,102 490,82 570,82 630,67 700,63" />
                      <polyline className="weather-min" points="0,180 65,174 140,168 210,157 280,155 350,145 420,142 490,128 570,125 630,116 700,112" />
                    </svg>
                    <div className="weather-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                  </div>
                </article>

                <article className="weather-district-card">
                  <div className="weather-card-heading"><div><span>District comparison</span><h2>Zone Weather by District</h2></div></div>
                  {[
                    ['Dessie', '23°C', 'Sunny', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Kombolcha', '25°C', 'Sunny', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=250&q=85'],
                    ['Wore Ilu', '25°C', 'Sunny', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=250&q=85'],
                    ['Lake Hayq', '22°C', 'Partly Cloudy', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=250&q=85'],
                    ['Borena-Saynt', '24°C', 'Sunny', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=250&q=85'],
                  ].map(([name, temperature, condition, image]) => (
                    <div className="weather-district-row" key={name}><img src={image} alt="" /><strong>{name}</strong><b>{temperature}</b><span>{condition === 'Sunny' ? '☀' : '🌤'} {condition}</span></div>
                  ))}
                </article>

                <article className="weather-forecast-card">
                  <div className="weather-card-heading"><div><span>Upcoming conditions</span><h2>7-Day Forecast – South Wollo</h2></div></div>
                  <div className="weather-forecast-grid">
                    {[
                      ['Mon', 'Oct 01', '28°C', '13°C', '☀'], ['Tue', 'Oct 02', '27°C', '15°C', '☀'],
                      ['Wed', 'Oct 03', '26°C', '13°C', '☀'], ['Thu', 'Oct 04', '25°C', '13°C', '☀'],
                      ['Fri', 'Oct 05', '24°C', '12°C', '🌤'], ['Sat', 'Oct 06', '22°C', '12°C', '🌧'],
                      ['Sun', 'Oct 07', '23°C', '13°C', '🌤'],
                    ].map(([day, date, high, low, icon]) => (
                      <div key={day}><strong>{day}</strong><small>{date}</small><span>{icon}</span><b>{high}</b><small>{low}</small></div>
                    ))}
                  </div>
                </article>

                <article className="weather-map-card">
                  <div className="weather-card-heading"><div><span>Regional conditions</span><h2>Interactive Weather Map – South Wollo</h2></div></div>
                  <div className="weather-map-art">
                    <span className="weather-map-pin one">Dessie<br /><b>23°C</b></span>
                    <span className="weather-map-pin two">Hayq<br /><b>22°C</b></span>
                    <span className="weather-map-pin three">Wore Ilu<br /><b>25°C</b></span>
                    <span className="weather-map-pin four">Saynt<br /><b>24°C</b></span>
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>View Map <FiChevronRight /></button>
                </article>

                <article className="weather-insights-card">
                  <div className="weather-card-heading"><div><span>Climate guidance</span><h2>Climate Insights</h2></div></div>
                  <span>✓ Generally pleasant weather most of the year</span>
                  <span>✓ Peak travel season: October–March</span>
                  <span>✓ Rainy season: June–September</span>
                  <span>✓ Average temperature: 18–24°C</span>
                </article>

                <article className="weather-tips-card">
                  <div className="weather-card-heading"><div><span>Travel preparation</span><h2>Travel Tips</h2></div></div>
                  <span>✓ Pack light clothes</span>
                  <span>✓ Carry a warm jacket</span>
                  <span>✓ Check weather before travel</span>
                  <span>✓ Use weatherproof footwear</span>
                </article>

                <article className="weather-assistant-card">
                  <div><FiMessageCircle /> AI Travel Assistant</div>
                  <p>Plan your trip with perfect weather insights.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => setAssistantOpen(true)}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'booking-trends' ? (
          <section className="booking-trends-page">
            <div className="booking-trends-hero">
              <div className="booking-trends-overlay" />
              <div className="booking-trends-copy">
                <span>South Wollo Booking Intelligence</span>
                <h1>Booking Trends</h1>
                <h2>Discover demand patterns, growth and seasonality</h2>
                <p>Track monthly booking performance, service demand,<br />destination trends and growth across South Wollo.</p>
                <div className="booking-trends-actions">
                  <button type="button">Explore Trends <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> Last 12 Months</button>
                </div>
              </div>
              <div className="booking-trends-script">Measure · Understand<br /><em>Grow South Wollo...</em></div>
            </div>

            <div className="booking-trends-content" id="booking-trends">
              <div className="booking-trends-kpis">
                <article><span>▥</span><div><small>Total Bookings</small><strong>12,850</strong><em>↑ 18.7%</em></div></article>
                <article><span>▤</span><div><small>Hotel Bookings</small><strong>6,720</strong><em>↑ 16.3%</em></div></article>
                <article><span>♟</span><div><small>Tour Bookings</small><strong>3,210</strong><em>↑ 22.1%</em></div></article>
                <article><span>◉</span><div><small>Group Bookings</small><strong>2,920</strong><em>↑ 20.1%</em></div></article>
              </div>

              <div className="booking-trends-grid">
                <article className="booking-trends-main-card">
                  <div className="booking-trends-heading"><div><span>Monthly performance</span><h2>Booking Trends (Last 12 Months)</h2></div><div><button type="button" className="active">Bookings</button><button type="button">Revenue</button><button type="button">Visitors</button></div></div>
                  <div className="booking-trends-main-chart">
                    <span className="booking-trends-axis axis-one">4K</span><span className="booking-trends-axis axis-two">3K</span><span className="booking-trends-axis axis-three">2K</span><span className="booking-trends-axis axis-four">1K</span>
                    <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                      <path className="booking-trends-area" d="M0 176 C60 166 90 150 140 156 S225 128 280 134 S365 105 420 112 S515 78 570 84 S650 52 700 60 L700 220 L0 220 Z" />
                      <polyline className="booking-trends-bookings" points="0,176 65,165 140,156 210,142 280,134 350,118 420,112 490,92 570,84 630,68 700,60" />
                      <polyline className="booking-trends-revenue" points="0,188 65,180 140,174 210,164 280,158 350,148 420,140 490,128 570,120 630,108 700,101" />
                      <polyline className="booking-trends-visitors" points="0,198 65,192 140,186 210,178 280,173 350,165 420,158 490,150 570,142 630,134 700,128" />
                    </svg>
                    <div className="booking-trends-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                  </div>
                </article>

                <article className="booking-trends-service">
                  <div className="booking-trends-heading"><div><span>Service demand</span><h2>Booking Trends by Service</h2></div></div>
                  <div className="booking-trends-donut"><div><strong>12.8K</strong><small>Total Bookings</small></div></div>
                  <div className="booking-trends-legend"><span><i />Hotels <b>46.0%</b></span><span><i />Tours <b>33.1%</b></span><span><i />Transport <b>15.4%</b></span><span><i />Others <b>5.5%</b></span></div>
                </article>

                <article className="booking-trends-overview">
                  <div className="booking-trends-heading"><div><span>Growth summary</span><h2>Trend Overview</h2></div></div>
                  <div><span>↗</span><strong>+18.7%</strong><small>Total bookings</small></div>
                  <div><span>↗</span><strong>+22.4%</strong><small>Revenue growth</small></div>
                  <div><span>▥</span><strong>+16.3%</strong><small>Average stay</small></div>
                  <div><span>◉</span><strong>+20.1%</strong><small>Group bookings</small></div>
                </article>

                <article className="booking-trends-map">
                  <div className="booking-trends-heading"><div><span>Regional demand</span><h2>Booking Map – South Wollo</h2></div><button type="button" onClick={() => navigate('gps-navigation')}>View Map <FiChevronRight /></button></div>
                  <div className="booking-trends-map-art">
                    <span className="booking-trends-pin one">Dessie</span><span className="booking-trends-pin two">Hayq</span><span className="booking-trends-pin three">Lake Hayq</span><span className="booking-trends-pin four">Wore Ilu</span>
                    <strong>South Wollo</strong>
                  </div>
                </article>

                <article className="booking-trends-destination">
                  <div className="booking-trends-heading"><div><span>Highest demand</span><h2>Top Destinations by Bookings</h2></div><button type="button">View All <FiChevronRight /></button></div>
                  {[
                    ['Dessie', '3,450', '↑ 24%', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Hayq', '2,920', '↑ 22%', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=250&q=85'],
                    ['Lake Hayq', '2,740', '↑ 21%', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=250&q=85'],
                    ['Wore Ilu', '2,180', '↑ 18%', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=250&q=85'],
                    ['Borena-Saynt', '1,850', '↑ 16%', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=250&q=85'],
                  ].map(([name, count, growth, image], index) => (
                    <div className="booking-trends-destination-row" key={name}><b>{index + 1}</b><img src={image} alt="" /><span><strong>{name}</strong><small>{count} bookings</small></span><em>{growth}</em></div>
                  ))}
                </article>

                <article className="booking-trends-insights">
                  <div className="booking-trends-heading"><div><span>Smart findings</span><h2>Booking Insights</h2></div></div>
                  <span>✓ Hotel bookings increased by 16.8% this month</span>
                  <span>✓ Dessie is the most popular booking destination</span>
                  <span>✓ Peak booking period: October–December</span>
                  <span>✓ Group bookings increased by 20.1%</span>
                  <button type="button" onClick={() => navigate('reports-insights')}>View Detailed Report <FiChevronRight /></button>
                </article>

                <article className="booking-trends-assistant">
                  <div><FiMessageCircle /> AI Travel Assistant</div>
                  <p>Get smart booking insights for South Wollo.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => setAssistantOpen(true)}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'booking-overview' ? (
          <section className="booking-overview-page">
            <div className="booking-overview-hero">
              <div className="booking-overview-overlay" />
              <div className="booking-overview-copy">
                <span>South Wollo Booking Intelligence</span>
                <h1>Booking Analytics Dashboard</h1>
                <h2>Understand demand, growth and travel performance</h2>
                <p>Explore booking trends, service demand and destination performance<br />for tourism across South Wollo.</p>
                <div className="booking-overview-actions">
                  <button type="button">Export Overview <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> Last 12 Months</button>
                </div>
              </div>
              <div className="booking-overview-script">Book · Explore<br /><em>Grow South Wollo...</em></div>
            </div>

            <div className="booking-overview-content" id="booking-overview">
              <div className="booking-overview-kpis">
                <article><span>▥</span><div><small>Total Bookings</small><strong>6,720</strong><em>↑ 18.4%</em></div><i /></article>
                <article><span>▤</span><div><small>Hotel Bookings</small><strong>3,210</strong><em>↑ 14.6%</em></div><i /></article>
                <article><span>♟</span><div><small>Tour Bookings</small><strong>2,850</strong><em>↑ 22.1%</em></div><i /></article>
                <article><span>◉</span><div><small>Group Bookings</small><strong>660</strong><em>↑ 9.8%</em></div><i /></article>
              </div>

              <div className="booking-overview-grid">
                <article className="booking-overview-trends">
                  <div className="booking-overview-heading"><div><span>Booking performance</span><h2>Booking Trends (Last 12 Months)</h2></div><div><button type="button" className="active">Total</button><button type="button">Hotel</button><button type="button">Tour</button></div></div>
                  <div className="booking-overview-chart">
                    <span className="booking-overview-axis axis-one">4K</span><span className="booking-overview-axis axis-two">3K</span><span className="booking-overview-axis axis-three">2K</span><span className="booking-overview-axis axis-four">1K</span>
                    <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                      <path className="booking-overview-area" d="M0 172 C60 160 90 143 140 148 S225 120 280 125 S365 92 420 98 S515 67 570 75 S650 45 700 52 L700 220 L0 220 Z" />
                      <polyline className="booking-overview-total" points="0,172 65,158 140,148 210,132 280,125 350,108 420,98 490,82 570,75 630,58 700,52" />
                      <polyline className="booking-overview-hotel" points="0,184 65,176 140,168 210,156 280,150 350,138 420,130 490,118 570,110 630,98 700,92" />
                      <polyline className="booking-overview-tour" points="0,198 65,192 140,184 210,178 280,170 350,162 420,154 490,146 570,136 630,128 700,121" />
                    </svg>
                    <div className="booking-overview-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                  </div>
                </article>

                <article className="booking-overview-service">
                  <div className="booking-overview-heading"><div><span>Service demand</span><h2>Bookings by Service</h2></div></div>
                  <div className="booking-overview-donut"><div><strong>6,720</strong><small>Total Bookings</small></div></div>
                  <div className="booking-overview-legend"><span><i />Hotels <b>48.6%</b></span><span><i />Tours <b>42.4%</b></span><span><i />Transport <b>10.7%</b></span></div>
                </article>

                <article className="booking-overview-destinations">
                  <div className="booking-overview-heading"><div><span>Highest demand</span><h2>Top Destinations by Bookings</h2></div><button type="button">View All <FiChevronRight /></button></div>
                  {[
                    ['Dessie', '1,750', '↑ 24%', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Hayq', '1,320', '↑ 20%', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=250&q=85'],
                    ['Lake Hayq', '1,180', '↑ 18%', 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=250&q=85'],
                  ].map(([name, count, growth, image], index) => (
                    <div className="booking-overview-destination-row" key={name}><b>{index + 1}</b><img src={image} alt="" /><span><strong>{name}</strong><small>{count} bookings</small></span><em>{growth}</em></div>
                  ))}
                </article>

                <article className="booking-overview-map">
                  <div className="booking-overview-heading"><div><span>Regional demand</span><h2>Booking Map – South Wollo</h2></div><button type="button" onClick={() => navigate('gps-navigation')}>View Map <FiChevronRight /></button></div>
                  <div className="booking-overview-map-art">
                    <span className="booking-overview-pin one">Dessie</span><span className="booking-overview-pin two">Hayq</span><span className="booking-overview-pin three">Lake Hayq</span><span className="booking-overview-pin four">Wore Ilu</span>
                    <strong>South Wollo</strong>
                  </div>
                </article>

                <article className="booking-overview-summary">
                  <div className="booking-overview-heading"><div><span>Financial performance</span><h2>Revenue &amp; Booking Summary</h2></div></div>
                  <div><span><strong>ETB 8.5M</strong><small>Total Revenue</small></span><span><strong>6,720</strong><small>Total Bookings</small></span></div>
                  <div className="booking-overview-mini-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
                </article>

                <article className="booking-overview-insights">
                  <div className="booking-overview-heading"><div><span>Smart findings</span><h2>Booking Insights</h2></div></div>
                  <span>✓ Hotel bookings increased by 16.8% this month</span>
                  <span>✓ Dessie is the top booking destination</span>
                  <span>✓ Peak booking period: October–December</span>
                  <button type="button" onClick={() => navigate('reports-insights')}>View Detailed Report <FiChevronRight /></button>
                </article>

                <article className="booking-overview-assistant">
                  <div><FiMessageCircle /> AI Travel Assistant</div>
                  <p>Get smart booking insights for South Wollo.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => setAssistantOpen(true)}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'booking-analytics' ? (
          <section className="booking-analytics-page">
            <div className="booking-analytics-hero">
              <div className="booking-analytics-overlay" />
              <div className="booking-analytics-copy">
                <span>South Wollo Booking Intelligence</span>
                <h1>Booking Analytics</h1>
                <h2>Understand tourism demand and booking performance</h2>
                <p>Track reservations, service demand, destination performance,<br />and booking growth across South Wollo.</p>
                <div className="booking-analytics-actions">
                  <button type="button">Export Booking Report <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> This Year</button>
                </div>
              </div>
              <div className="booking-analytics-script">Book · Explore<br /><em>Grow South Wollo...</em></div>
            </div>

            <div className="booking-analytics-content" id="booking-analytics">
              <div className="booking-kpi-grid">
                <article><span>▥</span><div><small>Total Bookings</small><strong>12,850</strong><em>↑ 18.4%</em></div><i /></article>
                <article><span>▤</span><div><small>Hotel Bookings</small><strong>6,720</strong><em>↑ 14.6%</em></div><i /></article>
                <article><span>♟</span><div><small>Tour Bookings</small><strong>3,210</strong><em>↑ 22.1%</em></div><i /></article>
                <article><span>◉</span><div><small>Group Bookings</small><strong>2,920</strong><em>↑ 9.8%</em></div><i /></article>
              </div>

              <div className="booking-dashboard-grid">
                <article className="booking-trends-card">
                  <div className="booking-card-heading"><div><span>Booking performance</span><h2>Booking Trends Overview</h2></div><div><button type="button">This Year <FiChevronDown /></button><button type="button">Last Year <FiChevronDown /></button></div></div>
                  <div className="booking-trends-chart">
                    <span className="booking-axis axis-one">8K</span><span className="booking-axis axis-two">6K</span><span className="booking-axis axis-three">4K</span><span className="booking-axis axis-four">2K</span><span className="booking-axis axis-five">0K</span>
                    <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                      <defs><linearGradient id="bookingArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d71cc" stopOpacity=".28" /><stop offset="1" stopColor="#1d71cc" stopOpacity=".02" /></linearGradient></defs>
                      <path className="booking-area" d="M0 170 C55 158 90 140 140 146 S230 105 280 115 S365 76 420 88 S520 48 570 62 S650 28 700 38 L700 220 L0 220 Z" />
                      <polyline className="booking-current" points="0,170 70,150 140,146 210,120 280,115 350,92 420,88 490,65 570,62 630,43 700,38" />
                      <polyline className="booking-previous" points="0,182 70,172 140,165 210,155 280,149 350,135 420,130 490,118 570,110 630,96 700,92" />
                    </svg>
                    <div className="booking-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                  </div>
                </article>

                <article className="booking-service-card">
                  <div className="booking-card-heading"><div><span>Service mix</span><h2>Bookings by Service</h2></div></div>
                  <div className="booking-service-donut"><div><strong>12.8K</strong><small>Bookings</small></div></div>
                  <div className="booking-service-legend"><span><i />Hotels <b>52.4%</b></span><span><i />Tours <b>33.1%</b></span><span><i />Transport <b>14.5%</b></span></div>
                </article>

                <article className="booking-destination-card">
                  <div className="booking-card-heading"><div><span>Highest demand</span><h2>Top Destinations</h2></div><button type="button">View All <FiChevronRight /></button></div>
                  {[
                    ['Dessie', '3,450', '↑ 22%', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Hayq', '3,120', '↑ 19%', 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=250&q=85'],
                    ['Lake Hayq', '2,980', '↑ 17%', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                  ].map(([name, count, growth, image], index) => (
                    <div className="booking-destination-row" key={name}><b>{index + 1}</b><img src={image} alt="" /><span><strong>{name}</strong><small>{count} bookings</small></span><em>{growth}</em></div>
                  ))}
                </article>

                <article className="booking-map-card">
                  <div className="booking-card-heading"><div><span>Regional demand</span><h2>Booking Map – South Wollo</h2></div><button type="button" onClick={() => navigate('gps-navigation')}>View Map <FiChevronRight /></button></div>
                  <div className="booking-map-art">
                    <span className="booking-map-pin one">Dessie</span><span className="booking-map-pin two">Hayq</span><span className="booking-map-pin three">Wore Ilu</span><span className="booking-map-pin four">Saynt</span>
                    <strong>South Wollo</strong>
                  </div>
                </article>

                <article className="booking-statistics-card">
                  <div className="booking-card-heading"><div><span>Summary</span><h2>Booking Statistics</h2></div></div>
                  <div><span><strong>12.8K</strong><small>Total Bookings</small></span><span><strong>22.5%</strong><small>Growth</small></span></div>
                  <div className="booking-mini-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
                </article>

                <article className="booking-insights-card">
                  <div className="booking-card-heading"><div><span>Smart findings</span><h2>Booking Insights</h2></div></div>
                  <span>✓ Hotels lead with 52.4% of bookings</span>
                  <span>✓ Dessie is the top destination</span>
                  <span>✓ Peak bookings occur in October–March</span>
                  <span>✓ Group bookings increased 9.8%</span>
                </article>

                <article className="booking-assistant-card">
                  <div><FiMessageCircle /> AI Travel Assistant</div>
                  <p>Need help understanding booking trends?</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => setAssistantOpen(true)}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'reports-insights' ? (
          <section className="reports-insights-page">
            <div className="reports-insights-hero">
              <div className="reports-insights-overlay" />
              <div className="reports-insights-copy">
                <span>South Wollo Tourism Intelligence</span>
                <h1>Reports &amp; Insights</h1>
                <h2>Turn tourism data into smarter decisions</h2>
                <p>Explore performance reports, key insights, revenue trends,<br />destination intelligence and downloadable tourism analytics.</p>
                <div className="reports-insights-actions">
                  <button type="button">Explore Insights <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> 2026 Report Year</button>
                </div>
              </div>
              <div className="reports-insights-script">Measure · Understand<br /><em>Grow South Wollo...</em></div>
            </div>

            <div className="reports-insights-content" id="reports-insights">
              <div className="reports-kpi-grid">
                <article><span>▥</span><div><small>Total Reports</small><strong>120+</strong><em>↑ 18.7%</em></div></article>
                <article><span>▤</span><div><small>Key Insights</small><strong>25+</strong><em>↑ 12.5%</em></div></article>
                <article><span>↗</span><div><small>Growth Rate</small><strong>18.7%</strong><em>↑ 4.2%</em></div></article>
                <article><span>↓</span><div><small>Downloads</small><strong>3.5K</strong><em>↑ 22.1%</em></div></article>
              </div>

              <div className="reports-dashboard-grid">
                <article className="tourism-overview-card">
                  <div className="reports-card-heading"><div><span>Performance summary</span><h2>Tourism Reports Overview</h2></div><div><button type="button">Visitors</button><button type="button">Bookings</button><button type="button">Revenue</button></div></div>
                  <div className="tourism-overview-chart">
                    <span className="reports-axis axis-one">40K</span><span className="reports-axis axis-two">30K</span><span className="reports-axis axis-three">20K</span><span className="reports-axis axis-four">10K</span>
                    <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                      <polyline className="reports-visitors" points="0,178 65,165 140,154 210,145 280,135 350,122 420,114 490,101 570,89 630,76 700,66" />
                      <polyline className="reports-bookings" points="0,188 65,180 140,171 210,164 280,154 350,145 420,137 490,128 570,117 630,108 700,98" />
                      <polyline className="reports-revenue" points="0,198 65,193 140,185 210,180 280,173 350,165 420,158 490,149 570,141 630,131 700,122" />
                    </svg>
                    <div className="reports-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                  </div>
                </article>

                <article className="reports-category-card">
                  <div className="reports-card-heading"><div><span>Report portfolio</span><h2>Reports by Category</h2></div></div>
                  <div className="reports-category-donut"><div><strong>120+</strong><small>Total Reports</small></div></div>
                  <div className="reports-category-legend"><span><i />Visitor Reports <b>35%</b></span><span><i />Booking Reports <b>32.5%</b></span><span><i />Destination Reports <b>20%</b></span><span><i />Weather Reports <b>11.7%</b></span></div>
                </article>

                <article className="top-insights-card">
                  <div className="reports-card-heading"><div><span>Decision-ready findings</span><h2>Top Insights</h2></div><button type="button">View All <FiChevronRight /></button></div>
                  {[
                    ['Dessie is the most visited destination', '28.7% of total visitors', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['October–March is the peak season', '67.4% of annual visitors', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=250&q=85'],
                    ['Booking increased by 22.5%', 'Strong growth in hotel and tour demand', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=250&q=85'],
                  ].map(([title, detail, image], index) => (
                    <div className="top-insight-row" key={title}><b>{index + 1}</b><img src={image} alt="" /><span><strong>{title}</strong><small>{detail}</small></span></div>
                  ))}
                </article>

                <article className="reports-zone-map-card">
                  <div className="reports-card-heading"><div><span>Regional reporting</span><h2>South Wollo Zone Report Map</h2></div><button type="button" onClick={() => navigate('gps-navigation')}>View Map <FiChevronRight /></button></div>
                  <div className="reports-zone-map">
                    <span className="reports-zone-pin one">Dessie<br /><b>32.6%</b></span>
                    <span className="reports-zone-pin two">Hayq<br /><b>21.3%</b></span>
                    <span className="reports-zone-pin three">Hayq<br /><b>18.7%</b></span>
                    <span className="reports-zone-pin four">Wore Ilu<br /><b>14.2%</b></span>
                    <strong>South Wollo</strong>
                  </div>
                </article>

                <article className="revenue-summary-card">
                  <div className="reports-card-heading"><div><span>Financial performance</span><h2>Revenue &amp; Booking Summary</h2></div></div>
                  <div className="revenue-summary-stats"><span><strong>ETB 52M</strong><small>Total Revenue</small></span><span><strong>12.8K</strong><small>Total Bookings</small></span></div>
                  <div className="revenue-summary-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
                </article>

                <article className="report-tools-card">
                  <div className="reports-card-heading"><div><span>Generate and export</span><h2>Export &amp; Generate Reports</h2></div></div>
                  <p>Download detailed tourism reports and share decision-ready insights.</p>
                  <div><button type="button">Export PDF <FiChevronRight /></button><button type="button">Export Excel <FiChevronRight /></button></div>
                  <button type="button" className="print-report">Print Report <FiChevronRight /></button>
                </article>

                <article className="reports-assistant-card">
                  <div><FiMessageCircle /> AI Travel Assistant</div>
                  <p>Get smart insights and travel advice for South Wollo.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => setAssistantOpen(true)}>Ask Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'zone-statistics' ? (
          <section className="zone-statistics-page">
            <div className="zone-statistics-hero">
              <div className="zone-statistics-overlay" />
              <div className="zone-statistics-copy">
                <span>South Wollo Regional Intelligence</span>
                <h1>Zone Statistics</h1>
                <h2>Explore tourism performance across South Wollo</h2>
                <p>Compare districts, visitors, bookings, destinations,<br />and growth trends across the entire zone.</p>
                <div className="zone-statistics-actions">
                  <button type="button">Explore Zone Data <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> This Year</button>
                </div>
              </div>
              <div className="zone-statistics-script">Analyze · Compare<br /><em>Grow South Wollo...</em></div>
            </div>

            <div className="zone-statistics-content" id="zone-statistics">
              <div className="zone-kpi-grid">
                <article><span>◉</span><div><small>Total Zones</small><strong>5</strong><em>South Wollo</em></div></article>
                <article><span>♟</span><div><small>Total Visitors</small><strong>152.8K</strong><em>↑ 22.5%</em></div></article>
                <article><span>▤</span><div><small>Total Bookings</small><strong>12.8K</strong><em>↑ 18.7%</em></div></article>
                <article><span>↗</span><div><small>Total Revenue</small><strong>ETB 52.5M</strong><em>↑ 20.1%</em></div></article>
                <article><span>★</span><div><small>Overall Growth</small><strong>+21.4%</strong><em>Excellent</em></div></article>
              </div>

              <div className="zone-dashboard-grid">
                <article className="zone-overview-card">
                  <div className="zone-card-heading"><div><span>Regional performance</span><h2>Zone Statistics Overview</h2></div><div><button type="button">Visitors</button><button type="button">Bookings</button><button type="button">Revenue</button><button type="button">Destinations</button></div></div>
                  <div className="zone-overview-chart">
                    <span className="zone-axis axis-one">20K</span><span className="zone-axis axis-two">15K</span><span className="zone-axis axis-three">10K</span><span className="zone-axis axis-four">5K</span>
                    <svg viewBox="0 0 700 220" preserveAspectRatio="none">
                      <polyline className="zone-visitors" points="0,178 65,164 140,152 210,145 280,132 350,120 420,112 490,98 570,82 630,70 700,58" />
                      <polyline className="zone-bookings" points="0,190 65,182 140,174 210,168 280,158 350,148 420,141 490,130 570,118 630,108 700,98" />
                      <polyline className="zone-revenue" points="0,198 65,194 140,188 210,181 280,176 350,168 420,160 490,152 570,143 630,135 700,126" />
                    </svg>
                    <div className="zone-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
                  </div>
                </article>

                <article className="zone-district-card">
                  <div className="zone-card-heading"><div><span>District comparison</span><h2>Statistics by District</h2></div></div>
                  {[
                    ['Dessie', '152.8K', '32.6%', '48.9K'],
                    ['Kombolcha', '98.4K', '28.4%', '32.6K'],
                    ['Wore Ilu', '78.2K', '20.7%', '27.5K'],
                    ['Lake Hayq', '62.5K', '12.5%', '18.8K'],
                    ['Borena-Saynt', '45.9K', '8.6%', '13.1K'],
                  ].map(([name, visitors, share, bookings]) => (
                    <div className="zone-district-row" key={name}><strong>{name}</strong><div><i style={{ width: share }} /></div><span><b>{visitors}</b><small>{bookings} bookings</small></span></div>
                  ))}
                </article>

                <article className="zone-map-card">
                  <div className="zone-card-heading"><div><span>Regional overview</span><h2>Zone Map &amp; Insights</h2></div><button type="button" onClick={() => navigate('gps-navigation')}>View Map <FiChevronRight /></button></div>
                  <div className="zone-map-art">
                    <span className="zone-map-pin one">Dessie<b>32.6%</b></span>
                    <span className="zone-map-pin two">Kombolcha<b>28.4%</b></span>
                    <span className="zone-map-pin three">Wore Ilu<b>20.7%</b></span>
                    <span className="zone-map-pin four">Hayq<b>12.5%</b></span>
                    <span className="zone-map-pin five">Saynt<b>8.6%</b></span>
                    <strong>South Wollo</strong>
                  </div>
                </article>

                <article className="zone-key-insights-card">
                  <div className="zone-card-heading"><div><span>Decision-ready findings</span><h2>Key Insights</h2></div></div>
                  <span>✓ Dessie is the most visited zone area</span>
                  <span>✓ Tourism peaks in October–March</span>
                  <span>✓ Booking growth increased 18.7%</span>
                  <span>✓ Popular destinations support local growth</span>
                  <button type="button">View Detailed Report <FiChevronRight /></button>
                </article>

                <article className="zone-performance-card">
                  <div className="zone-card-heading"><div><span>Performance mix</span><h2>Zone Performance</h2></div></div>
                  <div className="zone-performance-donut"><div><strong>100%</strong><small>Zone Performance</small></div></div>
                  <div className="zone-performance-legend"><span><i />Dessie <b>32.6%</b></span><span><i />Kombolcha <b>28.4%</b></span><span><i />Wore Ilu <b>20.7%</b></span><span><i />Lake Hayq <b>12.5%</b></span><span><i />Borena-Saynt <b>8.6%</b></span></div>
                </article>

                <article className="zone-attractions-card">
                  <div className="zone-card-heading"><div><span>Most popular places</span><h2>Top Attractions in South Wollo</h2></div></div>
                  {[
                    ['Dessie', '4.8', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Lake Hayq', '4.7', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=250&q=85'],
                    ['Wore Ilu', '4.6', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=250&q=85'],
                    ['Wore Ilu', '4.6', 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=250&q=85'],
                  ].map(([name, rating, image]) => (
                    <div className="zone-attraction-row" key={name}><img src={image} alt="" /><strong>{name}</strong><span>★ {rating}</span></div>
                  ))}
                </article>

                <article className="zone-highlights-card">
                  <div className="zone-card-heading"><div><span>Zone highlights</span><h2>Zone Highlights</h2></div></div>
                  <div><span>♟</span><strong>12 Tours</strong><small>Available</small></div>
                  <div><span>▤</span><strong>18 Hotels</strong><small>Local stays</small></div>
                  <div><span>◉</span><strong>45 Destinations</strong><small>To explore</small></div>
                </article>

                <article className="zone-assistant-card">
                  <div><FiMessageCircle /> AI Travel Assistant</div>
                  <p>Get smart insights about South Wollo zones.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => setAssistantOpen(true)}>Ask Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'analytics' ? (
          <section className="analytics-page">
            <div className="analytics-page-hero">
              <div className="analytics-page-overlay" />
              <div className="analytics-page-copy">
                <span>South Wollo Tourism Intelligence</span>
                <h1>Tourism Analytics<br /><em>&amp; Insights Dashboard</em></h1>
                <p>Explore visitor trends, destination demand, bookings,<br />seasonality and tourism performance across South Wollo.</p>
                <div className="analytics-page-actions">
                  <button type="button">Export Report <FiChevronRight /></button>
                  <button type="button"><FiCalendar /> Last 12 Months</button>
                </div>
              </div>
              <div className="analytics-page-script">Understand · Compare<br /><em>Grow Tourism...</em></div>
            </div>

            <div className="analytics-page-content" id="analytics-overview">
              <div className="analytics-kpi-grid">
                <article><span>◉</span><div><small>Total Visitors</small><strong>25K+</strong><em>↑ 18.4%</em></div></article>
                <article><span>▥</span><div><small>Destinations</small><strong>120+</strong><em>↑ 12.1%</em></div></article>
                <article><span>▤</span><div><small>Total Bookings</small><strong>500+</strong><em>↑ 24.6%</em></div></article>
                <article><span>★</span><div><small>Visitor Rating</small><strong>4.8</strong><em>Excellent</em></div></article>
              </div>

              <div className="analytics-dashboard-grid">
                <article className="analytics-trends-card">
                  <div className="analytics-card-heading"><div><span>Visitor performance</span><h2>Visitor Trends</h2></div><button type="button">Monthly <FiChevronDown /></button></div>
                  <div className="analytics-line-chart" aria-label="Visitor trend chart">
                    <span className="chart-label label-one">25K</span><span className="chart-label label-two">15K</span><span className="chart-label label-three">5K</span>
                    <svg viewBox="0 0 700 210" preserveAspectRatio="none"><defs><linearGradient id="analyticsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1d71cc" stopOpacity=".34" /><stop offset="1" stopColor="#1d71cc" stopOpacity=".02" /></linearGradient></defs><path className="analytics-area" d="M0 178 C70 165 90 142 150 150 S250 100 310 119 S400 54 460 75 S560 31 620 49 S665 25 700 18 L700 210 L0 210 Z" /><polyline points="0,178 70,165 150,150 220,124 310,119 390,75 460,75 540,45 620,49 700,18" /></svg>
                    <div className="analytics-chart-months"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
                  </div>
                </article>

                <article className="analytics-destination-card">
                  <div className="analytics-card-heading"><div><span>Most visited</span><h2>Popular Destinations</h2></div><button type="button">View All <FiChevronRight /></button></div>
                  {[
                    ['Lake Hayq', '92%', '4.8'],
                    ['Borena-Saynt Park', '84%', '4.7'],
                    ['Debre Hayq Monastery', '78%', '4.8'],
                    ['Wore Ilu Waterfall', '71%', '4.6'],
                  ].map(([name, value, rating]) => (
                    <div className="analytics-destination-row" key={name}><span><b>{name}</b><small>★ {rating}</small></span><div><i style={{ width: value }} /></div><strong>{value}</strong></div>
                  ))}
                </article>

                <article className="analytics-booking-card">
                  <div className="analytics-card-heading"><div><span>Booking activity</span><h2>Bookings by Service</h2></div><button type="button">This Year <FiChevronDown /></button></div>
                  <div className="analytics-donut" aria-label="Bookings by service chart"><div><strong>500+</strong><small>Total</small></div></div>
                  <div className="analytics-donut-legend"><span><i />Tours <b>42%</b></span><span><i />Hotels <b>31%</b></span><span><i />Guides <b>17%</b></span><span><i />Other <b>10%</b></span></div>
                </article>

                <article className="analytics-season-card">
                  <div className="analytics-card-heading"><div><span>Travel season</span><h2>Seasonal Analysis</h2></div><button type="button">Details <FiChevronRight /></button></div>
                  <div className="analytics-season-bars">
                    {[['Jan', 82], ['Feb', 76], ['Mar', 68], ['Apr', 47], ['May', 39], ['Jun', 34], ['Jul', 28], ['Aug', 31], ['Sep', 45], ['Oct', 72], ['Nov', 88], ['Dec', 94]].map(([month, value]) => (
                      <div key={month}><i style={{ height: `${value}%` }} /><span>{month}</span></div>
                    ))}
                  </div>
                </article>
              </div>

              <div className="analytics-bottom-grid">
                <article><FiMapPin /><div><strong>Top Region</strong><span>Dessie &amp; Kombolcha</span></div><b>34%</b></article>
                <article><FiUsers /><div><strong>Visitor Origin</strong><span>Domestic &amp; International</span></div><b>68% / 32%</b></article>
                <article><FiCalendar /><div><strong>Peak Season</strong><span>October – March</span></div><b>High</b></article>
                <article><FiBarChart2 /><div><strong>Growth Forecast</strong><span>Next 12 months</span></div><b>+22%</b></article>
              </div>
            </div>
          </section>
        ) : page === 'services' ? (
          <section className="services-showcase-page">
            <div className="services-showcase-hero">
              <div className="services-showcase-overlay" />
              <div className="services-showcase-copy">
                <h1>South Wollo Smart Tourism Hub:<br /><em>Digital Discovery, Booking, and Zone Analytics</em></h1>
                <p>Discover, Plan, Book and Explore the Beauty of South Wollo<br />with Smart Technology.</p>
                <div className="services-showcase-actions">
                  <a href="#popular-services">Explore Services <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Demo</button>
                </div>
              </div>
              <div className="services-showcase-script">Visit South Wollo<br /><em>Discover More...</em></div>
              <div className="services-showcase-arrows">
                <button type="button" aria-label="Previous service"><FiChevronLeft /></button>
                <button type="button" aria-label="Next service"><FiChevronRight /></button>
              </div>
            </div>

            <div className="services-showcase-content">
              <div className="services-showcase-heading" id="popular-services">
                <span>★</span>
                <h2>Popular Services in South Wollo</h2>
                <button type="button" onClick={() => navigate('tour-booking')}>View All Services <FiChevronRight /></button>
              </div>

              <div className="services-showcase-grid">
                {serviceShowcaseCards.map((service) => (
                  <article className="services-showcase-card" key={service.name}>
                    <div className="services-showcase-image">
                      <img src={service.image} alt={service.name} />
                      <span><FiStar /> {service.rating}</span>
                    </div>
                    <div className="services-showcase-body">
                      <span className="services-showcase-category">{service.category}</span>
                      <h3>{service.name}</h3>
                      <p><FiMapPin /> {service.location}</p>
                      <small>{service.description}</small>
                      <button type="button" onClick={() => navigate('tour-booking')}>Book Now <FiChevronRight /></button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="services-showcase-panels">
                <article className="services-map-panel">
                  <div className="services-map-heading"><FiMapPin /> South Wollo on Map</div>
                  <div className="services-map-art">
                    <span className="services-map-pin one" />
                    <span className="services-map-pin two" />
                    <span className="services-map-pin three" />
                    <span className="services-map-pin four" />
                    <span className="services-map-pin five" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button">Open Map <FiChevronRight /></button>
                </article>

                <article className="services-time-panel">
                  <div className="services-panel-heading"><FiCalendar /> Best Time to Visit</div>
                  <strong>October - March</strong>
                  <p>Dry season for travel, trekking and photography.</p>
                  <button type="button" onClick={() => navigate('tour-booking')}>View Travel Tips <FiChevronRight /></button>
                </article>

                <article className="services-weather-panel">
                  <div className="services-panel-heading"><FiSun /> Current Weather</div>
                  <div className="services-weather-value"><strong>24°C</strong><span>☀</span></div>
                  <p>Mostly Sunny<br />H: 28° &nbsp; L: 16°</p>
                  <button type="button">View Forecast <FiChevronRight /></button>
                </article>

                <article className="services-assistant-panel">
                  <div className="services-panel-heading"><FiMessageCircle /> AI Travel Assistant</div>
                  <p>How can I help you today?</p>
                  <div className="services-assistant-avatar" aria-hidden="true">SW</div>
                  <button type="button">Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : Object.hasOwn(servicePages, page) ? (
          <ServicePage page={page} />
        ) : page === 'hotel-booking' ? (
          <section className="hotel-booking-page">
            <div className="hotel-booking-hero">
              <div className="hotel-booking-overlay" />
              <div className="hotel-booking-copy">
                <span>Comfort · Convenience · Local Hospitality</span>
                <h1>South Wollo <em>Hotel Booking</em></h1>
                <h2>Stay in Comfort, Travel with Ease</h2>
                <p>Book the best hotels in South Wollo and enjoy a memorable stay in a land of beauty.</p>
                <div className="hotel-booking-actions">
                  <a href="#popular-hotels"><FiHome /> Book a Hotel <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Video</button>
                </div>
              </div>
              <div className="hotel-booking-arrows">
                <button type="button" aria-label="Previous hotel"><FiChevronLeft /></button>
                <button type="button" aria-label="Next hotel"><FiChevronRight /></button>
              </div>
            </div>

            <div className="hotel-booking-content">
              <div className="hotels-heading" id="popular-hotels">
                <h2><FiMapPin /> Popular Hotels in South Wollo</h2>
                <span><FiHome /> Comfort Stay · Great Experience</span>
              </div>
              <div className="hotels-grid">
                {hotels.map((hotel) => (
                  <article className="hotel-card" key={hotel.name}>
                    <div className="hotel-card-image">
                      <img src={hotel.image} alt={hotel.name} />
                      <span><FiStar /> {hotel.rating}</span>
                    </div>
                    <div className="hotel-card-body">
                      <h3><FiMapPin /> {hotel.name}</h3>
                      <p><FiMapPin /> {hotel.location}</p>
                      <div>
                        {hotel.amenities.map((amenity) => (
                          <span key={amenity}>{amenity === 'Free Wi-Fi' ? '▥' : amenity === 'Swimming Pool' ? '≈' : amenity === 'Parking' ? 'P' : '♨'} {amenity}</span>
                        ))}
                      </div>
                      <button type="button">Book Now <FiChevronRight /></button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="hotel-booking-panels">
                <article className="hotel-map">
                  <h3><FiMapPin /> Explore South Wollo on Map</h3>
                  <div>
                    <span className="hotel-map-pin one" />
                    <span className="hotel-map-pin two" />
                    <span className="hotel-map-pin three" />
                    <span className="hotel-map-pin four" />
                    <div>HOTEL LOCATIONS</div>
                  </div>
                  <button type="button">Open Map <FiChevronRight /></button>
                </article>
                <article className="hotel-analytics">
                  <div>
                    <FiBarChart2 />
                    <span><strong>Hotel Booking Analytics</strong><small>Discover the growing tourism of South Wollo</small></span>
                  </div>
                  <div className="hotel-stats">
                    <strong>25k+<small>Visitors</small></strong>
                    <strong>120+<small>Bookings</small></strong>
                    <strong>500+<small>Hotels</small></strong>
                  </div>
                  <div className="hotel-chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                </article>
                <article className="hotel-social">
                  <FiSend />
                  <div><strong>Stay Connected</strong><small>Follow Us</small></div>
                  <div className="hotel-social-icons"><FiFacebook /><FiSend /><FiYoutube /><FiInstagram /></div>
                </article>
                <article className="hotel-newsletter">
                  <FiBell />
                  <div><strong>Subscribe for Updates</strong><small>Get the latest news &amp; offers</small></div>
                  <form onSubmit={(event) => event.preventDefault()}>
                    <input type="email" required placeholder="Your email address" aria-label="Email address" />
                    <button type="submit">Subscribe</button>
                  </form>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'tour-booking' ? (
          <section className="tour-booking-page">
            <div className="tour-booking-hero">
              <div className="tour-booking-overlay" />
              <div className="tour-booking-copy">
                <h1>South Wollo<br /><em>Tour Booking &amp; Packages</em></h1>
                <h2>Explore, Book and Experience the Best of South Wollo</h2>
                <div className="tour-booking-benefits">
                  <span>◉ Easy Booking</span>
                  <span>◆ Secure Payment</span>
                  <span>● 24/7 Support</span>
                </div>
                <div className="tour-booking-actions">
                  <a href="#tour-packages"><FiCalendar /> Explore Packages <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Tour</button>
                </div>
              </div>
              <div className="tour-booking-script">Discover<br /><em>South Wollo...</em></div>
              <div className="tour-booking-arrows">
                <button type="button" aria-label="Previous tour"><FiChevronLeft /></button>
                <button type="button" aria-label="Next tour"><FiChevronRight /></button>
              </div>
            </div>

            <div className="tour-booking-content">
              <div className="tour-packages-heading" id="tour-packages">
                <h2><FiMap /> Tour Packages</h2>
                <span>Explore · Book · Travel</span>
              </div>
              <div className="tour-package-tabs" aria-label="Tour package categories">
                {tourPackageTabs.map(([label, count, icon]) => (
                  <button type="button" className={label === 'All Packages' ? 'active' : ''} key={label}>
                    <span>{icon}</span>{label} ({count})
                  </button>
                ))}
                <label className="tour-package-search">
                  <FiSearch />
                  <input type="search" placeholder="Search packages" aria-label="Search tour packages" />
                </label>
              </div>
              <div className="tour-packages-grid">
                {tourPackages.map((tour) => (
                  <article className="tour-package-card" key={tour.name}>
                    <div className="tour-package-image">
                      <img src={tour.image} alt={tour.name} />
                      <span><FiStar /> {tour.rating}</span>
                    </div>
                    <div className="tour-package-body">
                      <h3><FiMapPin /> {tour.name}</h3>
                      <p><FiMapPin /> {tour.location}</p>
                      <div>
                        <span><FiClock /> {tour.duration}</span>
                        <span>▥ {tour.temperature}</span>
                      </div>
                      <strong className="tour-package-price">{tour.price}<small>/ Person</small></strong>
                      <button type="button">Book Now <FiChevronRight /></button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="tour-booking-panels">
                <article className="tour-map">
                  <h3><FiMapPin /> Explore South Wollo on Map</h3>
                  <div>
                    <span className="tour-map-pin one" />
                    <span className="tour-map-pin two" />
                    <span className="tour-map-pin three" />
                    <span className="tour-map-pin four" />
                    <div>TOUR ROUTES</div>
                  </div>
                  <button type="button">Open Map <FiChevronRight /></button>
                </article>
                <article className="tour-analytics">
                  <div>
                    <FiBarChart2 />
                    <span><strong>Tour Booking Analytics</strong><small>Discover the growing tourism of South Wollo</small></span>
                  </div>
                  <div className="tour-stats">
                    <strong>25k+<small>Visitors</small></strong>
                    <strong>120+<small>Bookings</small></strong>
                    <strong>500+<small>Tourists</small></strong>
                  </div>
                  <div className="tour-chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                </article>
                <article className="tour-social">
                  <FiSend />
                  <div><strong>Stay Connected</strong><small>Follow Us</small></div>
                  <div className="tour-social-icons"><FiFacebook /><FiSend /><FiYoutube /><FiInstagram /></div>
                </article>
                <article className="tour-newsletter">
                  <FiBell />
                  <div><strong>Subscribe for Updates</strong><small>Get the latest news &amp; offers</small></div>
                  <form onSubmit={(event) => event.preventDefault()}>
                    <input type="email" required placeholder="Your email address" aria-label="Email address" />
                    <button type="submit">Subscribe</button>
                  </form>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'waterfalls' ? (
          <section className="waterfalls-page">
            <div className="waterfalls-hero">
              <div className="waterfalls-hero-overlay" />
              <div className="waterfalls-hero-copy">
                <span>Fresh air · Natural beauty · Unforgettable moments</span>
                <h1>South Wollo <em>Waterfalls</em></h1>
                <p>Discover breathtaking waterfalls, fresh air, and unforgettable<br />moments in the heart of South Wollo.</p>
                <div className="waterfalls-hero-actions">
                  <a href="#popular-waterfalls">Explore Waterfalls <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Video</button>
                </div>
              </div>
              <div className="waterfalls-arrows">
                <button type="button" aria-label="Previous waterfall"><FiChevronLeft /></button>
                <button type="button" aria-label="Next waterfall"><FiChevronRight /></button>
              </div>
            </div>

            <div className="waterfalls-content">
              <div className="waterfalls-heading" id="popular-waterfalls">
                <h2><FiMapPin /> Popular Waterfalls in South Wollo</h2>
                <span>▲ Nature&apos;s Wonders, Up Close</span>
              </div>
              <div className="waterfalls-grid">
                {waterfalls.map((waterfall) => (
                  <article className="waterfall-card" key={waterfall.name}>
                    <div className="waterfall-card-image">
                      <img src={waterfall.image} alt={waterfall.name} />
                      <span><FiStar /> {waterfall.rating}</span>
                    </div>
                    <div className="waterfall-card-body">
                      <h3><FiMapPin /> {waterfall.name}</h3>
                      <p>{waterfall.location}</p>
                      <div>
                        <span>↔ {waterfall.distance}</span>
                        <span>☀ {waterfall.temperature}</span>
                      </div>
                      <button type="button">View Details <FiChevronRight /></button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="waterfall-panels">
                <article className="waterfall-map">
                  <h3><FiMapPin /> Explore South Wollo on Map</h3>
                  <div>
                    <span className="waterfall-pin one" />
                    <span className="waterfall-pin two" />
                    <span className="waterfall-pin three" />
                    <span className="waterfall-pin four" />
                    <div>WATERFALLS</div>
                  </div>
                  <button type="button">Open Map <FiChevronRight /></button>
                </article>
                <article className="waterfall-analytics">
                  <div>
                    <FiBarChart2 />
                    <span><strong>Waterfall Tourism Analytics</strong><small>Discover the growing tourism of South Wollo</small></span>
                  </div>
                  <div className="waterfall-stats">
                    <strong>25k+<small>Visitors</small></strong>
                    <strong>120+<small>Waterfalls</small></strong>
                    <strong>500+<small>Bookings</small></strong>
                  </div>
                  <div className="waterfall-chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                </article>
                <article className="waterfall-social">
                  <FiSend />
                  <div><strong>Stay Connected</strong><small>Follow Us</small></div>
                  <div className="waterfall-social-icons"><FiFacebook /><FiSend /><FiYoutube /><FiInstagram /></div>
                </article>
                <article className="waterfall-newsletter">
                  <FiBell />
                  <div><strong>Subscribe for Updates</strong><small>Get the latest news &amp; offers</small></div>
                  <form onSubmit={(event) => event.preventDefault()}>
                    <input type="email" required placeholder="Your email address" aria-label="Email address" />
                    <button type="submit">Subscribe</button>
                  </form>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'all-destinations' ? (
          <section className="destination-showcase-page">
            <div className="destination-showcase-hero">
              <div className="destination-showcase-overlay" />
              <div className="destination-showcase-copy">
                <span>South Wollo</span>
                <h1>All Destinations</h1>
                <p>Discover the hidden gems of South Wollo</p>
                <small>Welcome to South Wollo - a land of natural beauty,<br />historical heritage and unforgettable experiences.</small>
                <div className="destination-showcase-actions">
                  <a href="#showcase-destinations">Explore Destinations <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Video</button>
                </div>
              </div>
              <div className="destination-showcase-script">Discover<br /><em>South Wollo...</em></div>
              <div className="destination-showcase-arrows">
                <button type="button" aria-label="Previous destination"><FiChevronLeft /></button>
                <button type="button" aria-label="Next destination"><FiChevronRight /></button>
              </div>
            </div>

            <div className="destination-showcase-content">
              <div className="destination-showcase-heading">
                <FiMapPin />
                <h2>Explore All Destinations in South Wollo</h2>
              </div>
              <nav className="destination-showcase-tabs" aria-label="Destination categories">
                {destinationTabs.map(([label, target, icon]) => (
                  <button
                    type="button"
                    className={target === 'all-destinations' ? 'active' : ''}
                    key={target}
                    onClick={() => navigate(target)}
                  >
                    <span>{icon}</span>{label}
                  </button>
                ))}
              </nav>

              <div className="destination-showcase-grid" id="showcase-destinations">
                {showcaseDestinations.map((destination) => (
                  <article className="destination-showcase-card" key={destination.name}>
                    <div className="destination-showcase-image">
                      <img src={destination.image} alt={destination.name} />
                      <span className={`destination-showcase-category ${destination.category.toLowerCase().replaceAll(' ', '-')}`}>
                        {destination.category}
                      </span>
                      <b><FiStar /> {destination.rating}</b>
                    </div>
                    <div className="destination-showcase-body">
                      <h3>{destination.name}</h3>
                      <p><FiMapPin /> {destination.location}</p>
                      <div>
                        <span>▥ {destination.distance}</span>
                        <span>☀ {destination.temperature}</span>
                      </div>
                      <button type="button">View Details <FiChevronRight /></button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="destination-showcase-panels">
                <article className="showcase-map">
                  <div className="showcase-map-title"><FiMapPin /> Explore South Wollo on Map</div>
                  <div className="showcase-map-art">
                    <span className="showcase-map-pin one" />
                    <span className="showcase-map-pin two" />
                    <span className="showcase-map-pin three" />
                    <span className="showcase-map-pin four" />
                    <span className="showcase-map-pin five" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button">Open Interactive Map <FiChevronRight /></button>
                </article>

                <article className="showcase-analytics">
                  <div className="showcase-analytics-title"><FiBarChart2 /> South Wollo Tourism Analytics</div>
                  <div className="showcase-analytics-stats">
                    <span><strong>25K+</strong>Visitors</span>
                    <span><strong>120+</strong>Destinations</span>
                    <span><strong>500+</strong>Bookings</span>
                  </div>
                  <div className="showcase-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
                </article>

                <article className="showcase-social">
                  <div className="showcase-social-title"><FiSend /> Follow Us</div>
                  <div className="showcase-social-icons">
                    <FiFacebook /><FiSend /><FiYoutube /><FiInstagram />
                  </div>
                </article>

                <article className="showcase-newsletter">
                  <div className="showcase-newsletter-title"><FiBell /> Subscribe for Updates</div>
                  <small>Get the latest travel news &amp; offers</small>
                  <form onSubmit={(event) => event.preventDefault()}>
                    <input type="email" required placeholder="Your email address" aria-label="Email address" />
                    <button type="submit">Subscribe</button>
                  </form>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'forests' ? (
          <section className="forests-page">
            <div className="forests-hero">
              <div className="forests-hero-overlay" />
              <div className="forests-hero-copy">
                <span>Ancient woodlands · Living biodiversity · Responsible exploration</span>
                <h1>Forests of <em>South Wollo</em></h1>
                <p>Explore ancient afro-montane woodlands, natural reserves, rich indigenous<br />biodiversity, and eco-trekking trails across South Wollo.</p>
                <div className="forests-hero-actions">
                  <a href="#forest-feature">Explore Natural Forests <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Forest Tour</button>
                </div>
              </div>
              <div className="forests-breadcrumb">Destinations <span>›</span> Forests</div>
            </div>

            <div className="forests-content">
              <article className="forest-feature" id="forest-feature">
                <div className="forest-feature-heading">
                  <div>
                    <span className="forest-kicker">Pristine Afro-Montane Reserve</span>
                    <h2>Denkoro Forest (Dengoro Nature Reserve)</h2>
                    <p><FiMapPin /> Saynt / Borena area, South Wollo, Ethiopia <b>Top Recommended</b></p>
                  </div>
                  <div className="forest-rating"><FiStar /> 4.9 <small>Exceptional</small></div>
                </div>
                <div className="forest-feature-grid">
                  <div className="forest-feature-copy">
                    <h3>A living wilderness of extraordinary biodiversity</h3>
                    <p>A remarkably intact ancient afro-montane forest reserve home to diverse indigenous flora, endemic wildlife, rare birds, medicinal plants, and scenic trekking trails.</p>
                    <div className="forest-tags">
                      <span>Ancient Afromontane</span>
                      <span>Eco-Trekking</span>
                      <span>Bird Watching</span>
                      <span>Endemic Flora &amp; Fauna</span>
                      <span>Scenic Waterfalls</span>
                    </div>
                    <button type="button">Explore Denkoro Forest &amp; Tours <FiChevronRight /></button>
                  </div>
                  <div className="forest-gallery">
                    <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=700&q=85" alt="Denkoro forest" />
                    <img src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=700&q=85" alt="Forest trail" />
                    <img src="https://images.unsplash.com/photo-1484406566174-9da000fda645?auto=format&fit=crop&w=700&q=85" alt="Forest wildlife" />
                    <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=85" alt="Forest mountain view" />
                  </div>
                </div>
              </article>

              <section className="protected-forests">
                <div className="protected-forests-heading">
                  <div>
                    <span>Protected forest reserves</span>
                    <h2>Protected Forest Reserves of South Wollo</h2>
                  </div>
                  <p>Explore conservation landscapes that protect watersheds, wildlife and indigenous culture.</p>
                </div>
                <div className="protected-forests-grid">
                  {protectedForests.map((forest) => (
                    <article className="protected-forest-card" key={forest.name}>
                      <img src={forest.image} alt={forest.name} />
                      <div>
                        <div className="protected-forest-title">
                          <h3>{forest.name}</h3>
                          <span><FiStar /> {forest.rating}</span>
                        </div>
                        <p><FiMapPin /> {forest.location}</p>
                        <small>{forest.description}</small>
                        <button type="button">View Details <FiChevronRight /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="forest-insights">
                <div className="forest-highlights">
                  <h3>Forest &amp; Eco-Tourism Highlights</h3>
                  <div>
                    <span>✓ 4 Major Protected Forest Reserves</span>
                    <span>✓ Highland Eco-Trails</span>
                    <span>✓ Endemic Wildlife &amp; Bird Species</span>
                    <span>✓ Community-Led Guiding</span>
                  </div>
                </div>
                <div className="forest-season">
                  <h3><FiClock /> Best Time to Visit</h3>
                  <strong>October to May</strong>
                  <p>Dry season for optimal forest hiking, birdwatching, and nature photography.</p>
                </div>
                <div className="forest-assistant">
                  <div>
                    <strong>✦ Smart Forest Guide</strong>
                    <p>Book local eco-guides and find trekking routes that protect the forest.</p>
                    <button type="button" onClick={() => setAssistantOpen(true)}><FiMessageCircle /> Chat with AI</button>
                  </div>
                  <span aria-hidden="true">♣</span>
                </div>
              </section>
            </div>
          </section>
        ) : page === 'mountains' ? (
          <section className="mountains-page">
            <div className="mountains-hero">
              <div className="mountains-hero-overlay" />
              <div className="mountains-hero-copy">
                <span>Above the clouds · Trails of discovery · Highland horizons</span>
                <h1>Mountains of <em>South Wollo</em></h1>
                <p>Explore dramatic peaks, scenic high-altitude viewpoints, hiking trails, and<br />mountain wilderness across South Wollo.</p>
                <div className="mountains-hero-actions">
                  <a href="#major-peaks">Explore Mountain Peaks <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Mountain Tour</button>
                </div>
              </div>
              <div className="mountains-breadcrumb">Destinations <span>›</span> Mountains</div>
            </div>

            <div className="mountains-content">
              <section className="major-peaks" id="major-peaks">
                <div className="mountains-section-heading">
                  <div>
                    <span>Summit collection</span>
                    <h2>Major Mountain Peaks of South Wollo</h2>
                  </div>
                  <p>Iconic summits where panoramic views meet unforgettable trails.</p>
                </div>
                <div className="major-peaks-grid">
                  {majorPeaks.map((peak) => (
                    <article className="major-peak-card" key={peak.name}>
                      <div className="major-peak-copy">
                        <div className="peak-title-row">
                          <h3>{peak.name}</h3>
                          <span><FiStar /> {peak.rating}</span>
                        </div>
                        <p className="peak-location"><FiMapPin /> {peak.location} <i>{peak.subtitle}</i></p>
                        <p className="peak-overview"><b>Overview:</b> {peak.description}</p>
                        <button type="button">View Details &amp; Trails <FiChevronRight /></button>
                      </div>
                      <div className="major-peak-images">
                        <img src={peak.image} alt={peak.name} />
                        <img src="https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=500&q=85" alt={`${peak.name} trail`} />
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="park-peaks">
                <div className="park-peaks-heading">
                  <div>
                    <span>Protected highlands</span>
                    <h2>Borena-Saynt National Park High-Altitude Peaks</h2>
                    <p>The protected mountain peaks inside the park are ideal for trekking, mountaineering, and wildlife spotting.</p>
                  </div>
                  <div className="mountain-assistant">
                    <div>
                      <strong>✦ Smart Mountain Guide</strong>
                      <p>Find trails, weather windows and the right route for your adventure.</p>
                      <button type="button"><FiMessageCircle /> Plan my hike</button>
                    </div>
                    <span aria-hidden="true">▲</span>
                  </div>
                </div>
                <div className="park-peaks-grid">
                  {parkPeaks.map(([name, location, description, image]) => (
                    <article className="park-peak-card" key={name}>
                      <img src={image} alt={name} />
                      <div>
                        <h3>{name}</h3>
                        <p><FiMapPin /> {location}</p>
                        <small>{description}</small>
                        <button type="button">Explore peak <FiChevronRight /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </section>
        ) : page === 'lakes' ? (
          <section className="lakes-page">
            <div className="lakes-hero">
              <div className="lakes-hero-overlay" />
              <div className="lakes-hero-copy">
                <span>Tranquil waters · Island heritage · Highland serenity</span>
                <h1>Lakes of <em>South Wollo</em></h1>
                <p>Discover tranquil waters, historic island monasteries, and pristine<br />highland crater lakes across South Wollo.</p>
                <div className="lakes-hero-actions">
                  <a href="#lake-feature">Explore Lakes <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Lake Tours</button>
                </div>
              </div>
              <div className="lakes-breadcrumb">Destinations <span>›</span> Lakes</div>
            </div>

            <div className="lakes-content">
              <article className="lake-feature" id="lake-feature">
                <div className="lake-feature-heading">
                  <div>
                    <span className="lake-kicker">The Jewel of South Wollo</span>
                    <h2>Lake Hayq &amp; Debre Hayq Estifanos</h2>
                    <p><FiMapPin /> Tehulderie Woreda, Hayq · 30 km from Dessie <b>Top Recommended</b></p>
                  </div>
                  <div className="lake-rating"><FiStar /> 4.9 <small>Excellent</small></div>
                </div>
                <div className="lake-feature-grid">
                  <div className="lake-feature-copy">
                    <h3>Lake Hayq (Lake Hayq) &amp; Debre Hayq Estifanos Monastery</h3>
                    <p>Ethiopia&apos;s sacred highland lake, renowned for its 13th-century island monastery, endemic birds, traditional boats, kayaking, and hiking trails.</p>
                    <div className="lake-tags">
                      <span>Island Monastery</span>
                      <span>Bird Watching</span>
                      <span>Boating &amp; Kayaking</span>
                      <span>Local Fish Cuisine</span>
                      <span>Eco-Lodge Stays</span>
                    </div>
                    <button type="button">Explore Lake Hayq &amp; Monastery <FiChevronRight /></button>
                  </div>
                  <div className="lake-gallery">
                    <img className="lake-main-image" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=90" alt="Lake Hayq" />
                    <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=500&q=85" alt="Lake boat" />
                    <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=500&q=85" alt="Island monastery" />
                    <img src="https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=500&q=85" alt="Lake birdlife" />
                  </div>
                </div>
              </article>

              <section className="lake-directory">
                <div className="lake-directory-heading">
                  <div>
                    <span>Lake collection</span>
                    <h2>Other Notable Lakes</h2>
                  </div>
                  <p>Explore South Wollo&apos;s diverse lakes, wetlands, and highland water landscapes.</p>
                </div>
                <div className="lake-directory-grid">
                  {notableLakes.map((lake) => (
                    <article className="lake-directory-card" key={lake.name}>
                      <img src={lake.image} alt={lake.name} />
                      <div className="lake-directory-body">
                        <div className="lake-directory-title">
                          <h3>{lake.name}</h3>
                          <span><FiStar /> {lake.rating}</span>
                        </div>
                        <p><FiMapPin /> {lake.location}</p>
                        <small>{lake.description}</small>
                        <button type="button">Discover lake <FiChevronRight /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </section>
        ) : page === 'wildlife' ? (
          <section className="wildlife-page">
            <div className="wildlife-hero">
              <div className="wildlife-hero-overlay" />
              <div className="wildlife-hero-copy">
                <span>Protected landscapes · Rare wildlife · Responsible travel</span>
                <h1>National Parks <em>&amp; Wildlife</em></h1>
                <p>Discover the pristine highland wilderness, rare endemic wildlife, and breathtaking<br />natural ecosystems of South Wollo.</p>
                <div className="wildlife-hero-actions">
                  <a href="#protected-areas">Explore Protected Areas <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Wildlife Tour</button>
                </div>
              </div>
              <div className="wildlife-caption">
                <strong>Borena-Saynt Worehimeno National Park</strong>
                <span>South Wollo, Ethiopia</span>
              </div>
            </div>

            <div className="wildlife-content" id="protected-areas">
              <div className="wildlife-main">
                <article className="park-feature">
                  <div className="park-heading">
                    <div>
                      <span className="park-label">Official National Park</span>
                      <h2>Borena-Saynt Worehimeno National Park</h2>
                      <p><FiMapPin /> South Wollo, Ethiopia · 100 km from Dessie</p>
                    </div>
                    <button type="button">View Details &amp; Guided Tours <FiChevronRight /></button>
                  </div>
                  <p className="park-description">A remarkable highland sanctuary where dramatic escarpments, montane forests and open grasslands support rare endemic wildlife and unforgettable trekking experiences.</p>
                  <div className="species-heading">
                    <h3>Wildlife Attractions</h3>
                    <span>Discover the species that call this landscape home</span>
                  </div>
                  <div className="species-grid">
                    {wildlifeSpecies.map(([name, description, image]) => (
                      <article className="species-card" key={name}>
                        <img src={image} alt={name} />
                        <div><strong>{name}</strong><span>{description}</span></div>
                      </article>
                    ))}
                  </div>
                  <div className="park-facts">
                    <div><span>▥</span><strong>2 Major</strong><small>Protected Areas</small></div>
                    <div><span>♧</span><strong>Endemic</strong><small>Wildlife Focus</small></div>
                    <div><span>⌁</span><strong>Highland</strong><small>Trekking Routes</small></div>
                    <div><span>♟</span><strong>Community</strong><small>Local Guides</small></div>
                  </div>
                </article>

                <aside className="wildlife-side">
                  <article className="community-card">
                    <span className="side-kicker">Community conservation</span>
                    <h2>Guna Community Protected Area</h2>
                    <p>A community-managed conservation area preserving pristine alpine biodiversity, scenic trekking trails and cultural wildlife knowledge.</p>
                    <div className="community-images">
                      <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=300&q=85" alt="Mountain landscape" />
                      <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=300&q=85" alt="Highland trail" />
                      <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=300&q=85" alt="Community landscape" />
                    </div>
                    <a href="#protected-areas">Explore community area <FiChevronRight /></a>
                  </article>
                  <article className="season-card">
                    <div><FiSun /><span>Best time to visit</span></div>
                    <strong>October to April</strong>
                    <p>Dry-season trails, clearer views and excellent wildlife spotting.</p>
                  </article>
                  <article className="wildlife-assistant">
                    <div>
                      <span>✦ Smart Safari Assistant</span>
                      <p>Your AI guide for wildlife routes, seasons and conservation-friendly trips.</p>
                      <button type="button"><FiMessageCircle /> Plan my safari</button>
                    </div>
                    <div className="wildlife-bot" aria-hidden="true"><b>SW</b><i>⌁</i></div>
                  </article>
                </aside>
              </div>
            </div>
          </section>
        ) : page === 'cultural' ? (
          <section className="cultural-page">
            <div className="cultural-hero">
              <div className="cultural-hero-overlay" />
              <div className="cultural-hero-copy">
                <span>Living heritage · Local stories · Authentic experiences</span>
                <h1>Cultural Attractions <em>— South Wollo Only</em></h1>
                <p>Explore rich living traditions, vibrant cultural centers, bustling traditional markets,<br />and the heritage of South Wollo, Ethiopia.</p>
                <div className="breadcrumbs">Home › Destinations › Cultural Attractions</div>
                <div className="cultural-tabs">
                  <a className="active" href="#cultural-content">All Cultural Attractions</a>
                  <a href="#cultural-content">Museums &amp; Centers</a>
                  <a href="#cultural-content">Traditional Markets</a>
                  <a href="#cultural-content">Heritage Buildings</a>
                  <a href="#cultural-content">Music &amp; Dance</a>
                  <a href="#cultural-content">Food &amp; Cuisine</a>
                </div>
              </div>
            </div>
            <div className="cultural-content" id="cultural-content">
              {culturalGroups.map((group) => (
                <section className="cultural-group" key={group.title}>
                  <div className="cultural-group-heading">
                    <h2><span>{group.icon}</span>{group.title}</h2>
                    <p>Experience the traditions that make South Wollo unforgettable.</p>
                  </div>
                  <div className="cultural-grid">
                    {group.items.map(([name, location, distance, temperature, rating, image]) => (
                      <article className="cultural-card" key={name}>
                        <div className="cultural-card-image">
                          <img src={image} alt={name} />
                          <span><FiStar /> {rating}</span>
                          <div className="cultural-card-shade" />
                        </div>
                        <div className="cultural-card-body">
                          <h3>{name}</h3>
                          <p><FiMapPin /> {location}</p>
                          <div><span>↔ {distance}</span><span>☀ {temperature}</span></div>
                          <button type="button">Discover culture <FiChevronRight /></button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>
        ) : page === 'religious' ? (
          <section className="religious-page">
            <div className="religious-hero">
              <div className="religious-hero-overlay" />
              <div className="religious-hero-copy">
                <span>Faith · Heritage · Pilgrimage</span>
                <h1>Religious Sites <em>— South Wollo Only</em></h1>
                <p>Explore sacred monasteries, historic churches, revered mosques, and spiritual pilgrimage<br />destinations across South Wollo, Ethiopia.</p>
                <div className="breadcrumbs">Home › Destinations › Religious Sites</div>
                <div className="religious-tabs">
                  <a className="active" href="#religious-content">All Religious Sites</a>
                  <a href="#religious-content">Monasteries &amp; Pilgrimage</a>
                  <a href="#religious-content">Churches</a>
                  <a href="#religious-content">Mosques &amp; Islamic Shrines</a>
                  <a href="#religious-content">Muslim Spiritual Retreats</a>
                </div>
              </div>
            </div>
            <div className="religious-content" id="religious-content">
              {religiousGroups.map((group) => (
                <section className="religious-group" key={group.title}>
                  <div className="religious-group-heading">
                    <h2><span>{group.icon}</span>{group.title}</h2>
                    <p>Discover places of faith, reflection and living tradition.</p>
                  </div>
                  <div className="religious-grid">
                    {group.items.map(([name, location, distance, temperature, rating, image]) => (
                      <article className="religious-card" key={name}>
                        <div className="religious-card-image">
                          <img src={image} alt={name} />
                          <span><FiStar /> {rating}</span>
                          <div className="religious-card-shade" />
                        </div>
                        <div className="religious-card-body">
                          <h3>{name}</h3>
                          <p><FiMapPin /> {location}</p>
                          <div><span>↔ {distance}</span><span>☀ {temperature}</span></div>
                          <button type="button">Explore site <FiChevronRight /></button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>
        ) : page === 'historical' ? (
          <section className="historical-page">
            <div className="historical-hero">
              <div className="historical-hero-overlay" />
              <div className="historical-hero-copy">
                <span>Stories carved in stone · Heritage preserved</span>
                <h1>Historical Sites <em>— South Wollo Only</em></h1>
                <p>Explore historic palaces, ancient monasteries, heritage museums, and legendary battlefields<br />of South Wollo, Ethiopia.</p>
                <div className="breadcrumbs">Home › Destinations › Historical Sites</div>
                <div className="historical-tabs">
                  <a className="active" href="#historical-content">All Historical Sites</a>
                  <a href="#historical-content">Palaces &amp; Buildings</a>
                  <a href="#historical-content">Museums &amp; Culture</a>
                  <a href="#historical-content">Monasteries</a>
                  <a href="#historical-content">Churches</a>
                  <a href="#historical-content">Battlefields &amp; Heritage</a>
                </div>
              </div>
            </div>
            <div className="historical-content" id="historical-content">
              {historicalGroups.map((group) => (
                <section className="historical-group" key={group.title}>
                  <div className="historical-group-heading">
                    <h2><span>{group.icon}</span>{group.title}</h2>
                    <button type="button">Explore collection <FiChevronRight /></button>
                  </div>
                  <div className="historical-grid">
                    {group.items.map(([name, location, distance, temperature, rating, image]) => (
                      <article className="historical-card" key={name}>
                        <div className="historical-card-image">
                          <img src={image} alt={name} />
                          <span><FiStar /> {rating}</span>
                        </div>
                        <div className="historical-card-body">
                          <h3>{name}</h3>
                          <p><FiMapPin /> {location}</p>
                          <div><span>↔ {distance}</span><span>☀ {temperature}</span></div>
                          <button type="button">View Details <FiChevronRight /></button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>
        ) : page === 'travel-tips' ? (
          <section className="travel-tips-page">
            <div className="travel-tips-hero">
              <div className="travel-tips-overlay" />
              <div className="travel-tips-copy">
                <span className="travel-tips-label">South Wollo · Plan with Confidence</span>
                <h1>Travel Tips<br /><em>&amp; Guidelines</em></h1>
                <h2>Prepare for a safe, respectful and unforgettable journey</h2>
                <p>Get practical advice for planning, transportation, culture,<br />weather, safety and responsible travel in South Wollo.</p>
                <div className="travel-tips-actions">
                  <a href="#travel-guidelines">View Travel Guidelines <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Travel Guide</button>
                </div>
              </div>
              <div className="travel-tips-script">Travel Smart · Travel Safe<br /><em>Explore South Wollo...</em></div>
              <div className="travel-tips-arrows">
                <button type="button" aria-label="Previous travel tips"><FiChevronLeft /></button>
                <button type="button" aria-label="Next travel tips"><FiChevronRight /></button>
              </div>
            </div>

            <div className="travel-tips-content">
              <div className="travel-guidelines-heading" id="travel-guidelines">
                <div><span>Essential visitor guidance</span><h2>Travel Tips &amp; Guidelines</h2></div>
                <p>Simple recommendations for a smooth and responsible South Wollo experience.</p>
              </div>
              <div className="travel-tip-grid">
                {travelTips.map(([title, description, icon]) => (
                  <article className="travel-tip-card" key={title}>
                    <span>{icon}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <button type="button">Read Guidance <FiChevronRight /></button>
                  </article>
                ))}
              </div>

              <div className="travel-checklist">
                <article className="travel-checklist-card">
                  <div><FiCalendar /> Before You Go</div>
                  <span>✓ Check the weather forecast</span>
                  <span>✓ Choose the best travel season</span>
                  <span>✓ Confirm accommodation and routes</span>
                  <span>✓ Save emergency contact details</span>
                </article>
                <article className="travel-checklist-card">
                  <div><FiMapPin /> While Exploring</div>
                  <span>✓ Use reliable local guides</span>
                  <span>✓ Carry water and sun protection</span>
                  <span>✓ Respect local communities</span>
                  <span>✓ Keep your route and location updated</span>
                </article>
                <article className="travel-checklist-card">
                  <div><FiInfo /> Responsible Travel</div>
                  <span>✓ Protect natural landscapes</span>
                  <span>✓ Support local businesses</span>
                  <span>✓ Avoid littering and wildlife disturbance</span>
                  <span>✓ Follow site rules and signs</span>
                </article>
              </div>

              <div className="travel-tips-panels">
                <article className="tips-weather-panel">
                  <div><FiSun /> Weather &amp; Best Time</div>
                  <strong>24°C</strong>
                  <p>Mostly Sunny · October–March is ideal for travel.</p>
                  <button type="button" onClick={() => navigate('weather')}>View Forecast <FiChevronRight /></button>
                </article>
                <article className="tips-map-panel">
                  <div><FiMapPin /> Plan Your Route</div>
                  <div className="tips-map-art">
                    <span className="tips-map-pin one" />
                    <span className="tips-map-pin two" />
                    <span className="tips-map-pin three" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>Open GPS Map <FiChevronRight /></button>
                </article>
                <article className="tips-support-panel">
                  <div><FiHeadphones /> Emergency Support</div>
                  <strong>+251 960 886 793</strong>
                  <p>Available 24/7 for visitor assistance.</p>
                  <a href="tel:+251960886793">Call Now <FiChevronRight /></a>
                </article>
                <article className="tips-assistant-panel">
                  <div><FiMessageCircle /> Need Personalized Advice?</div>
                  <p>Ask our AI travel assistant for guidance tailored to your journey.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => navigate('ai-assistant')}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'local-communities' ? (
          <section className="local-communities-page">
            <div className="local-communities-hero">
              <div className="local-communities-overlay" />
              <div className="local-communities-copy">
                <span className="local-communities-label">South Wollo · People &amp; Hospitality</span>
                <h1>Local Communities</h1>
                <h2>Experience the warmth of South Wollo&apos;s people</h2>
                <p>Meet welcoming communities, discover local traditions,<br />and travel in a way that creates meaningful connection.</p>
                <div className="local-communities-actions">
                  <a href="#community-experiences">Explore Communities <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Community Stories</button>
                </div>
              </div>
              <div className="local-communities-script">Warm Hearts · Rich Stories<br /><em>South Wollo Communities...</em></div>
              <div className="local-communities-arrows">
                <button type="button" aria-label="Previous community"><FiChevronLeft /></button>
                <button type="button" aria-label="Next community"><FiChevronRight /></button>
              </div>
            </div>

            <div className="local-communities-content">
              <div className="community-story" id="community-experiences">
                <div className="community-story-copy">
                  <span>People make the journey</span>
                  <h2>Discover Life, Culture &amp; Hospitality</h2>
                  <p>South Wollo&apos;s communities welcome visitors with genuine hospitality and a deep connection to land, heritage and family. Every visit can become an exchange of stories, knowledge and respect.</p>
                  <div className="community-story-facts">
                    <span><strong>Many</strong>local communities</span>
                    <span><strong>Living</strong>traditions</span>
                    <span><strong>Shared</strong>stories</span>
                  </div>
                  <button type="button" onClick={() => navigate('tourist-guide')}>Meet Local Guides <FiChevronRight /></button>
                </div>
                <div className="community-story-gallery">
                  <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=88" alt="South Wollo local community" />
                  <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=85" alt="Community member" />
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=85" alt="Community hospitality" />
                </div>
              </div>

              <div className="community-experience-heading">
                <div><span>Travel with purpose</span><h2>Community Experiences</h2></div>
                <p>Connect respectfully with the people and places that make South Wollo special.</p>
              </div>
              <div className="community-experience-grid">
                {communityExperiences.map(([title, description, icon, image]) => (
                  <article className="community-experience-card" key={title}>
                    <img src={image} alt={title} />
                    <div><span>{icon}</span><h3>{title}</h3><p>{description}</p><button type="button">Explore Experience <FiChevronRight /></button></div>
                  </article>
                ))}
              </div>

              <div className="local-community-panels">
                <article className="community-values-panel">
                  <h2>Travel Responsibly</h2>
                  <span>✓ Ask before photographing people</span>
                  <span>✓ Support local businesses</span>
                  <span>✓ Respect traditions and privacy</span>
                  <span>✓ Learn from local hosts</span>
                </article>
                <article className="community-map-panel">
                  <div><FiMapPin /> Community Destinations</div>
                  <div className="community-map-art">
                    <span className="community-map-pin one" />
                    <span className="community-map-pin two" />
                    <span className="community-map-pin three" />
                    <span className="community-map-pin four" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>Open Map <FiChevronRight /></button>
                </article>
                <article className="community-guide-panel">
                  <div><FiUsers /> Local Community Guides</div>
                  <p>Travel with guides who share authentic stories and local knowledge.</p>
                  <button type="button" onClick={() => navigate('tourist-guide')}>Find a Guide <FiChevronRight /></button>
                </article>
                <article className="community-assistant-panel">
                  <div><FiMessageCircle /> Plan a Community Visit</div>
                  <p>Let our AI assistant create a respectful and meaningful itinerary.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => navigate('ai-assistant')}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'tourist-attractions' ? (
          <section className="tourist-attractions-page">
            <div className="tourist-attractions-hero">
              <div className="tourist-attractions-overlay" />
              <div className="tourist-attractions-copy">
                <span className="tourist-attractions-label">South Wollo · Discover More</span>
                <h1>Tourist Attractions</h1>
                <h2>Explore the most beautiful destinations in South Wollo</h2>
                <p>From sacred heritage and mountain landscapes to lakes, forests,<br />waterfalls and living culture, discover a journey made for you.</p>
                <div className="tourist-attractions-actions">
                  <a href="#tourist-attraction-grid">Explore Attractions <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch South Wollo</button>
                </div>
              </div>
              <div className="tourist-attractions-script">Explore · Experience<br /><em>South Wollo...</em></div>
              <div className="tourist-attractions-arrows">
                <button type="button" aria-label="Previous attraction"><FiChevronLeft /></button>
                <button type="button" aria-label="Next attraction"><FiChevronRight /></button>
              </div>
            </div>

            <div className="tourist-attractions-content">
              <div className="tourist-attractions-toolbar">
                <div>
                  <span>Featured destinations</span>
                  <h2>Explore South Wollo Attractions</h2>
                </div>
                <div>
                  <button type="button" className="active">All Attractions</button>
                  <button type="button">Nature</button>
                  <button type="button">Heritage</button>
                  <button type="button">Culture</button>
                  <button type="button">Wildlife</button>
                </div>
              </div>

              <div className="tourist-attractions-grid" id="tourist-attraction-grid">
                {showcaseDestinations.map((destination) => (
                  <article className="tourist-attraction-card" key={destination.name}>
                    <div className="tourist-attraction-image">
                      <img src={destination.image} alt={destination.name} />
                      <span>{destination.category}</span>
                      <b><FiStar /> {destination.rating}</b>
                    </div>
                    <div className="tourist-attraction-body">
                      <h3>{destination.name}</h3>
                      <p><FiMapPin /> {destination.location}</p>
                      <div><span>↔ {destination.distance}</span><span>☀ {destination.temperature}</span></div>
                      <button type="button">View Attraction <FiChevronRight /></button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="tourist-attractions-panels">
                <article className="attraction-map-panel">
                  <div><FiMapPin /> Explore South Wollo on Map</div>
                  <div className="attraction-map-art">
                    <span className="attraction-map-pin one" />
                    <span className="attraction-map-pin two" />
                    <span className="attraction-map-pin three" />
                    <span className="attraction-map-pin four" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>Open Map <FiChevronRight /></button>
                </article>
                <article className="attraction-feature-panel">
                  <div><FiSun /> Why Explore South Wollo?</div>
                  <span>✓ Diverse Natural Landscapes</span>
                  <span>✓ Sacred &amp; Historic Heritage</span>
                  <span>✓ Authentic Local Culture</span>
                  <span>✓ Memorable Adventure Routes</span>
                </article>
                <article className="attraction-guide-panel">
                  <div><FiUsers /> Explore with Local Guides</div>
                  <p>Discover hidden stories and routes with trusted South Wollo guides.</p>
                  <button type="button" onClick={() => navigate('tourist-guide')}>Find a Guide <FiChevronRight /></button>
                </article>
                <article className="attraction-assistant-panel">
                  <div><FiMessageCircle /> Plan Your Journey</div>
                  <p>Let our AI assistant recommend the perfect attractions for you.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => navigate('ai-assistant')}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'contact' ? (
          <section className="contact-page">
            <div className="contact-hero">
              <div className="contact-hero-overlay" />
              <div className="contact-hero-copy">
                <span className="contact-label">South Wollo · Visitor Support</span>
                <h1>Contact <em>South Wollo</em></h1>
                <h2>We are here to help plan your journey</h2>
                <p>Ask about destinations, tours, hotels, guides, transport,<br />or emergency assistance. Our local team is ready to help.</p>
                <div className="contact-hero-actions">
                  <a href="#contact-form">Send a Message <FiChevronRight /></a>
                  <a href="tel:+251960886793"><FiHeadphones /> Call Support</a>
                </div>
              </div>
              <div className="contact-script">Talk to Us...<br /><em>Explore South Wollo...</em></div>
            </div>

            <div className="contact-content">
              <div className="contact-main-grid">
                <article className="contact-form-card" id="contact-form">
                  <div className="contact-section-heading">
                    <span>Send an inquiry</span>
                    <h2>How Can We Help?</h2>
                    <p>Complete the form and our tourism team will respond as soon as possible.</p>
                  </div>
                  {contactSubmitted ? (
                    <div className="contact-success" role="status">
                      <span>✓</span>
                      <h3>Thank you for contacting us!</h3>
                      <p>Your message has been received. A South Wollo tourism team member will contact you soon.</p>
                      <button type="button" onClick={() => setContactSubmitted(false)}>Send Another Message</button>
                    </div>
                  ) : (
                    <form onSubmit={(event) => {
                      event.preventDefault()
                      setContactSubmitted(true)
                    }}>
                      <label><span>Full Name</span><input type="text" required placeholder="Enter your full name" /></label>
                      <label><span>Email Address</span><input type="email" required placeholder="you@example.com" /></label>
                      <label><span>Phone Number</span><input type="tel" placeholder="+251 ..." /></label>
                      <label><span>Inquiry Type</span><select defaultValue=""><option value="" disabled>Select a topic</option><option>Destination Information</option><option>Tour Booking</option><option>Hotel Booking</option><option>Tourist Guide</option><option>Emergency Support</option><option>Other</option></select></label>
                      <label className="contact-message-field"><span>Your Message</span><textarea required rows="5" placeholder="Tell us how we can help..." /></label>
                      <button type="submit">Send Message <FiChevronRight /></button>
                    </form>
                  )}
                </article>

                <aside className="contact-details-column">
                  <article className="contact-detail-card">
                    <span><FiMapPin /></span>
                    <div><strong>Visit Our Office</strong><p>South Wollo Tourism Hub<br />Dessie, South Wollo, Ethiopia</p></div>
                  </article>
                  <article className="contact-detail-card">
                    <span><FiHeadphones /></span>
                    <div><strong>Call Us</strong><a href="tel:+251960886793">+251 960 886 793</a><small>24/7 Emergency Support</small></div>
                  </article>
                  <article className="contact-detail-card">
                    <span>✉</span>
                    <div><strong>Email Us</strong><a href="mailto:info@southwollo.tour.et">info@southwollo.tour.et</a><small>We reply within 24 hours</small></div>
                  </article>
                  <article className="contact-hours-card">
                    <div><FiClock /> Office Hours</div>
                    <span><b>Monday – Friday</b><small>8:30 AM – 5:30 PM</small></span>
                    <span><b>Saturday</b><small>9:00 AM – 1:00 PM</small></span>
                    <span><b>Sunday</b><small>Emergency support only</small></span>
                  </article>
                </aside>
              </div>

              <div className="contact-support-grid">
                <article className="contact-map-card">
                  <div><FiMapPin /> Find Us in South Wollo</div>
                  <div className="contact-map-art">
                    <span className="contact-map-pin one" />
                    <span className="contact-map-pin two" />
                    <span className="contact-map-pin three" />
                    <strong>Dessie · South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>Open GPS Map <FiChevronRight /></button>
                </article>
                <article className="contact-faq-card">
                  <div><FiInfo /> Frequently Asked Questions</div>
                  <details><summary>How do I book a South Wollo tour?</summary><p>Choose a package, select your dates, and submit your booking request.</p></details>
                  <details><summary>Can I get a local tourist guide?</summary><p>Yes. Visit Tourist Guides to find verified local experts.</p></details>
                  <details><summary>How do I reach emergency support?</summary><p>Call +251 960 886 793 anytime, day or night.</p></details>
                </article>
                <article className="contact-social-card">
                  <div><FiSend /> Stay Connected</div>
                  <p>Follow South Wollo for travel news, offers and destination stories.</p>
                  <div>
                    <a href="#contact" aria-label="Facebook"><FiFacebook /></a>
                    <a href="#contact" aria-label="Telegram"><FiSend /></a>
                    <a href="#contact" aria-label="YouTube"><FiYoutube /></a>
                    <a href="#contact" aria-label="Instagram"><FiInstagram /></a>
                  </div>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'history' ? (
          <section className="history-page">
            <div className="history-hero">
              <div className="history-overlay" />
              <div className="history-copy">
                <span className="history-label">South Wollo · Heritage &amp; Memory</span>
                <h1>Our History</h1>
                <h2>A story shaped by people, culture and heritage</h2>
                <p>Explore centuries of traditions, sacred places and cultural achievements<br />that continue to define South Wollo today.</p>
                <div className="history-actions">
                  <a href="#history-timeline">Explore Our Story <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Heritage Story</button>
                </div>
              </div>
              <div className="history-script">Heritage · Legacy<br /><em>Stories of South Wollo...</em></div>
              <div className="history-arrows">
                <button type="button" aria-label="Previous history"><FiChevronLeft /></button>
                <button type="button" aria-label="Next history"><FiChevronRight /></button>
              </div>
            </div>

            <div className="history-content">
              <div className="history-feature" id="history-timeline">
                <div className="history-feature-copy">
                  <span>South Wollo through the ages</span>
                  <h2>Where History Lives in Every Landscape</h2>
                  <p>From ancient kingdoms and sacred monasteries to vibrant modern communities, South Wollo preserves a powerful legacy. Its history is carried through architecture, oral traditions, art, faith and the people who call this highland region home.</p>
                  <div className="history-facts">
                    <span><strong>Centuries</strong>of heritage</span>
                    <span><strong>10+</strong>historic sites</span>
                    <span><strong>Living</strong>traditions</span>
                  </div>
                  <button type="button" onClick={() => navigate('historical')}>Explore Historical Sites <FiChevronRight /></button>
                </div>
                <div className="history-feature-gallery">
                  <img src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=88" alt="Historic South Wollo monastery" />
                  <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=500&q=85" alt="Historic South Wollo landmark" />
                  <img src="https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=500&q=85" alt="South Wollo museum" />
                </div>
              </div>

              <div className="history-timeline-heading">
                <div><span>Journey through time</span><h2>Our Historical Journey</h2></div>
                <p>Four chapters that reveal the heritage and evolution of South Wollo.</p>
              </div>
              <div className="history-timeline">
                {southWolloHistory.map(([title, description, period, icon], index) => (
                  <article className="history-timeline-card" key={title}>
                    <span className="history-timeline-number">0{index + 1}</span>
                    <div className="history-timeline-icon">{icon}</div>
                    <small>{period}</small>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>

              <div className="history-panels">
                <article className="history-sites-panel">
                  <div><FiMapPin /> Historic Sites</div>
                  <strong>Explore South Wollo&apos;s remarkable landmarks</strong>
                  <button type="button" onClick={() => navigate('historical')}>View Historical Sites <FiChevronRight /></button>
                </article>
                <article className="history-map-panel">
                  <div><FiMapPin /> Heritage Map</div>
                  <div className="history-map-art">
                    <span className="history-map-pin one" />
                    <span className="history-map-pin two" />
                    <span className="history-map-pin three" />
                    <span className="history-map-pin four" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>Open Map <FiChevronRight /></button>
                </article>
                <article className="history-guide-panel">
                  <div><FiUsers /> Explore with a Local Guide</div>
                  <p>Hear the stories behind every landmark from trusted local experts.</p>
                  <button type="button" onClick={() => navigate('tourist-guide')}>Find a Guide <FiChevronRight /></button>
                </article>
                <article className="history-assistant-panel">
                  <div><FiMessageCircle /> Plan a Heritage Tour</div>
                  <p>Let our AI assistant build your perfect history journey.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => navigate('ai-assistant')}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'culture-people' ? (
          <section className="culture-people-page">
            <div className="culture-people-hero">
              <div className="culture-people-overlay" />
              <div className="culture-people-copy">
                <span className="culture-people-label">South Wollo · Living Heritage</span>
                <h1>Our Culture<br /><em>&amp; People</em></h1>
                <h2>Discover traditions, stories and warm hospitality</h2>
                <p>Meet the communities of South Wollo and experience the culture<br />that gives this remarkable region its identity.</p>
                <div className="culture-people-actions">
                  <a href="#culture-experience">Explore Culture <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Community Stories</button>
                </div>
              </div>
              <div className="culture-people-script">People · Culture<br /><em>Stories of South Wollo...</em></div>
              <div className="culture-people-arrows">
                <button type="button" aria-label="Previous culture"><FiChevronLeft /></button>
                <button type="button" aria-label="Next culture"><FiChevronRight /></button>
              </div>
            </div>

            <div className="culture-people-content">
              <div className="culture-people-intro" id="culture-experience">
                <div>
                  <span>Living heritage</span>
                  <h2>A Culture Welcoming You Home</h2>
                  <p>South Wollo’s culture is expressed through warm hospitality, traditional music, colorful ceremonies, artisan skills and shared meals. Every community carries a story worth discovering.</p>
                  <button type="button" onClick={() => navigate('cultural')}>Discover Cultural Attractions <FiChevronRight /></button>
                </div>
                <div className="culture-community-gallery">
                  <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=88" alt="South Wollo community" />
                  <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=500&q=85" alt="Local community member" />
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=85" alt="South Wollo visitor" />
                </div>
              </div>

              <div className="culture-highlights-heading">
                <div><span>Explore local traditions</span><h2>Culture &amp; People Highlights</h2></div>
                <p>Authentic experiences shaped by generations of local knowledge.</p>
              </div>
              <div className="culture-highlight-grid">
                {culturalPeopleHighlights.map(([title, description, icon, image]) => (
                  <article className="culture-highlight-card" key={title}>
                    <img src={image} alt={title} />
                    <div><span>{icon}</span><h3>{title}</h3><p>{description}</p><button type="button">Explore Experience <FiChevronRight /></button></div>
                  </article>
                ))}
              </div>

              <div className="culture-people-panels">
                <article className="culture-values-panel">
                  <h2>Community Values</h2>
                  <span>✓ Hospitality &amp; Respect</span>
                  <span>✓ Family &amp; Community</span>
                  <span>✓ Heritage &amp; Identity</span>
                  <span>✓ Creativity &amp; Craft</span>
                </article>
                <article className="culture-map-panel">
                  <div><FiMapPin /> Explore Cultural Communities</div>
                  <div className="culture-map-art">
                    <span className="culture-map-pin one" />
                    <span className="culture-map-pin two" />
                    <span className="culture-map-pin three" />
                    <span className="culture-map-pin four" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>Open Map <FiChevronRight /></button>
                </article>
                <article className="culture-guide-panel">
                  <div><FiUsers /> Meet Local Guides</div>
                  <p>Discover culture with trusted local guides who know every story.</p>
                  <button type="button" onClick={() => navigate('tourist-guide')}>Find a Guide <FiChevronRight /></button>
                </article>
                <article className="culture-assistant-panel">
                  <div><FiMessageCircle /> Plan a Cultural Tour</div>
                  <p>Let our AI assistant create your personalized journey.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => navigate('ai-assistant')}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'about' ? (
          <section className="about-south-wollo-page">
            <div className="about-south-wollo-hero">
              <div className="about-south-wollo-overlay" />
              <div className="about-south-wollo-copy">
                <span className="about-south-wollo-label"><FiInfo /> About South Wollo</span>
                <h1>South Wollo Smart Tourism Hub:<br /><em>Digital Discovery, Booking, and Zone Analytics</em></h1>
                <p>Discover the beauty of South Wollo - plan your trip, book services,<br />and explore unforgettable destinations.</p>
                <div className="about-south-wollo-actions">
                  <a href="#destinations">Explore Destinations <FiChevronRight /></a>
                  <button type="button"><FiPlayCircle /> Watch Intro Video</button>
                </div>
              </div>
              <div className="about-south-wollo-script">Discover<br /><em>South Wollo...</em></div>
              <div className="about-south-wollo-arrows">
                <button type="button" aria-label="Previous overview"><FiChevronLeft /></button>
                <button type="button" aria-label="Next overview"><FiChevronRight /></button>
              </div>
            </div>

            <div className="about-south-wollo-content">
              <div className="about-overview-grid">
                <article className="about-intro-card">
                  <h2><span>★</span> About South Wollo</h2>
                  <div>
                    <img src="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=500&q=85" alt="South Wollo waterfall" />
                    <p>South Wollo is a land of natural beauty, rich history and vibrant culture. From sacred churches to breathtaking landscapes, it offers an unforgettable travel experience.</p>
                  </div>
                  <button type="button" onClick={() => navigate('all-destinations')}>Learn More <FiChevronRight /></button>
                </article>

                <article className="about-feature-card">
                  <h2><span>★</span> Key Features</h2>
                  <div className="about-feature-grid">
                    <button type="button" onClick={() => navigate('tourist-guide')}><FiUsers /><b>Tourist Guides</b></button>
                    <button type="button" onClick={() => navigate('hotel-booking')}><FiHome /><b>Hotel Bookings</b></button>
                    <button type="button" onClick={() => navigate('qr-tickets')}><span>▦</span><b>QR Tickets &amp; E-Pass</b></button>
                    <button type="button" onClick={() => navigate('ai-assistant')}><FiMessageCircle /><b>AI Travel Assistant</b></button>
                    <button type="button" onClick={() => navigate('travel-alerts')}><FiBell /><b>Travel Alerts</b></button>
                    <button type="button" onClick={() => navigate('weather')}><FiSun /><b>Weather &amp; Best Time</b></button>
                    <button type="button" onClick={() => navigate('gps-navigation')}><FiMapPin /><b>GPS Navigation</b></button>
                    <button type="button" onClick={() => navigate('emergency-support')}><FiInfo /><b>Emergency Support</b></button>
                  </div>
                </article>

                <article className="about-weather-card">
                  <h2><FiSun /> Weather &amp; Best Time to Visit</h2>
                  <div className="about-weather-main">
                    <span>☀</span>
                    <strong>24°C</strong>
                    <p>Mostly Sunny<br />H: 28° · L: 16°</p>
                  </div>
                  <div className="about-weather-days">
                    {[['Mon', '26°/16°'], ['Tue', '27°/15°'], ['Wed', '25°/14°'], ['Thu', '27°/15°'], ['Fri', '26°/15°']].map(([day, temperature]) => (
                      <span key={day}><b>{day}</b><i>☀</i><small>{temperature}</small></span>
                    ))}
                  </div>
                  <div className="about-best-time"><span>✓</span><p><strong>Best Time to Visit</strong><br />October – March (Dry &amp; Pleasant)</p><button type="button" onClick={() => navigate('weather')}>View Forecast <FiChevronRight /></button></div>
                </article>
              </div>

              <div className="about-support-grid">
                <article className="about-map-card">
                  <div><FiMapPin /> Explore South Wollo on Map</div>
                  <div className="about-map-art">
                    <span className="about-map-pin one" />
                    <span className="about-map-pin two" />
                    <span className="about-map-pin three" />
                    <span className="about-map-pin four" />
                    <strong>South Wollo</strong>
                  </div>
                  <button type="button" onClick={() => navigate('gps-navigation')}>Open Map <FiChevronRight /></button>
                </article>

                <article className="about-statistics-card">
                  <div><FiBarChart2 /> Tourism Statistics</div>
                  <div>
                    <span><strong>25K+</strong>Visitors</span>
                    <span><strong>120+</strong>Destinations</span>
                    <span><strong>500+</strong>Bookings</span>
                  </div>
                  <div className="about-stat-chart" aria-hidden="true"><i /><i /><i /><i /><i /></div>
                </article>

                <article className="about-reasons-card">
                  <h2><FiSun /> Why Visit South Wollo?</h2>
                  <span>✓ Rich Cultural Heritage</span>
                  <span>✓ Breathtaking Nature</span>
                  <span>✓ Friendly Community</span>
                  <span>✓ Safe &amp; Accessible</span>
                </article>

                <article className="about-assistant-card">
                  <div><FiMessageCircle /> Plan Your Perfect Trip</div>
                  <p>Let our AI travel assistant help you plan.</p>
                  <div aria-hidden="true">SW</div>
                  <button type="button" onClick={() => navigate('ai-assistant')}>Chat Now <FiChevronRight /></button>
                </article>
              </div>
            </div>
          </section>
        ) : page === 'natural' ? (
          <section className="natural-page">
            <div className="natural-hero">
              <div className="natural-hero-overlay" />
              <div className="natural-hero-copy">
                <span>Discover · Explore · Experience</span>
                <h1>Natural Attractions - <em>South Wollo Only</em></h1>
                <p>Explore pristine landscapes, majestic mountains, lush forests, and breathtaking waterfalls in<br />South Wollo, Ethiopia</p>
                <div className="breadcrumbs">Home › Destinations › Natural Attractions</div>
                <div className="natural-tabs">
                  <a className="active" href="#natural-content">All Natural Attractions</a>
                  <a href="#natural-content">Lakes</a>
                  <a href="#natural-content">Mountains</a>
                  <a href="#natural-content">Parks &amp; Forests</a>
                  <a href="#natural-content">Waterfalls &amp; Wetlands</a>
                </div>
              </div>
            </div>
            <div className="natural-content" id="natural-content">
              {naturalGroups.map((group) => (
                <section className="natural-group" key={group.title}>
                  <h2><span>{group.icon}</span>{group.title}</h2>
                  <div className="natural-grid">
                    {group.items.map(([name, location, distance, temperature, rating, image]) => (
                      <article className="natural-card" key={name}>
                        <div className="natural-card-image">
                          <img src={image} alt={name} />
                          <span><FiStar /> {rating}</span>
                        </div>
                        <div className="natural-card-body">
                          <h3><FiMapPin /> {name}</h3>
                          <p><FiMapPin /> {location}</p>
                          <div><span>↔ {distance}</span><span>☀ {temperature}</span></div>
                          <button type="button">View Details <FiChevronRight /></button>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </section>
        ) : (
        <>
        <section
          className={`hero slide-direction-${heroDirection > 0 ? 'next' : 'previous'}`}
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
          onTouchStart={(event) => setHeroTouchStart(event.touches[0].clientX)}
          onTouchEnd={(event) => {
            if (heroTouchStart === null) return
            const distance = event.changedTouches[0].clientX - heroTouchStart
            if (Math.abs(distance) > 45) {
              setHeroDirection(distance < 0 ? 1 : -1)
              setHeroSlide((current) => (current + (distance < 0 ? 1 : -1) + heroSlides.length) % heroSlides.length)
            }
            setHeroTouchStart(null)
          }}
          style={{ '--hero-image': `url("${heroSlides[heroSlide].image}")` }}
        >
          {heroSlides.map((slide, index) => (
            <div
              className={`hero-slide ${index === heroSlide ? 'active' : ''}`}
              style={{ '--slide-image': `url("${slide.image}")` }}
              aria-hidden={index !== heroSlide}
              key={slide.title}
            />
          ))}
          <div className="hero-overlay" />
          <div className="hero-copy">
            <span className="hero-kicker" key={`kicker-${heroSlide}`}>{heroSlides[heroSlide].kicker}</span>
            <h1 key={`title-${heroSlide}`}>
              {heroSlides[heroSlide].title}
              <strong>{heroSlides[heroSlide].subtitle}</strong>
            </h1>
            <p key={`description-${heroSlide}`}>{heroSlides[heroSlide].description}</p>
            <div className="hero-actions" key={`actions-${heroSlide}`}>
              <a href="#destinations">Explore Destinations <FiChevronRight /></a>
              <button type="button"><FiPlayCircle /> Watch Tour</button>
            </div>
          </div>
          <div className="hero-tagline">Visit South Wollo<br />Discover More...</div>
          <div className="hero-arrows">
            <button type="button" aria-label="Previous slide" onClick={() => {
              setHeroDirection(-1)
              setHeroSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length)
            }}><FiChevronLeft /></button>
            <button type="button" aria-label="Next slide" onClick={() => {
              setHeroDirection(1)
              setHeroSlide((current) => (current + 1) % heroSlides.length)
            }}><FiChevronRight /></button>
          </div>
          <div className="hero-progress" aria-label="Select hero slide">
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                className={index === heroSlide ? 'active' : ''}
                aria-label={`Show slide ${index + 1}: ${slide.title}`}
                aria-current={index === heroSlide ? 'true' : undefined}
                onClick={() => {
                  setHeroDirection(index > heroSlide ? 1 : -1)
                  setHeroSlide(index)
                }}
                key={slide.title}
              />
            ))}
          </div>
        </section>

        <section className="quick-services home-reveal" id="services">
          <a href="#destinations"><FiMapPin /><span><strong>Explore Destinations</strong><small>Discover places</small></span></a>
          <a href="#contact"><FiHome /><span><strong>Book Your Trip</strong><small>Hotels &amp; Stays</small></span></a>
          <a href="#destinations"><FiClock /><span><strong>Best Time to Visit</strong><small>Plan Your Journey</small></span></a>
          <a href="#destinations"><FiSend /><span><strong>GPS Navigation</strong><small>Find Your Way</small></span></a>
          <a href="#contact"><FiHeadphones /><span><strong>24/7 Support</strong><small>We&apos;re here to help</small></span></a>
        </section>

        <section className="content-section home-reveal" id="destinations">
          <div className="section-title">
            <span>★</span>
            <h2>Popular Destinations</h2>
          </div>
          <div className="destination-row">
            {visibleDestinations.map((destination) => (
              <article className="destination-card" key={destination.id}>
                <div className="card-image">
                  <img src={destination.image} alt={destination.name} />
                  <span><FiStar /> {destination.rating}</span>
                </div>
                <div className="card-body">
                  <h3><FiMapPin /> {destination.name}</h3>
                  <p><FiMapPin /> {destination.location}</p>
                  <div className="card-meta">
                    <span>◷ {destination.distance}</span>
                    <span>☀ {destination.temperature}</span>
                  </div>
                  <button type="button">View Details <FiChevronRight /></button>
                </div>
              </article>
            ))}
          </div>
          {visibleDestinations.length === 0 && (
            <p className="empty-state">No destinations matched your search.</p>
          )}
        </section>

        <section className="south-wollo-gallery home-reveal" aria-labelledby="south-wollo-gallery-title">
          <div className="south-wollo-gallery-heading">
            <div>
              <span>Discover South Wollo</span>
              <h2 id="south-wollo-gallery-title">A Land of Culture, Heritage &amp; Natural Wonder</h2>
            </div>
            <button type="button" onClick={() => navigate('all-destinations')}>View Full Gallery <FiChevronRight /></button>
          </div>
          <div className="south-wollo-gallery-grid">
            {southWolloGallery.map((item, index) => (
              <article className={`south-wollo-gallery-card gallery-card-${index + 1}`} key={item.title}>
                <img src={item.image} alt={item.title} />
                <div className="gallery-card-shade" />
                <span>{item.label}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <button type="button" onClick={() => navigate(index === 0 ? 'culture-people' : index === 1 ? 'historical' : index === 2 ? 'religious' : index === 3 ? 'waterfalls' : 'wildlife')}>
                    Explore <FiChevronRight />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-grid home-reveal">
          <article className="map-card">
            <div className="map-title"><FiMapPin /> Explore South Wollo on Map</div>
            <div className="map-art">
              <span className="map-pin pin-one" />
              <span className="map-pin pin-two" />
              <span className="map-pin pin-three" />
              <span className="map-pin pin-four" />
              <div className="map-place">South Wollo</div>
            </div>
            <a href="#destinations">Open Map <FiChevronRight /></a>
          </article>

          <article className="analytics-card" id="analytics">
            <div className="analytics-copy">
              <FiUsers />
              <span>Tourism Analytics<small>Explore tourism statistics</small></span>
            </div>
            <div className="analytics-stats">
              <div><strong data-counter="25" data-suffix="K+">25K+</strong><span>Visitors</span></div>
              <div><strong data-counter="120" data-suffix="+">120+</strong><span>Destinations</span></div>
              <div><strong data-counter="500" data-suffix="+">500+</strong><span>Bookings</span></div>
            </div>
            <div className="chart" aria-hidden="true">
              <i /><i /><i /><i /><i />
              <svg viewBox="0 0 200 80">
                <polyline points="4,67 44,58 84,64 124,37 166,43 196,9" />
                <polyline points="4,67 44,58 84,64 124,37 166,43 196,9" className="arrow" />
              </svg>
            </div>
          </article>

          <article className="assistant-card">
            <div className="assistant-copy">
              <span className="assistant-title">✦ Smart Travel Assistant</span>
              <p>Your AI travel companion in South Wollo</p>
              <ul>
                <li>Get travel recommendations</li>
                <li>Know the best time to visit</li>
                <li>Find nearby services</li>
                <li>Plan your itinerary</li>
              </ul>
              <button type="button"><FiMessageCircle /> Chat with AI</button>
            </div>
            <div className="robot" aria-hidden="true">
              <div className="robot-head"><i /><i /><b /></div>
              <div className="robot-body">SW</div>
              <div className="robot-arm">↗</div>
            </div>
          </article>

          <article className="stay-card">
            <FiMapPin />
            <div><strong>Stay Connected</strong><span>Follow Us</span></div>
            <div className="socials">
              <FiFacebook /><FiSend /><FiYoutube /><FiInstagram />
            </div>
          </article>

          <article className="newsletter-card">
            <FiBell />
            <div><strong>Subscribe for Updates</strong><span>Get the latest travel news &amp; offers</span></div>
            <form onSubmit={(event) => event.preventDefault()}>
              <input type="email" required placeholder="Your email address" aria-label="Email address" />
              <button type="submit">Subscribe</button>
            </form>
          </article>
        </section>
        </>
        )}
      </main>

      <footer id="about" className="site-footer">
        <div className="footer-cta">
          <div><span>Plan your South Wollo journey</span><strong>Discover more with local expertise.</strong></div>
          <div>
            <button type="button" onClick={() => navigate('tour-booking')}><FiCalendar /> Explore Tours</button>
            <button type="button" onClick={() => navigate('ai-assistant')}><FiMessageCircle /> Ask Our Assistant</button>
          </div>
        </div>
        <div className="footer-brand">
          <Brand compact />
          <p>Explore South Wollo, A Land of Beauty.</p>
          <span className="footer-location"><FiMapPin /> South Wollo, Ethiopia</span>
          <a href="tel:+251960886793">☎ +251 960 886 793</a>
          <a href="mailto:info@southwollo.tour.et">✉ info@southwollo.tour.et</a>
        </div>
        <div className="footer-links">
          <strong>Quick Links</strong>
          <a href="#top" onClick={() => navigate('home')}>⌂ Home</a>
          <a href="#destinations" onClick={() => navigate('all-destinations')}>◇ Destinations</a>
          <a href="#services" onClick={() => navigate('services')}>♙ Services</a>
          <a href="#about" onClick={() => navigate('about')}>ⓘ About Us</a>
          <a href="#contact" onClick={() => navigate('contact')}>✉ Contact Us</a>
        </div>
        <div className="footer-links">
          <strong>Our Services</strong>
          <a href="#services" onClick={() => navigate('tour-booking')}>★ Tour Booking</a>
          <a href="#services" onClick={() => navigate('hotel-booking')}>▤ Hotel Booking</a>
          <a href="#services" onClick={() => navigate('tourist-guide')}>⌁ Tourist Guide</a>
          <a href="#services" onClick={() => navigate('analytics')}>◉ Analytics &amp; Reports</a>
          <a href="#services" onClick={() => navigate('emergency-support')}>♧ Emergency Support</a>
        </div>
        <div className="footer-newsletter">
          <strong>Stay Connected</strong>
          <p>Get travel news, offers and South Wollo updates.</p>
          <form onSubmit={(event) => {
            event.preventDefault()
            setNewsletterSubscribed(true)
          }}>
            <input type="email" required placeholder={newsletterSubscribed ? 'Thank you for subscribing!' : 'Your email address'} aria-label="Footer email address" disabled={newsletterSubscribed} />
            <button type="submit" disabled={newsletterSubscribed}>{newsletterSubscribed ? 'Subscribed' : 'Subscribe'}</button>
          </form>
          <div className="footer-socials" id="contact">
            <button type="button" aria-label="Contact us on Facebook" onClick={() => navigate('contact')}><FiFacebook /></button>
            <button type="button" aria-label="Contact us on Telegram" onClick={() => navigate('contact')}><FiSend /></button>
            <button type="button" aria-label="Contact us on YouTube" onClick={() => navigate('contact')}><FiYoutube /></button>
            <button type="button" aria-label="Contact us on Instagram" onClick={() => navigate('contact')}><FiInstagram /></button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 South Wollo Tourism Management. All rights reserved.</span>
          <span><a href="#privacy">Privacy Policy</a> · <a href="#terms">Terms of Service</a> · <a href="#help">Help</a></span>
          <span className="tagline">Discover South Wollo... A Land of Beauty ♥</span>
        </div>
      </footer>
      {assistantOpen && (
        <div className="assistant-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setAssistantOpen(false)
        }}>
          <section className="assistant-modal" role="dialog" aria-modal="true" aria-labelledby="assistant-modal-title">
            <header>
              <div className="assistant-modal-avatar">SW</div>
              <div>
                <h2 id="assistant-modal-title">Smart Travel Assistant</h2>
                <span>South Wollo tourism only · Online</span>
              </div>
              <button type="button" aria-label="Close assistant" onClick={() => setAssistantOpen(false)}><FiX /></button>
            </header>
            <div className="assistant-modal-prompts">
              {assistantQuickPrompts.map((prompt) => (
                <button type="button" key={prompt} onClick={() => sendAssistantMessage(prompt)}>{prompt}</button>
              ))}
            </div>
            <div className="assistant-modal-thread" aria-live="polite">
              {assistantMessages.map((message, index) => (
                <div className={`assistant-modal-message ${message.role}`} key={`${message.role}-${index}`}>
                  {message.role === 'assistant' && <span>SW</span>}
                  <div>
                    <p>{message.text}</p>
                    {message.actions.length > 0 && (
                      <div className="assistant-modal-actions">
                        {message.actions.map((action) => (
                          <button type="button" key={action} onClick={() => {
                            setAssistantOpen(false)
                            navigate(action === 'Open Map' ? 'gps-navigation' : 'all-destinations')
                          }}>{action} <FiChevronRight /></button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {assistantLoading && <div className="assistant-modal-message assistant"><span>SW</span><p className="assistant-thinking">Thinking...</p></div>}
            </div>
            <form className="assistant-modal-input" onSubmit={(event) => {
              event.preventDefault()
              sendAssistantMessage(assistantInput)
            }}>
              <input
                value={assistantInput}
                onChange={(event) => setAssistantInput(event.target.value)}
                maxLength={800}
                placeholder="Ask about South Wollo travel..."
                aria-label="Message the South Wollo travel assistant"
              />
              <button type="submit" aria-label="Send message" disabled={assistantLoading || !assistantInput.trim()}><FiSend /></button>
            </form>
          </section>
        </div>
      )}
    </div>
  )
}

export default App
