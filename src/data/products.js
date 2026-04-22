import wirelessHeadphones from "../assets/images/wirelessHeadphone.png"
import keyboard from "../assets/images/keyboard.png";
import watch from "../assets/images/watch.png";
import mouse from "../assets/images/mouse.png";
import speaker from "../assets/images/speaker.png";
import xbox from "../assets/images/xbox.png";
import shoes from "../assets/images/shoes.png";
import jacket from "../assets/images/jacket.png";
import hoodie from "../assets/images/hoodie.png";
import cap from "../assets/images/cap.png";
import book1 from "../assets/images/book1.png";
import book2 from "../assets/images/book2.png";
import book3 from "../assets/images/book3.png";
import coffee from "../assets/images/coffee.png";
import chair from "../assets/images/chair.png";
import yogamat from "../assets/images/yogamat.png";
import dumbbell from "../assets/images/dumbbell.png";
import menWatch from "../assets/images/menWatch.png";
import denim from "../assets/images/denim.png";

const products = [
  // ELECTRONICS (Gadgets & Tech)
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    category: "Electronics",
    description: "Premium noise-cancelling wireless headphones with 30-hour battery life and comfortable over-ear design.",
    stock: 15,
    image: wirelessHeadphones,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 129.99,
    category: "Electronics",
    description: "RGB mechanical keyboard with blue switches, perfect for gaming and typing.",
    stock: 8,
    image: keyboard,
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 199.99,
    category: "Electronics",
    description: "Fitness tracker with heart rate monitor, GPS, and 7-day battery life.",
    stock: 0,
    image: watch,
  },
  {
    id: 11,
    name: "Gaming Mouse",
    price: 49.99,
    category: "Electronics",
    description: "High-precision gaming mouse with 6 programmable buttons and RGB lighting.",
    stock: 25,
    image: mouse,
  },
  {
    id: 13,
    name: "Portable Speaker",
    price: 89.99,
    category: "Electronics",
    description: "Waterproof Bluetooth speaker with 20-hour battery life and deep bass.",
    stock: 18,
    image: speaker,
  },
  {
    id: 14,
    name: "Xbox Controller",
    price: 59.99,
    category: "Electronics",
    description: "Wireless gaming controller compatible with Xbox, PC, and mobile devices.",
    stock: 14,
    image: xbox,
  },

  // CLOTHING (Men's Fashion)
  {
    id: 4,
    name: "Running Shoes",
    price: 89.99,
    category: "Clothing",
    description: "Lightweight performance running shoes with responsive cushioning and breathable mesh.",
    stock: 20,
    image: shoes,
  },
  {
    id: 5,
    name: "Leather Jacket",
    price: 59.99,
    category: "Clothing",
    description: "Classic genuine leather biker jacket, durable and stylish.",
    stock: 5,
    image: jacket,
  },
  {
    id: 15,
    name: "Men's Hoodie",
    price: 49.99,
    category: "Clothing",
    description: "Cotton blend hoodie with front pocket and adjustable hood. Perfect for casual wear.",
    stock: 30,
    image: hoodie,
  },
  {
    id: 16,
    name: "Denim Jeans",
    price: 69.99,
    category: "Clothing",
    description: "Classic straight fit denim jeans, durable and comfortable for everyday wear.",
    stock: 22,
    image: denim,
  },
  {
    id: 17,
    name: "Men's Watch",
    price: 159.99,
    category: "Clothing",
    description: "Stainless steel analog watch with leather strap. Water resistant and elegant.",
    stock: 11,
    image: menWatch,
  },
  {
    id: 18,
    name: "Baseball Cap",
    price: 24.99,
    category: "Clothing",
    description: "Cotton baseball cap with adjustable strap. One size fits most.",
    stock: 45,
    image: cap,
  },

  // BOOKS
  {
    id: 6,
    name: "Fikr Eske Mekabr",
    price: 34.99,
    category: "Books",
    description: "A book by Haddis Alemayehu.",
    stock: 0,
    image: book1,
  },
  {
    id: 10,
    name: "Design Patterns",
    price: 44.99,
    category: "Books",
    description: "Gang of Four book on software design patterns, essential for every developer.",
    stock: 22,
    image: book2,
  },
  {
    id: 19,
    name: "Clean Code",
    price: 39.99,
    category: "Books",
    description: "Robert Martin's guide to writing readable, maintainable, and professional code.",
    stock: 18,
    image: book3,
  },

  // HOME & GARDEN (Man Cave / Office)
  {
    id: 7,
    name: "Coffee Maker",
    price: 359.99,
    category: "Home & Garden",
    description: "12-cup programmable coffee maker with built-in grinder and thermal carafe.",
    stock: 10,
    image: coffee,
  },
  {
    id: 9,
    name: "Yoga Mat",
    price: 39.99,
    category: "Home & Garden",
    description: "6mm non-slip yoga mat for workouts and stretching.",
    stock: 18,
    image: yogamat,
  },
  {
    id: 22,
    name: "Dumbbell Set",
    price: 179.99,
    category: "Home & Garden",
    description: "20kg adjustable dumbbell set for home workouts and strength training.",
    stock: 12,
    image: dumbbell,
  },
  {
    id: 23,
    name: "Chair",
    price: 189.99,
    category: "Home & Garden",
    description: "A small, cute chair with a soft cushion and a cozy design. Perfect for adding comfort and charm to any room.",
    stock: 6,
    image: chair,
  },
];

export default products;