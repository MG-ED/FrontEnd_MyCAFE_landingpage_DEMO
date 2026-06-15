export const categories = [
  { id: 'mocha',      name: 'Coffee Mocha',       emoji: '☕', bg: 'linear-gradient(160deg,#2e1c12,#5c3d2e)' },
  { id: 'americano',  name: 'Espresso Americano',  emoji: '🖤', bg: 'linear-gradient(160deg,#1a1a1a,#3a2a20)' },
  { id: 'cappuccino', name: 'Cappuccino',           emoji: '🫧', bg: 'linear-gradient(160deg,#3a2e28,#6b5040)' },
];

export const milkShakes = [
  { id: 1, name: 'Mocha Shake',    price: '₱150', likes: 30, emoji: '🥤', color: '#4a6640' },
  { id: 2, name: 'Lavender Shake', price: '₱150', likes: 30, emoji: '🫐', color: '#7c5c9e' },
  { id: 3, name: 'Caramel Shake',  price: '₱150', likes: 30, emoji: '🍮', color: '#b5843a' },
  { id: 4, name: 'Matcha Shake',   price: '₱150', likes: 28, emoji: '🍵', color: '#4a7c5a' },
];

export const blogs = [
  {
    id: 1,
    name: 'Ashly Reyes',
    category: 'Regular Customer',
    photo: 'Ashly',
    rating: 5,
    excerpt: "MyCafe has completely changed my morning routine! The Matcha Shake is absolutely divine — creamy, perfectly sweetened, and never too heavy. I come here every single day before work. The app makes ordering so seamless, I barely have to wait. Highly recommend to everyone!",
  },
  {
    id: 2,
    name: 'Eman Delgado',
    category: 'Coffee Enthusiast',
    photo: 'Eman',
    rating: 5,
    excerpt: "As someone who takes coffee seriously, MyCafe blew me away. The Espresso Americano is bold, rich, and perfectly extracted every time. What I love most is the consistency — whether I order in-store or through the app, it's always spot-on. Best café experience I've had in years!",
  },
  {
    id: 3,
    name: 'Jordan Cruz',
    category: 'Food Blogger',
    photo: 'Jordan',
    rating: 5,
    excerpt: "I've reviewed dozens of cafés across the city and MyCafe stands out for its unique shake flavors and warm atmosphere. The Mango Cheesecake and Strawberry Sunday are must-tries. The staff is friendly, the ambiance is cozy, and the loyalty rewards make every visit feel special.",
  },
];

export const stats = [
  { value: '1,000+', label: 'Active Café Owners' },
  { value: '50,000+', label: 'Orders Managed' },
  { value: '99.9%', label: 'System Reliability' },
  { value: '24/7', label: 'Business Access' },
];

export const features = [
  { id: 'orders',    title: 'Smart Order Management', description: 'Process orders lightning fast with an intuitive interface. Track real-time status and reduce wait times.', icon: 'orders' },
  { id: 'inventory', title: 'Inventory Monitoring',   description: 'Never run out of supplies again. Get smart alerts and automate reorder processes seamlessly.', icon: 'inventory' },
  { id: 'analytics', title: 'Sales Analytics',        description: 'Visualize your sales data with beautiful charts. Understand peak hours and revenue trends.', icon: 'analytics' },
  { id: 'customers', title: 'Customer Management',    description: 'Build lasting relationships with a built-in CRM. Track preferences and loyalty rewards.', icon: 'customers' },
  { id: 'employees', title: 'Employee Management',    description: 'Schedule shifts, track performance, and manage payroll from one unified dashboard.', icon: 'employees' },
  { id: 'ai',        title: 'AI Business Assistant',  description: 'Get intelligent insights, demand forecasting, and personalized recommendations powered by AI.', icon: 'ai' },
];

export const footerLinks = {
  Products:       ['App Download', 'Features', 'Pricing', 'Changelog'],
  'Follow us':    ['Instagram', 'Facebook', 'YouTube'],
};