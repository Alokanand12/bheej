const products = [
  // Generating 300+ unique products based on categories
  // Using a structured approach to generate 300+ items
  ...Array.from({ length: 305 }, (_, i) => {
    const categories = ['Vegetables', 'Fruits', 'Grains', 'Pulses', 'Spices', 'Dairy'];
    const category = categories[i % categories.length];

    // Sample locations/farmers
    const farmers = ['Farmer A', 'Farmer B', 'Farmer C', 'Farmer D'];
    const locations = ['Location A', 'Location B', 'Location C'];

    return {
      id: `prod-${i + 1}`,
      name: `${category} Item ${i + 1}`,
      category: category,
      pricePerKg: Math.floor(Math.random() * 500) + 10,
      farmerName: farmers[i % farmers.length],
      location: locations[i % locations.length],
      availability: 'In Stock (Demo)',
      image: `https://via.placeholder.com/150?text=${category}+${i + 1}`,
    };
  })
];

export default products;