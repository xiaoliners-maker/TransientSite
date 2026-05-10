export const CONTACT = {
  phone:     '0970 723 0063',
  tel:       'tel:09707230063',
  email:     'arlenecatada36@gmail.com',
  messenger: 'https://web.facebook.com/messages/t/yna1432003/',
  address:   '181 Soriano St., Manaoag, Pangasinan, Philippines 2430',
  mapEmbed:  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.5!2d120.4873!3d15.9684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33919b1b1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sManaoag%2C%20Pangasinan!5e0!3m2!1sen!2sph!4v1609459200000!5m2!1sen!2sph',
}

export const ROOMS = [
  {
    id: 1,
    title: 'Yellow Room',
    desc: 'A cozy, well-ventilated room perfect for solo travelers or couples. Clean, comfortable, and just steps from the Basilica.',
    guests: '1–2 Guests',
    image: '/photos/4.jpg',
    amenities: ['Air Conditioning', 'Free WiFi',],
  },
  {
    id: 2,
    title: 'Blue Family Room',
    desc: 'Spacious and well-appointed for families. Multiple beds, and all the comforts of home.',
    guests: '3–5 Guests',
    image: '/photos/7.jpg',
    amenities: ['Air Conditioning', 'Free WiFi'],
    featured: true,
  },
  {
    id: 3,
    title: 'Yellow Room with Family',
    desc: 'Spacious and well-appointed for families. Multiple beds, and all the comforts of home, and generous space for groups and extended family stays.',
    guests: 'Up to 8 Guests',
    image: '/photos/11.jpg',
    amenities: ['Air Conditioning', 'Free WiFi', 'Private Bathroom'],
  },
]

export const AMENITIES = [
  { label: 'Free WiFi',          icon: 'Wifi' },
  { label: 'Air Conditioning',   icon: 'Wind' },
  { label: 'Comfortable Beds',   icon: 'BedDouble' },
  { label: 'Free Parking',       icon: 'ParkingSquare' },
  { label: 'Comfort Room',       icon: 'Bath' },
  { label: 'Kitchen Area',       icon: 'UtensilsCrossed' },
  { label: 'Hot & Cold Shower',  icon: 'ShowerHead' },
  { label: 'Family Friendly',    icon: 'Users' },
]

export const GALLERY = [
  { id: 1,  src: '/photos/1.jpg',  alt: 'Living room area',    span: 'tall' },
  { id: 2,  src: '/photos/2.jpg',  alt: 'Interior with arch' },
  { id: 3,  src: '/photos/3.jpg',  alt: 'Hallway corridor' },
  { id: 4,  src: '/photos/4.jpg',  alt: 'Standard bedroom',    span: 'tall' },
  { id: 5,  src: '/photos/5.jpg',  alt: 'Room with TV and AC' },
  { id: 6,  src: '/photos/6.jpg',  alt: 'Multiple beds room' },
  { id: 7,  src: '/photos/7.jpg',  alt: 'Daytime room view' },
  { id: 8,  src: '/photos/8.jpg',  alt: 'Room with wardrobe' },
  { id: 9,  src: '/photos/9.jpg',  alt: 'Blue family room' },
  { id: 10, src: '/photos/10.jpg', alt: 'Yellow bedroom' },
  { id: 11, src: '/photos/11.jpg', alt: 'Pink standard room' },
]

export const TESTIMONIALS = [
  { id: 1, initials: 'MA', name: 'Maria Angelica R.', origin: 'Quezon City',  rating: 5, text: 'Very clean, cozy, and close to the Basilica. The host is incredibly warm and helpful. We will definitely come back for our next pilgrimage trip!' },
  { id: 2, initials: 'JD', name: 'Jose & Danila C.',  origin: 'Pangasinan',   rating: 5, text: 'The family room was spacious and complete with everything we needed. The AC was cold, the beds were comfortable, and the location is perfect.' },
  { id: 3, initials: 'RL', name: 'Rosario & Family',  origin: 'Manila',        rating: 5, text: 'Reasonable price for such a comfortable and well-maintained transient. Very relaxing atmosphere. Parking is also convenient for our whole group.' },
  { id: 4, initials: 'BT', name: 'Benjamin T.',        origin: 'Batangas City', rating: 5, text: 'The premium suite was worth every peso. We felt right at home — perfect for our family reunion near the Basilica.' },
]

export const FAQS = [
  { q: 'How do I make a reservation?',                        a: 'You can reserve by calling or texting 0970 723 0063, or by sending a message on Facebook Messenger. A reservation fee may be required to secure your booking.' },
  { q: 'Is free parking available?',                          a: 'Yes! We have safe, on-site parking for guests at no extra charge, accommodating both cars and motorcycles.' },
  { q: 'How close is the property to the Minor Basilica?',    a: 'We are located at 181 Soriano St. — just a 5-minute walk or 1-minute drive to the Minor Basilica of Our Lady of Manaoag.' },
  { q: 'Is there a minimum number of nights?',                a: 'We accept single-night bookings. For weekend stays and holidays, we recommend booking in advance as rooms fill up quickly.' },
]

export const STATS = [
  { value: 200, suffix: '+',    label: 'Happy Guests' },
  { value: 5,   suffix: '',     label: 'Rooms Available' },
  { value: 5,   suffix: ' min', label: 'Walk to Basilica' },
  { value: 3,   suffix: '+',    label: 'Years of Service' },
]

export const NAV_LINKS = [
  { label: 'Home',    path: '/' },
  { label: 'Rooms',   path: '/rooms' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'About',   path: '/about' },
  { label: 'Contact', path: '/contact' },
]