import productModel from "../models/productModel.js";

export const getAllProducts = async () => {
    return await productModel.find();
}

export const seedInitialProducts = async() => {
    const products = [
        {
            "title": "Running Sports Sneakers",
            "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
            "price": 89.99,
            "stock": 45,
            "description": "Lightweight breathable running shoes with responsive cushioning and durable rubber outsole."
        },
        // {
        //     "title": "Minimalist Leather Backpack",
        //     "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        //     "price": 59.99,
        //     "stock": 25,
        //     "description": "Water-resistant vegan leather backpack with dedicated 15-inch laptop compartment."
        // },
        // {
        //     "title": "Wireless Noise-Canceling Headphones",
        //     "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        //     "price": 129.99,
        //     "stock": 60,
        //     "description": "Over-ear bluetooth headphones with active noise cancellation and 40-hour battery life."
        // },
        // {
        //     "title": "Classic Chronograph Watch",
        //     "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        //     "price": 149.99,
        //     "stock": 18,
        //     "description": "Stainless steel quartz watch with genuine leather strap and water resistance up to 50m."
        // },
        // {
        //     "title": "Mechanical Gaming Keyboard",
        //     "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
        //     "price": 79.99,
        //     "stock": 35,
        //     "description": "RGB backlit mechanical keyboard with tactile blue switches and detachable USB-C cable."
        // },
        // {
        //     "title": "Stainless Steel Vacuum Water Bottle",
        //     "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80",
        //     "price": 24.99,
        //     "stock": 120,
        //     "description": "Double-walled insulated water bottle keeps beverages cold for 24 hours or hot for 12 hours."
        // },
        // {
        //     "title": "Smart Fitness Tracker Band",
        //     "image": "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80",
        //     "price": 49.99,
        //     "stock": 80,
        //     "description": "Waterproof fitness band with heart rate monitor, sleep tracking, and AMOLED display."
        // },
        // {
        //     "title": "Ergonomic Office Chair",
        //     "image": "https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80",
        //     "price": 189.99,
        //     "stock": 12,
        //     "description": "High-back mesh chair with adjustable lumbar support, 3D armrests, and tilt lock."
        // },
        // {
        //     "title": "Portable Bluetooth Speaker",
        //     "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
        //     "price": 39.99,
        //     "stock": 55,
        //     "description": "Compact IPX7 waterproof wireless speaker with 360-degree sound and deep bass."
        // },
        // {
        //     "title": "Vintage Denim Jacket",
        //     "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
        //     "price": 64.99,
        //     "stock": 30,
        //     "description": "Classic blue jean jacket made from 100% durable cotton denim with button closure."
        // },
        // {
        //     "title": "Compact Coffee Maker",
        //     "image": "https://images.unsplash.com/photo-1517256064527-09c53b2d0c6b?auto=format&fit=crop&w=800&q=80",
        //     "price": 45.99,
        //     "stock": 22,
        //     "description": "Single-serve drip coffee machine with reusable mesh filter and 12oz thermal mug."
        // },
        // {
        //     "title": "Ergonomic Wireless Mouse",
        //     "image": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80",
        //     "price": 34.99,
        //     "stock": 95,
        //     "description": "2.4GHz wireless ergonomic mouse with adjustable DPI and silent click buttons."
        // },
        // {
        //     "title": "Casual Canvas Sneakers",
        //     "image": "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80",
        //     "price": 42.50,
        //     "stock": 65,
        //     "description": "Unisex low-top canvas shoes with vulcanized rubber sole for everyday wear."
        // },
        // {
        //     "title": "Leather Trifold Wallet",
        //     "image": "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
        //     "price": 28.00,
        //     "stock": 70,
        //     "description": "Genuine full-grain leather wallet with RFID blocking and 9 card slots."
        // },
        // {
        //     "title": "Essential Oil Diffuser",
        //     "image": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=80",
        //     "price": 19.99,
        //     "stock": 110,
        //     "description": "Ultrasonic cool mist humidifier and diffuser with 7-color LED ambient light."
        // },
        // {
        //     "title": "Dual Lens Action Camera",
        //     "image": "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80",
        //     "price": 119.99,
        //     "stock": 15,
        //     "description": "4K Ultra HD action camera with electronic image stabilization and waterproof case."
        // },
        // {
        //     "title": "Ceramic Tea Pot Set",
        //     "image": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
        //     "price": 36.50,
        //     "stock": 14,
        //     "description": "Handcrafted ceramic teapot with stainless steel infuser and 4 matching cups."
        // },
        // {
        //     "title": "Men's Polarized Sunglasses",
        //     "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
        //     "price": 22.99,
        //     "stock": 85,
        //     "description": "UV400 protection polarized sunglasses with lightweight aluminum-magnesium frame."
        // },
        // {
        //     "title": "Travel Duffel Bag",
        //     "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        //     "price": 48.99,
        //     "stock": 40,
        //     "description": "Large water-resistant canvas weekender bag with shoe compartment and luggage strap."
        // },
        // {
        //     "title": "Acoustic Guitar Starter Pack",
        //     "image": "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=800&q=80",
        //     "price": 139.99,
        //     "stock": 10,
        //     "description": "Full-size 41-inch dreadnought acoustic guitar with gig bag, tuner, strap, and picks."
        // }
    ];
    const existingProducts = await getAllProducts();

    if (existingProducts.length === 0) {
        await productModel.insertMany(products);
    }
}