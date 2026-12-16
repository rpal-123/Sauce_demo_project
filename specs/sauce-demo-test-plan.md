# Sauce Demo Core User Operations Test Plan

## Application Overview

Functional test plan for the Sauce Demo storefront at https://www.saucedemo.com, covering five typical end-user operations from sign-in through order completion. Each test starts in a fresh browser context with no prior cart or session state. Use the documented demo credentials standard_user / secret_sauce unless a scenario explicitly tests locked-out login.

## Test Scenarios

### 1. Authentication

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with valid credentials and reject a locked-out account

**File:** `specs/authentication.spec.ts`

**Steps:**
  1. Start from a fresh browser context at https://www.saucedemo.com. Submit the login form without values.
    - expect: The user remains on the login page and a required-username validation message is shown.
  2. Enter username standard_user and password secret_sauce, then select Login.
    - expect: The user is redirected to /inventory.html.
    - expect: The Products page and product listing are displayed.
    - expect: The cart is empty.
  3. Open the login page in a fresh browser context, enter locked_out_user and secret_sauce, then select Login.
    - expect: The user remains on the login page.
    - expect: A locked-out account error is displayed and no authenticated inventory page is opened.

### 2. Product Discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Browse, sort, and inspect a product

**File:** `specs/product-discovery.spec.ts`

**Steps:**
  1. Sign in with standard_user / secret_sauce from a fresh browser context.
    - expect: The Products page displays six demo products.
  2. Change Sort products to Price (low to high), then to Name (Z to A).
    - expect: Products reorder according to each selected sort mode.
    - expect: The selected sort option remains visible.
  3. Open the Sauce Labs Backpack product details.
    - expect: The product detail view shows the backpack name, description, price, image, and Add to cart action.
  4. Select Back to products.
    - expect: The product listing returns and the cart remains empty.

### 3. Cart Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add items to the cart and remove an item

**File:** `specs/cart-management.spec.ts`

**Steps:**
  1. Sign in with standard_user / secret_sauce from a fresh browser context.
    - expect: The Products page is displayed with an empty cart.
  2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart from the product listing.
    - expect: Each selected product action changes to Remove.
    - expect: The cart indicator shows 2 items.
  3. Open the cart.
    - expect: Your Cart lists exactly the backpack and bike light, each with quantity 1 and the correct product and price details.
    - expect: Continue Shopping and Checkout actions are available.
  4. Remove the bike light from the cart.
    - expect: The bike light is removed, the backpack remains, and the cart indicator shows 1 item.
  5. Select Continue Shopping.
    - expect: The Products page is displayed and the backpack remains in the cart.

### 4. Checkout Information

**Seed:** `tests/seed.spec.ts`

#### 4.1. Validate required checkout fields and review the order

**File:** `specs/checkout-information.spec.ts`

**Steps:**
  1. Sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed with First Name, Last Name, and Zip/Postal Code fields.
  2. Select Continue with all fields blank.
    - expect: The page stays on checkout information and displays a validation error indicating the missing required information.
  3. Enter Taylor, Morgan, and 94107 in the three fields, then select Continue.
    - expect: Checkout: Overview is displayed with the backpack and quantity 1.
    - expect: Payment and shipping summaries are displayed.
    - expect: For the $29.99 backpack, the displayed amounts are item total $29.99, tax $2.40, and total $32.39.

### 5. Order Completion

**Seed:** `tests/seed.spec.ts`

#### 5.1. Complete a purchase and verify the confirmation

**File:** `specs/order-completion.spec.ts`

**Steps:**
  1. Start from a fresh browser context, sign in with standard_user / secret_sauce, and add Sauce Labs Backpack to the cart.
    - expect: The cart indicator shows 1 item.
  2. Open the cart, select Checkout, enter Taylor, Morgan, and 94107, then select Continue.
    - expect: The order overview lists the backpack and the correct item, tax, and total amounts.
  3. Select Finish.
    - expect: The Checkout: Complete! page is displayed.
    - expect: The page shows Thank you for your order! and the dispatch confirmation message.
    - expect: The cart is empty.
    - expect: Back Home and Generate PDF order actions are available.
  4. Select Back Home.
    - expect: The user returns to the Products page with an empty cart.
