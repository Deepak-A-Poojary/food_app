const restaurantsData = [
  {
    resId: 1,
    resName: "Spice Garden",
    resRating: 4.5,
    resImage:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    resItems: [
      {
        itemId: 101,
        itemName: "Butter Chicken",
        itemPrice: 299,
        itemRating: 4.8,
        itemImage:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
        itemCategory: "Main Course",
      },
      {
        itemId: 102,
        itemName: "Paneer Tikka",
        itemPrice: 249,
        itemRating: 4.3,
        itemImage:
          "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8",
        itemCategory: "Starter",
      },
      {
        itemId: 103,
        itemName: "Garlic Naan",
        itemPrice: 60,
        itemRating: 4.6,
        itemImage:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950",
        itemCategory: "Bread",
      },
      {
        itemId: 104,
        itemName: "Dal Makhani",
        itemPrice: 210,
        itemRating: 4.4,
        itemImage: "https://images.unsplash.com/photo-1546833999-b9f581a1996d",
        itemCategory: "Main Course",
      },
      {
        itemId: 105,
        itemName: "Veg Biryani",
        itemPrice: 230,
        itemRating: 4.2,
        itemImage:
          "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8",
        itemCategory: "Main Course",
      },
    ],
  },
  {
    resId: 2,
    resName: "Burger Hub",
    resRating: 4.2,
    resImage:
      "https://plus.unsplash.com/premium_photo-1672363353886-a106864f5cb9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    resItems: [
      {
        itemId: 201,
        itemName: "Cheese Burger",
        itemPrice: 199,
        itemRating: 4.5,
        itemImage:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
        itemCategory: "Burger",
      },
      {
        itemId: 202,
        itemName: "French Fries",
        itemPrice: 99,
        itemRating: 4.1,
        itemImage:
          "https://images.unsplash.com/photo-1576107232684-1279f390859f",
        itemCategory: "Sides",
      },
      {
        itemId: 203,
        itemName: "Crispy Chicken Burger",
        itemPrice: 220,
        itemRating: 4.4,
        itemImage:
          "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b",
        itemCategory: "Burger",
      },
      {
        itemId: 204,
        itemName: "Onion Rings",
        itemPrice: 110,
        itemRating: 3.9,
        itemImage:
          "https://images.unsplash.com/photo-1639024471283-2da7a3c6a267",
        itemCategory: "Sides",
      },
    ],
  },
  {
    resId: 3,
    resName: "Pizza World",
    resRating: 4.6,
    resImage:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    resItems: [
      {
        itemId: 301,
        itemName: "Margherita Pizza",
        itemPrice: 349,
        itemRating: 4.7,
        itemImage:
          "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3",
        itemCategory: "Pizza",
      },
      {
        itemId: 302,
        itemName: "Garlic Bread",
        itemPrice: 149,
        itemRating: 4.2,
        itemImage:
          "https://images.unsplash.com/photo-1619531038896-8f8bfc2c1f44",
        itemCategory: "Sides",
      },
      {
        itemId: 303,
        itemName: "Pepperoni Feast Pizza",
        itemPrice: 449,
        itemRating: 4.8,
        itemImage:
          "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee",
        itemCategory: "Pizza",
      },
      {
        itemId: 304,
        itemName: "Stuffed Pizza Pockets",
        itemPrice: 179,
        itemRating: 4.0,
        itemImage:
          "https://images.unsplash.com/photo-1628840042765-356cda07504e",
        itemCategory: "Starter",
      },
    ],
  },
  {
    resId: 4,
    resName: "South Treat",
    resRating: 4.4,
    resImage:
      "https://images.unsplash.com/photo-1742281257687-092746ad6021?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    resItems: [
      {
        itemId: 401,
        itemName: "Masala Dosa",
        itemPrice: 120,
        itemRating: 4.6,
        itemImage:
          "https://images.unsplash.com/photo-1630383249896-424e482df921",
        itemCategory: "Breakfast",
      },
      {
        itemId: 402,
        itemName: "Idli Sambar",
        itemPrice: 90,
        itemRating: 4.5,
        itemImage:
          "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
        itemCategory: "Breakfast",
      },
      {
        itemId: 403,
        itemName: "Medu Vada",
        itemPrice: 95,
        itemRating: 4.3,
        itemImage:
          "https://images.unsplash.com/photo-1589301760014-d929f3979dbc",
        itemCategory: "Breakfast",
      },
      {
        itemId: 404,
        itemName: "Filter Coffee",
        itemPrice: 60,
        itemRating: 4.8,
        itemImage:
          "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd",
        itemCategory: "Beverages",
      },
      {
        itemId: 405,
        itemName: "Rava Onion Dosa",
        itemPrice: 140,
        itemRating: 4.2,
        itemImage:
          "https://images.unsplash.com/photo-1668236543090-82eba5ee5976",
        itemCategory: "Breakfast",
      },
    ],
  },
  {
    resId: 5,
    resName: "Chinese Wok",
    resRating: 4.1,
    resImage:
      "https://images.unsplash.com/photo-1727792865863-aacddaaf7c19?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    resItems: [
      {
        itemId: 501,
        itemName: "Hakka Noodles",
        itemPrice: 220,
        itemRating: 4.3,
        itemImage:
          "https://images.unsplash.com/photo-1617622141573-3cbcbf0c6f5f",
        itemCategory: "Noodles",
      },
      {
        itemId: 502,
        itemName: "Manchurian",
        itemPrice: 180,
        itemRating: 4.2,
        itemImage:
          "https://images.unsplash.com/photo-1626804475297-41608ea09aeb",
        itemCategory: "Starter",
      },
      {
        itemId: 503,
        itemName: "Spring Rolls",
        itemPrice: 150,
        itemRating: 4.0,
        itemImage: "https://images.unsplash.com/photo-1544025162-d76694265947",
        itemCategory: "Starter",
      },
      {
        itemId: 504,
        itemName: "Fried Rice",
        itemPrice: 200,
        itemRating: 4.1,
        itemImage:
          "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
        itemCategory: "Main Course",
      },
    ],
  },
  {
    resId: 6,
    resName: "Tandoori Flames",
    resRating: 4.3,
    resImage:
      "https://plus.unsplash.com/premium_photo-1723575734758-97e6e862a670?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    resItems: [
      {
        itemId: 601,
        itemName: "Chicken Tandoori",
        itemPrice: 399,
        itemRating: 4.7,
        itemImage:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950",
        itemCategory: "Main Course",
      },
      {
        itemId: 602,
        itemName: "Chicken Tikka",
        itemPrice: 320,
        itemRating: 4.5,
        itemImage:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0",
        itemCategory: "Starter",
      },
      {
        itemId: 603,
        itemName: "Rumali Roti",
        itemPrice: 40,
        itemRating: 4.1,
        itemImage:
          "https://images.unsplash.com/photo-1565557623262-b51c2513a641",
        itemCategory: "Bread",
      },
      {
        itemId: 604,
        itemName: "Tandoori Fish",
        itemPrice: 450,
        itemRating: 4.4,
        itemImage:
          "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2",
        itemCategory: "Main Course",
      },
    ],
  },
  {
    resId: 7,
    resName: "Cafe Mocha",
    resRating: 4.0,
    resImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    resItems: [
      {
        itemId: 701,
        itemName: "Cold Coffee",
        itemPrice: 150,
        itemRating: 4.4,
        itemImage:
          "https://images.unsplash.com/photo-1517701550927-30cf4ba1f4d6",
        itemCategory: "Beverages",
      },
      {
        itemId: 702,
        itemName: "Hot Cappuccino",
        itemPrice: 130,
        itemRating: 4.3,
        itemImage:
          "https://images.unsplash.com/photo-1541167760496-1628856ab772",
        itemCategory: "Beverages",
      },
      {
        itemId: 703,
        itemName: "Chocochip Cookie",
        itemPrice: 80,
        itemRating: 4.1,
        itemImage:
          "https://images.unsplash.com/photo-1499636136210-6f4ce9127154",
        itemCategory: "Snacks",
      },
      {
        itemId: 704,
        itemName: "Club Sandwich",
        itemPrice: 180,
        itemRating: 4.2,
        itemImage:
          "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
        itemCategory: "Snacks",
      },
    ],
  },
  {
    resId: 8,
    resName: "Dessert Heaven",
    resRating: 4.7,
    resImage:
      "https://images.unsplash.com/photo-1661863983755-8d7f49e33de2?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    resItems: [
      {
        itemId: 801,
        itemName: "Chocolate Brownie",
        itemPrice: 180,
        itemRating: 4.8,
        itemImage:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c",
        itemCategory: "Dessert",
      },
      {
        itemId: 802,
        itemName: "Red Velvet Cupcake",
        itemPrice: 90,
        itemRating: 4.5,
        itemImage:
          "https://images.unsplash.com/photo-1614707267537-b85acf00c4b8",
        itemCategory: "Dessert",
      },
      {
        itemId: 803,
        itemName: "New York Cheesecake",
        itemPrice: 240,
        itemRating: 4.9,
        itemImage:
          "https://images.unsplash.com/photo-1524351199679-46cddf530c04",
        itemCategory: "Dessert",
      },
      {
        itemId: 804,
        itemName: "Vanilla Choco Scoop",
        itemPrice: 120,
        itemRating: 4.3,
        itemImage: "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
        itemCategory: "Dessert",
      },
    ],
  },
  {
    resId: 9,
    resName: "Street Food Junction",
    resRating: 4.3,
    resImage: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
    resItems: [
      {
        itemId: 901,
        itemName: "Pani Puri",
        itemPrice: 80,
        itemRating: 4.7,
        itemImage:
          "https://images.unsplash.com/photo-1606491956689-2ea866880c84",
        itemCategory: "Street Food",
      },
      {
        itemId: 902,
        itemName: "Samosa Chaat",
        itemPrice: 90,
        itemRating: 4.4,
        itemImage:
          "https://images.unsplash.com/photo-1601050690597-df0568f70950",
        itemCategory: "Street Food",
      },
      {
        itemId: 903,
        itemName: "Pav Bhaji",
        itemPrice: 140,
        itemRating: 4.5,
        itemImage:
          "https://images.unsplash.com/photo-1626132647523-66f5bf380027",
        itemCategory: "Street Food",
      },
      {
        itemId: 904,
        itemName: "Vada Pav",
        itemPrice: 50,
        itemRating: 4.6,
        itemImage:
          "https://images.unsplash.com/photo-1606491956689-2ea866880c84",
        itemCategory: "Street Food",
      },
    ],
  },
  {
    resId: 10,
    resName: "Healthy Bites",
    resRating: 4.2,
    resImage: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    resItems: [
      {
        itemId: 1001,
        itemName: "Veg Salad",
        itemPrice: 210,
        itemRating: 4.3,
        itemImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
        itemCategory: "Healthy",
      },
      {
        itemId: 1002,
        itemName: "Fruit Platter",
        itemPrice: 180,
        itemRating: 4.5,
        itemImage:
          "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2",
        itemCategory: "Healthy",
      },
      {
        itemId: 1003,
        itemName: "Avocado Toast",
        itemPrice: 250,
        itemRating: 4.1,
        itemImage:
          "https://images.unsplash.com/photo-1541532713592-79a0317b6b77",
        itemCategory: "Healthy",
      },
      {
        itemId: 1004,
        itemName: "Green Detox Juice",
        itemPrice: 140,
        itemRating: 4.0,
        itemImage:
          "https://images.unsplash.com/photo-1610970881699-44a5587cabec",
        itemCategory: "Beverages",
      },
    ],
  },
];

export default restaurantsData;
