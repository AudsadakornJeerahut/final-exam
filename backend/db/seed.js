const db = require('./db');

const sampleRestaurants = [
  {
    name: 'ส้มตำน้ำนอง',
    category: 'อาหารไทย',
    description: 'ร้านส้มตำอร่อยแบบดั้งเดิม',
    location: 'ตลาดนัดสวนจตุจักร',
    price_range: 1,
    phone: '02-123-4567',
    image_url: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400',
    open_hours: '10:00-20:00'
  },
  
  {
    name: 'ซูชิโตเกียว',
    category: 'อาหารไทย',
    description: 'ร้านอาหารญี่ปุ่นต้นตำรับ เชฟจากโตเกียว วัตถุดิบนำเข้าจากญี่ปุ่น สดใหม่ทุกวัน',
    location: 'ตสยามพารากอน ชั้น 4',
    price_range: 3,
    phone: "02-234-5678",
    image_url: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800",
    open_hours: '11:00-22:00'
  },

  {
    name: "พิซซ่าอิตาเลียน",
    category: "อาหารอิตาเลียน",
    description: "พิซซ่าแท้จากอิตาลี เตาอบไม้ แป้งบาง ชีสนำเข้า ซอสทำเองทุกวัน",
    location: "เอกมัย ซอย 5",
    price_range: 2,
    phone: "02-345-6789",
    image_url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    open_hours: "11:00-23:00",
  },

  {
    name: "ก๋วยเตี๋ยวเรือพี่ดี",
    category: "อาหารไทย",
    description: "ก๋วยเตี๋ยวเรือต้นตำรับ น้ำซุปเข้มข้น เนื้อสด ราคาประหยัด",
    location: "ตลาดพลู ถนนราชพฤกษ์",
    price_range: 1,
    phone: "02-456-7890",
    image_url: "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?w=800",
    open_hours: "06:00-15:00",
  }
];

const sampleReviews = [
  {
    restaurantId: 1,
    userName: 'สมชาย ใจดี',
    rating: 5,
    comment: 'อร่อยมากครับ ส้มตำสดใหม่เสมอ',
    visitDate: '2024-10-01'
  },
  // TODO: เพิ่มข้อมูลรีวิวเพิ่มเติม
];

async function seed() {
  try {
    // INSERT restaurants
    for (let restaurant of sampleRestaurants) {
      await db.run(
        `INSERT INTO restaurants (name, category, description, location, price_range, phone, image_url, open_hours)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          restaurant.name,
          restaurant.category,
          restaurant.description,
          restaurant.location,
          restaurant.price_range,
          restaurant.phone,
          restaurant.image_url,
          restaurant.open_hours
        ]
      );
    }

    // INSERT reviews
    for (let review of sampleReviews) {
      await db.run(
        `INSERT INTO reviews (restaurant_id, user_name, rating, comment, visit_date)
         VALUES (?, ?, ?, ?, ?)`,
        [
          review.restaurantId,
          review.userName,
          review.rating,
          review.comment,
          review.visitDate
        ]
      );
    }

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

seed();