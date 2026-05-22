# CravIndia - Food Delivery App

A React Native food delivery application built with Expo, focused on implementing advanced React Navigation patterns, nested navigators, parameter routing, and smooth animated workflows.

---

# 🚀 Tech Stack

- **Framework:** React Native (Expo)
- **Navigation:** React Navigation v7 (Static Configuration API)
- **Icons:** Expo Vector Icons (Feather, FontAwesome5)
- **State Management:** React Context API (User Logged-In State)
- **Local Storage:** AsyncStorage (Persisted Auth State)

---

# 🛠️ How to Run Locally

## 1. Clone the Repository

```bash
git clone <your-repository-url>
cd CravIndia
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Start the Development Server

```bash
npx expo start
```

or

```bash
npx expo start -c --tunnel
```

---

# 🗺️ Navigation Structure

The architecture is built on a conditional Root Auth switch combined with a parent Stack Nesting structure to automatically hide the tab bar on sub-details screens.

```txt
[ Root Navigation ]
 │
 ├──► Unauthenticated (userData.userLoggedIn: false)
 │      └──► [ AuthStack ]
 │              ├──► LoginScreen
 │              └──► OtpScreen
 │
 └──► Authenticated (userData.userLoggedIn: true)
        └──► [ HomeStack (Parent Stack) ]
                │
                ├──► HomeTabs (Bottom Tabs)
                │      ├──► Home (HomeScreen)
                │      ├──► Search (SearchScreen + Categories)
                │      ├──► Orders (OrderScreen + Tab Sliding Pill)
                │      └──► Profile (MyProfileDrawer)
                │              └──► ProfileScreen (Raw Screen View)
                │
                ├──► RestaurantDetailScreen
                │      └──► (No Tabs - Full Screen Overlay)
                │
                └──► CartScreen
                       └──► (No Tabs - Full Screen Overlay)
```

---

# ⚙️ Key Implementation Mechanics

## Hiding Bottom Tabs on Sub-Screens

By placing `RestaurantDetailScreen` and `CartScreen` inside the parent `HomeStack` alongside the `HomeTabs` navigator, deeper navigation layers naturally cover the bottom tab layout, automatically hiding the tab bar.

## Nested Drawer View

`MyProfileDrawer` is registered directly inside the **Profile** tab screen, keeping drawer interactions isolated within that specific screen context.

---

# 📦 Implemented Workflows & Features

## 1. Authentication Flow (`LoginScreen`)

- Collects:
  - First Name
  - Last Name
  - Email
  - Mobile Number
- Validated inputs are persisted using `AsyncStorage`.
- Global Context API updates authentication state across reloads.

---

## 2. Live Category Filter (`SearchScreen`)

### Features

- Dynamically extracts unique categories from restaurant datasets.
- Supports:
  - Text-based search
  - Category badge filtering
- Filters restaurants and dishes in real-time.

---

## 3. Orders Archive Toggle (`OrderScreen`)

### Features

- Animated sliding pill indicator using React Native `Animated API`.
- Uses `useNativeDriver: true` for smooth 60fps transitions.
- Dynamically toggles between:
  - Upcoming Orders
  - Order History

---

## 4. Interactive E-Commerce Funnel

`RestaurantDetailScreen ➔ CartScreen`

### Features

#### Parameter-Based Routing

Restaurant cards navigate using route params:

```js
navigation.navigate("RestaurantDetail", {
  restaurantId: item.resId,
});
```

The destination screen dynamically retrieves restaurant data using `parseInt()` matching.

#### Dynamic Quantity Controllers

The default `"ADD"` button transforms into interactive quantity controls:

```txt
[-] 1 [+]
```

#### Animated Floating Cart Summary

A floating summary dock appears dynamically when cart items are added.

#### Checkout & Billing Breakdown

Supports real-time calculations for:

- Item Totals
- GST (5%)
- Delivery Charges
- Quantity Updates
- Grand Total

Cart data is passed seamlessly through navigation routes into `CartScreen`.

---

# 🔗 Deep Linking Setup

The app supports deep linking for directly opening restaurant detail screens.

## URL Scheme

```txt
foodapp://
```

## Example Deep Link

```txt
foodapp://restaurant/1
```

This launches the application directly into the restaurant details page with the matching ID.

---

# 📱 Core Learning Outcomes

This project demonstrates practical implementation of:

- Advanced React Navigation Patterns
- Nested Stack + Tab + Drawer Navigators
- Route Parameter Passing
- Context API State Management
- Persistent Authentication
- Animated UI Interactions
- Dynamic Filtering Logic
- Cart State Handling
- Deep Linking in React Native

---
