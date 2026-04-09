// Mock data for Products, Orders, and Addresses to simulate backend

export const mockPets = [
  { id: 1, pet_type_id: 1, pet_type_name: 'Dog', breed_id: 101, breed_name: 'Golden Retriever', name: 'Bella', age_months: 2, gender: 'Female', price: 250.00, stock: 1, description: 'A playful and energetic Golden Retriever puppy.', is_available: true, image_url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400' },
  { id: 2, pet_type_id: 2, pet_type_name: 'Cat', breed_id: 201, breed_name: 'Siamese', name: 'Luna', age_months: 12, gender: 'Female', price: 120.00, stock: 2, description: 'A calm and affectionate Siamese cat.', is_available: true, image_url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400' },
  { id: 3, pet_type_id: 1, pet_type_name: 'Dog', breed_id: 102, breed_name: 'Beagle', name: 'Charlie', age_months: 36, gender: 'Male', price: 150.00, stock: 1, description: 'A loyal Beagle who loves outdoor walks.', is_available: true, image_url: '/images/charlie_beagle.png' },
  { id: 4, pet_type_id: 2, pet_type_name: 'Cat', breed_id: 202, breed_name: 'Tabby', name: 'Milo', age_months: 3, gender: 'Male', price: 90.00, stock: 3, description: 'A curious tabby kitten full of life.', is_available: true, image_url: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400' },
  { id: 5, pet_type_id: 1, pet_type_name: 'Dog', breed_id: 103, breed_name: 'Husky', name: 'Apollo', age_months: 48, gender: 'Male', price: 300.00, stock: 1, description: 'A majestic Husky looking for a loving home.', is_available: true, image_url: '/images/husky.png' },
  { id: 6, pet_type_id: 3, pet_type_name: 'Hamster', breed_id: 301, breed_name: 'Syrian', name: 'Pip', age_months: 6, gender: 'Male', price: 25.00, stock: 5, description: 'A cute fluffy hamster who loves sunflower seeds.', is_available: true, image_url: '/images/hamster.png' },
  { id: 7, pet_type_id: 4, pet_type_name: 'Fish', breed_id: 401, breed_name: 'Betta', name: 'Bubbles', age_months: 6, gender: 'Male', price: 15.00, stock: 10, description: 'A vibrant blue and red Betta fish.', is_available: true, image_url: '/images/betta_fish.png' },
  { id: 8, pet_type_id: 5, pet_type_name: 'Rabbit', breed_id: 501, breed_name: 'White', name: 'Snowball', age_months: 12, gender: 'Female', price: 40.00, stock: 2, description: 'A cute, realistic white fluffy bunny rabbit.', is_available: true, image_url: '/images/bunny.png' },
  { id: 9, pet_type_id: 6, pet_type_name: 'Bird', breed_id: 601, breed_name: 'Macaw', name: 'Buddy', age_months: 24, gender: 'Male', price: 350.00, stock: 1, description: 'A vibrant and colorful Macaw parrot.', is_available: true, image_url: '/images/parrot.png' },
  { id: 10, pet_type_id: 7, pet_type_name: 'Turtle', breed_id: 701, breed_name: 'Aquatic', name: 'Max', age_months: 36, gender: 'Male', price: 50.00, stock: 4, description: 'A small cute green aquatic turtle.', is_available: true, image_url: '/images/turtle.png' },
  { id: 11, pet_type_id: 8, pet_type_name: 'Lizard', breed_id: 801, breed_name: 'Bearded Dragon', name: 'Spike', age_months: 18, gender: 'Male', price: 80.00, stock: 2, description: 'A cute bearded dragon sitting on a sand rock.', is_available: true, image_url: '/images/bearded_dragon.png' },
  { id: 12, pet_type_id: 9, pet_type_name: 'Guinea Pig', breed_id: 901, breed_name: 'American', name: 'Cleo', age_months: 8, gender: 'Female', price: 30.00, stock: 6, description: 'A fluffy cute guinea pig eating a carrot.', is_available: true, image_url: '/images/guinea_pig.png' }
];

export const mockProducts = [
  { _id: 'p1', name: 'Premium Dog Food', category: 'Food', brand: 'Purina', price: 45.99, image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400', stock: 50, description: 'High quality dry food for adult dogs.', variants: ['5kg', '10kg'] },
  { _id: 'p2', name: 'Interactive Cat Toy', category: 'Toys', brand: 'Kong', price: 12.50, image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400', stock: 100, description: 'Laser pointer and feather toy combo.', variants: ['Standard'] },
  { _id: 'p3', name: 'Luxury Pet Bed', category: 'Accessories', brand: 'PetHome', price: 89.99, image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400', stock: 20, description: 'Orthopedic foam bed for maximum comfort.', variants: ['Small', 'Medium', 'Large'] },
  { _id: 'p4', name: 'Fish Tank Filter', category: 'Aquarium', brand: 'AquaClear', price: 34.00, image: '/images/fishtank_filter.png', stock: 15, description: 'Quiet multi-stage filtration system.', variants: ['20 Gal', '50 Gal'] },
  { _id: 'p5', name: 'Multi-Level Cat Tree', category: 'Accessories', brand: 'FelineFinery', price: 110.00, image: '/images/cat_tree.png', stock: 8, description: 'Modern wooden cat tree with scratching posts.', variants: ['One Size'] },
  { _id: 'p6', name: 'Heavy Duty Retractable Leash', category: 'Accessories', brand: 'DoggoSupply', price: 24.50, image: '/images/dog_leash.png', stock: 35, description: 'Strong and durable retractable leash for large dogs.', variants: ['Medium', 'Large/XL'] },
  { _id: 'p7', name: 'Tropical Fish Flakes', category: 'Food', brand: 'AquaBite', price: 10.99, image: '/images/fish_food.png', stock: 120, description: 'Premium tropical fish food flakes for vibrant colors.', variants: ['100g', '250g'] },
  { _id: 'p8', name: 'Resin Fish Castle', category: 'Aquarium', brand: 'AquaDecor', price: 18.50, image: '/images/fish_castle.png', stock: 40, description: 'A detailed medieval resin castle decoration for any fish tank.', variants: ['Small', 'Large'] },
  { _id: 'p9', name: 'Premium Wooden Rabbit Hutch', category: 'Habitat', brand: 'CozyPets', price: 150.00, image: '/images/rabbit_hutch.png', stock: 5, description: 'A clean, premium wooden rabbit hutch enclosure.', variants: ['Large'] },
  { _id: 'p10', name: 'Ornate Bird Cage', category: 'Habitat', brand: 'FeatherHome', price: 65.00, image: '/images/bird_cage.png', stock: 12, description: 'A large decorative ornate metal bird cage.', variants: ['Standard'] },
  { _id: 'p11', name: 'Glass Turtle Tank', category: 'Aquarium', brand: 'ReptileLux', price: 85.50, image: '/images/turtle_tank.png', stock: 8, description: 'Glass turtle tank aquarium with a floating basking platform.', variants: ['20 Gal'] }
];

export const mockOrders = [
  { _id: 'o1', userId: 2, userName: 'Regular User', date: '2026-04-01T10:00:00Z', status: 'Delivered', total: 58.49, items: [{name: 'Premium Dog Food', quantity: 1}, {name: 'Interactive Cat Toy', quantity: 1}] },
  { _id: 'o2', userId: 2, userName: 'Regular User', date: '2026-04-05T14:30:00Z', status: 'Shipped', total: 89.99, items: [{name: 'Luxury Pet Bed', quantity: 1}] },
];

export const mockAddresses = [
  { _id: 'a1', label: 'Home', street: '123 Main St', city: 'Metropolis', state: 'NY', zip: '10001', isDefault: true },
];

export const productApi = {
  getProducts: async () => new Promise(res => setTimeout(() => res({ data: mockProducts }), 500)),
  getProduct: async (id) => new Promise(res => setTimeout(() => res({ data: mockProducts.find(p => p._id === id) }), 500)),
};

export const orderApi = {
  getOrders: async () => new Promise(res => setTimeout(() => res({ data: mockOrders }), 500)),
  createOrder: async (data) => new Promise(res => setTimeout(() => {
    const newOrder = { _id: Date.now().toString(), status: 'Pending', date: new Date().toISOString(), ...data };
    mockOrders.unshift(newOrder);
    res({ data: newOrder });
  }, 800)),
  updateOrderStatus: async (id, status) => new Promise(res => setTimeout(() => {
    const order = mockOrders.find(o => o._id === id);
    if(order) order.status = status;
    res({ data: order });
  }, 500))
};

export const addressApi = {
  getAddresses: async () => new Promise(res => setTimeout(() => res({ data: mockAddresses }), 500)),
  addAddress: async (addr) => new Promise(res => setTimeout(() => {
    const newAddr = { _id: Date.now().toString(), ...addr };
    mockAddresses.push(newAddr);
    res({ data: newAddr });
  }, 500))
};
