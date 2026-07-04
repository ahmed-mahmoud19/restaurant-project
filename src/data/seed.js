import { MENU_ITEMS } from './mockData'

const DEFAULT_USERS = [
  {
    id: 'user-admin-001',
    name: 'Laila Hassan',
    email: 'admin@nour.eg',
    password: 'admin123',
    role: 'admin',
    phone: '+20 (2) 2736-0001',
    address: '1 Tahrir Square, Cairo, Egypt',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'user-kitchen-001',
    name: 'Chef Karim Naguib',
    email: 'kitchen@nour.eg',
    password: 'kitchen123',
    role: 'kitchen',
    phone: '+20 (2) 2736-0002',
    address: '',
    createdAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'user-customer-001',
    name: 'Omar El-Sherif',
    email: 'customer@nour.eg',
    password: 'customer123',
    role: 'customer',
    phone: '+20 (10) 1234-5678',
    address: '42 Zamalek Street, Cairo, Egypt',
    createdAt: '2024-03-15T10:00:00.000Z',
  },
]

const SAMPLE_ORDERS = [
  {
    id: 'ord-001', orderNumber: 'NR-0001',
    customerId: 'user-customer-001', customerName: 'Omar El-Sherif', customerEmail: 'customer@nour.eg',
    items: [
      { menuItemId: 'mi-001', name: 'Burrata & Heirloom Tomato', price: 18.00, quantity: 2, subtotal: 36.00 },
      { menuItemId: 'mi-006', name: 'Dry-Aged Ribeye', price: 68.00, quantity: 1, subtotal: 68.00 },
      { menuItemId: 'mi-014', name: 'Chocolate Fondant', price: 16.00, quantity: 2, subtotal: 32.00 },
    ],
    type: 'delivery', status: 'delivered',
    deliveryAddress: { street: '42 Zamalek Street', city: 'Cairo', state: 'Giza', zip: '11211' },
    paymentMethod: 'card', subtotal: 136.00, tax: 12.24, deliveryFee: 4.99, total: 153.23,
    notes: 'Please ring the bell at gate.',
    createdAt: '2025-04-20T19:30:00.000Z', updatedAt: '2025-04-20T20:45:00.000Z', dispute: null,
  },
  {
    id: 'ord-002', orderNumber: 'NR-0002',
    customerId: 'user-customer-001', customerName: 'Omar El-Sherif', customerEmail: 'customer@nour.eg',
    items: [
      { menuItemId: 'mi-010', name: 'House-Made Tagliatelle', price: 36.00, quantity: 1, subtotal: 36.00 },
      { menuItemId: 'mi-005', name: 'Lobster Bisque', price: 18.00, quantity: 1, subtotal: 18.00 },
    ],
    type: 'pickup', status: 'preparing',
    deliveryAddress: null,
    paymentMethod: 'card', subtotal: 54.00, tax: 4.86, deliveryFee: 0, total: 58.86,
    notes: '',
    createdAt: new Date(Date.now() - 12 * 60000).toISOString(), updatedAt: new Date(Date.now() - 8 * 60000).toISOString(), dispute: null,
  },
  {
    id: 'ord-003', orderNumber: 'NR-0003',
    customerId: 'user-cust-002', customerName: 'Nadia Mansour', customerEmail: 'nadia@example.com',
    items: [
      { menuItemId: 'mi-013', name: 'Tartufo Nero Pizza', price: 32.00, quantity: 1, subtotal: 32.00 },
      { menuItemId: 'mi-017', name: 'Château Margaux 2018', price: 38.00, quantity: 1, subtotal: 38.00 },
    ],
    type: 'delivery', status: 'confirmed',
    deliveryAddress: { street: '88 Mohandiseen Avenue', city: 'Cairo', state: 'Giza', zip: '12411' },
    paymentMethod: 'card', subtotal: 70.00, tax: 6.30, deliveryFee: 4.99, total: 81.29,
    notes: 'Nut allergy — please confirm no nuts in pizza.',
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(), updatedAt: new Date(Date.now() - 4 * 60000).toISOString(),
    dispute: { reason: 'Item missing from delivery', status: 'open', resolution: '' },
  },
  {
    id: 'ord-004', orderNumber: 'NR-0004',
    customerId: 'user-cust-003', customerName: 'Youssef Khalil', customerEmail: 'youssef@example.com',
    items: [
      { menuItemId: 'mi-004', name: 'French Onion Soup', price: 14.00, quantity: 1, subtotal: 14.00 },
      { menuItemId: 'mi-007', name: 'Pan-Roasted Halibut', price: 48.00, quantity: 1, subtotal: 48.00 },
      { menuItemId: 'mi-015', name: 'Crème Brûlée', price: 14.00, quantity: 1, subtotal: 14.00 },
    ],
    type: 'delivery', status: 'pending',
    deliveryAddress: { street: '300 Corniche El Nil', city: 'Cairo', state: 'Cairo', zip: '11511' },
    paymentMethod: 'cash', subtotal: 76.00, tax: 6.84, deliveryFee: 4.99, total: 87.83,
    notes: '',
    createdAt: new Date(Date.now() - 2 * 60000).toISOString(), updatedAt: new Date(Date.now() - 2 * 60000).toISOString(), dispute: null,
  },
]

export function seedDatabase() {
  if (!localStorage.getItem('rms_seeded')) {
    localStorage.setItem('rms_users', JSON.stringify(DEFAULT_USERS))
    localStorage.setItem('rms_menu', JSON.stringify(MENU_ITEMS))
    localStorage.setItem('rms_orders', JSON.stringify(SAMPLE_ORDERS))
    localStorage.setItem('rms_seeded', 'true')
  }
}
