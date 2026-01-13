'use strict';
const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('password123', 10);

    // 1. Customers
    const customers = [];
    for (let i = 1; i <= 5; i++) {
      customers.push({
        email: `customer${i}@example.com`,
        password: hashedPassword,
        full_name: `Customer ${i}`,
        phone_number: `012345678${i}`,
        address: `Address ${i}`,
        role: i === 1 ? 'admin' : 'customer',
        created_at: new Date(),
        updated_at: new Date()
      });
    }
    await queryInterface.bulkInsert('Customers', customers, {});

    // 2. Tables
    const tables = [];
    for (let i = 1; i <= 8; i++) {
      tables.push({
        table_number: `T0${i}`,
        capacity: i % 2 === 0 ? 4 : 2,
        is_available: true,
        created_at: new Date(),
        updated_at: new Date()
      });
    }
    await queryInterface.bulkInsert('Tables', tables, {});

    // 3. Menu Items (Curated List for Logic Consistency)
    const curatedMenuItems = [
      {
        name: "Classic Beef Burger",
        description: "Juicy beef patty with cheddar cheese, fresh lettuce, and tomato on a toasted bun.",
        category: "Main Course",
        price: 85000,
        image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 15,
        is_vegetarian: false,
        is_spicy: false
      },
      {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella, basil, and tomato sauce.",
        category: "Main Course",
        price: 120000,
        image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 20,
        is_vegetarian: true,
        is_spicy: false
      },
      {
        name: "Spicy Seafood Pasta",
        description: "Fresh pasta tossed with shrimp, mussels, and calamari in a spicy tomato sauce.",
        category: "Main Course",
        price: 150000,
        image_url: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 25,
        is_vegetarian: false,
        is_spicy: true
      },
      {
        name: "Caesar Salad",
        description: "Crisp romaine lettuce, parmesan cheese, croutons, and Caesar dressing.",
        category: "Appetizer",
        price: 70000,
        image_url: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 10,
        is_vegetarian: true,
        is_spicy: false
      },
      {
        name: "Grilled Salmon",
        description: "Fresh Atlantic salmon grilled to perfection, served with asparagus and lemon butter.",
        category: "Main Course",
        price: 180000,
        image_url: "https://images.unsplash.com/photo-1467003909585-2f8a7270028d?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 20,
        is_vegetarian: false,
        is_spicy: false
      },
      {
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a gooey molten center, served with vanilla ice cream.",
        category: "Dessert",
        price: 65000,
        image_url: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 15,
        is_vegetarian: true,
        is_spicy: false
      },
      {
        name: "Fresh Strawberry Smoothie",
        description: "Refreshing blend of fresh strawberries, yogurt, and honey.",
        category: "Beverage",
        price: 45000,
        image_url: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 5,
        is_vegetarian: true,
        is_spicy: false
      },
      {
        name: "Pumpkin Soup",
        description: "Creamy roasted pumpkin soup topped with cream and pumpkin seeds.",
        category: "Soup",
        price: 55000,
        image_url: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 15,
        is_vegetarian: true,
        is_spicy: false
      },
      {
        name: "Vegetable Stir Fry",
        description: "Mixed seasonal vegetables stir-fried with tofu in a savory soy glaze.",
        category: "Main Course",
        price: 90000,
        image_url: "https://images.unsplash.com/photo-1527068589345-b77c06454264?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 15,
        is_vegetarian: true,
        is_spicy: true
      },
      {
        name: "BBQ Chicken Wings",
        description: "Crispy chicken wings tossed in our signature smoky BBQ sauce.",
        category: "Appetizer",
        price: 80000,
        image_url: "https://images.unsplash.com/photo-1527477396000-64ca9c0016cb?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 20,
        is_vegetarian: false,
        is_spicy: true
      },
      {
        name: "Iced Latte",
        description: "Rich espresso poured over ice and cold milk.",
        category: "Beverage",
        price: 40000,
        image_url: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 5,
        is_vegetarian: true,
        is_spicy: false
      },
      {
        name: "Tiramisu",
        description: "Classic Italian dessert made with ladyfingers, coffee, and mascarpone cheese.",
        category: "Dessert",
        price: 70000,
        image_url: "https://images.unsplash.com/photo-1571875257727-256c39da42af?q=80&w=1000&auto=format&fit=crop",
        preparation_time: 0,
        is_vegetarian: true,
        is_spicy: false
      }
    ];

    const menuItems = curatedMenuItems.map(item => ({
      ...item,
      is_available: true,
      rating: (Math.random() * 1.5 + 3.5).toFixed(1), // Rating 3.5 - 5.0
      created_at: new Date(),
      updated_at: new Date()
    }));

    await queryInterface.bulkInsert('MenuItems', menuItems, {});

    // 4. Reservations
    const reservations = [];
    for (let i = 1; i <= 10; i++) {
      reservations.push({
        customer_id: (i % 5) + 1,
        reservation_number: `RES-20240115-${i.toString().padStart(3, '0')}`,
        reservation_date: new Date(),
        number_of_guests: 2,
        table_number: null,
        status: 'pending',
        special_requests: 'None',
        subtotal: 0,
        total: 0,
        created_at: new Date(),
        updated_at: new Date()
      });
    }
    await queryInterface.bulkInsert('Reservations', reservations, {});

    // 5. Reservation Items
    const reservationItems = [];
    for (let i = 1; i <= 10; i++) {
      reservationItems.push({
        reservation_id: i,
        menu_item_id: (i % menuItems.length) + 1,
        quantity: 1,
        price: menuItems[(i % menuItems.length)].price,
        created_at: new Date(),
        updated_at: new Date()
      });
    }
    await queryInterface.bulkInsert('ReservationItems', reservationItems, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('ReservationItems', null, {});
    await queryInterface.bulkDelete('Reservations', null, {});
    await queryInterface.bulkDelete('MenuItems', null, {});
    await queryInterface.bulkDelete('Tables', null, {});
    await queryInterface.bulkDelete('Customers', null, {});
  }
};
