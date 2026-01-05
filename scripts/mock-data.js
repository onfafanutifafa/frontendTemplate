// ===========================
// MOCK DATA - TRAVEL & ACCOMMODATION
// ===========================

const mockData = {
  accommodations: [
    {
      id: 1,
      name: 'Luxury Mountain Resort',
      location: 'Swiss Alps, Switzerland',
      description: 'Experience luxury in the heart of the Swiss Alps with breathtaking views and world-class amenities.',
      image: 'https://images.unsplash.com/photo-1571896349842-31f440c19450?w=500&h=300&fit=crop',
      price: 350,
      currency: 'USD',
      rating: 4.8,
      reviews: 342,
      amenities: ['WiFi', 'Spa', 'Restaurant', 'Gym', 'Pool', 'Mountain View'],
      rooms: 45,
      availability: true,
      type: 'Resort',
      checkInDate: new Date().toISOString(),
      checkOutDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 2,
      name: 'Historic Edinburgh Castle Hotel',
      location: 'Edinburgh, Scotland',
      description: 'Stay in the heart of historical Edinburgh with views of the iconic castle.',
      image: 'https://images.unsplash.com/photo-1564078169c10-17397c8063d7?w=500&h=300&fit=crop',
      price: 280,
      currency: 'USD',
      rating: 4.7,
      reviews: 521,
      amenities: ['WiFi', 'Restaurant', 'Bar', 'Concierge', '24h Reception'],
      rooms: 78,
      availability: true,
      type: 'Hotel',
      checkInDate: new Date().toISOString(),
      checkOutDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 3,
      name: 'Tropical Beach Villa',
      location: 'Bali, Indonesia',
      description: 'Paradise awaits with pristine beaches and luxury villas overlooking the ocean.',
      image: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?w=500&h=300&fit=crop',
      price: 150,
      currency: 'USD',
      rating: 4.9,
      reviews: 1250,
      amenities: ['WiFi', 'Pool', 'Beach Access', 'Spa', 'Restaurant', 'Water Sports'],
      rooms: 32,
      availability: true,
      type: 'Villa',
      checkInDate: new Date().toISOString(),
      checkOutDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 4,
      name: 'Tokyo Modern Apartment',
      location: 'Tokyo, Japan',
      description: 'Contemporary apartment in the heart of Tokyo with modern amenities and easy access to attractions.',
      image: 'https://images.unsplash.com/photo-1566239579285-fe8dd8dda88f?w=500&h=300&fit=crop',
      price: 120,
      currency: 'USD',
      rating: 4.6,
      reviews: 432,
      amenities: ['WiFi', 'Kitchen', 'Washing Machine', 'Air Conditioning'],
      rooms: 25,
      availability: true,
      type: 'Apartment',
      checkInDate: new Date().toISOString(),
      checkOutDate: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 5,
      name: 'Paris Romantic Boutique',
      location: 'Paris, France',
      description: 'Charming boutique hotel in the romantic City of Light with elegant rooms and fine dining.',
      image: 'https://images.unsplash.com/photo-1542314503-4e69cebb2d0b?w=500&h=300&fit=crop',
      price: 290,
      currency: 'USD',
      rating: 4.8,
      reviews: 876,
      amenities: ['WiFi', 'Restaurant', 'Wine Bar', 'Rooftop Lounge', 'Concierge'],
      rooms: 60,
      availability: true,
      type: 'Hotel',
      checkInDate: new Date().toISOString(),
      checkOutDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: 6,
      name: 'Safari Lodge Kenya',
      location: 'Maasai Mara, Kenya',
      description: 'Exclusive safari lodge offering wildlife encounters and authentic African experiences.',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=300&fit=crop',
      price: 400,
      currency: 'USD',
      rating: 4.9,
      reviews: 289,
      amenities: ['Safari', 'Restaurant', 'Lounge', 'Guide Service', 'Game Viewing'],
      rooms: 20,
      availability: true,
      type: 'Lodge',
      checkInDate: new Date().toISOString(),
      checkOutDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ],

  destinations: [
    {
      id: 1,
      name: 'Tokyo',
      country: 'Japan',
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9a0?w=400&h=300&fit=crop',
      description: 'Modern metropolis with ancient temples',
      temperature: 22,
      activities: 45,
    },
    {
      id: 2,
      name: 'Paris',
      country: 'France',
      image: 'https://images.unsplash.com/photo-1502022783526-221c8da63da7?w=400&h=300&fit=crop',
      description: 'City of love and art',
      temperature: 18,
      activities: 52,
    },
    {
      id: 3,
      name: 'Bali',
      country: 'Indonesia',
      image: 'https://images.unsplash.com/photo-1568039310594-d0c8b2c85ff0?w=400&h=300&fit=crop',
      description: 'Tropical paradise with beaches',
      temperature: 28,
      activities: 38,
    },
    {
      id: 4,
      name: 'New York',
      country: 'USA',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop',
      description: 'The city that never sleeps',
      temperature: 15,
      activities: 62,
    },
    {
      id: 5,
      name: 'Barcelona',
      country: 'Spain',
      image: 'https://images.unsplash.com/photo-1583422409516-2895a77f3df8?w=400&h=300&fit=crop',
      description: 'Gaudi architecture and beach life',
      temperature: 20,
      activities: 48,
    },
    {
      id: 6,
      name: 'Dubai',
      country: 'UAE',
      image: 'https://images.unsplash.com/photo-1512453475885-51d640c25046?w=400&h=300&fit=crop',
      description: 'Luxury shopping and desert adventures',
      temperature: 35,
      activities: 41,
    },
  ],

  reviews: [
    {
      id: 1,
      accommodationId: 1,
      userName: 'John Doe',
      rating: 5,
      date: '2024-12-15',
      comment: 'Amazing experience! The staff was incredible and the views were breathtaking.',
    },
    {
      id: 2,
      accommodationId: 1,
      userName: 'Sarah Smith',
      rating: 4,
      date: '2024-12-10',
      comment: 'Great location and facilities. A bit pricey but worth it.',
    },
    {
      id: 3,
      accommodationId: 2,
      userName: 'Mike Johnson',
      rating: 5,
      date: '2024-12-05',
      comment: 'Perfect for exploring Edinburgh. Highly recommended!',
    },
  ],

  bookings: [],

  favorites: JSON.parse(localStorage.getItem('favorites')) || [],

  getAccommodations(filters = {}) {
    let results = [...this.accommodations];

    if (filters.minPrice) results = results.filter(a => a.price >= filters.minPrice);
    if (filters.maxPrice) results = results.filter(a => a.price <= filters.maxPrice);
    if (filters.minRating) results = results.filter(a => a.rating >= filters.minRating);
    if (filters.search) {
      const search = filters.search.toLowerCase();
      results = results.filter(a =>
        a.name.toLowerCase().includes(search) ||
        a.location.toLowerCase().includes(search)
      );
    }

    return results;
  },

  getAccommodationById(id) {
    return this.accommodations.find(a => a.id == id);
  },

  getDestinations() {
    return this.destinations;
  },

  getDestinationById(id) {
    return this.destinations.find(d => d.id == id);
  },

  getReviews(accommodationId) {
    return this.reviews.filter(r => r.accommodationId == accommodationId);
  },

  addReview(accommodationId, review) {
    const newReview = {
      id: this.reviews.length + 1,
      accommodationId,
      ...review,
      date: new Date().toISOString().split('T')[0],
    };
    this.reviews.push(newReview);
    return newReview;
  },

  addToFavorites(accommodationId) {
    if (!this.favorites.includes(accommodationId)) {
      this.favorites.push(accommodationId);
      localStorage.setItem('favorites', JSON.stringify(this.favorites));
    }
  },

  removeFromFavorites(accommodationId) {
    this.favorites = this.favorites.filter(id => id !== accommodationId);
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  },

  isFavorite(accommodationId) {
    return this.favorites.includes(accommodationId);
  },

  createBooking(bookingData) {
    const booking = {
      id: Date.now(),
      ...bookingData,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };
    this.bookings.push(booking);
    return booking;
  },

  getBookings() {
    const user = auth.getUser();
    if (!user) return [];
    return this.bookings.filter(b => b.userId === user.id);
  },
};

window.mockData = mockData;
