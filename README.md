# Vastrakala Saree Boutique

# PROJECT: VASTRAKALA SAREES & LADIES WEAR – PREMIUM E-COMMERCE WEBSITE

Build a premium, fully responsive, modern E-commerce Demo Website for **VASTRAKALA SAREES LADIES WEAR**, a women's ethnic fashion and saree showroom based in Kolhapur, Maharashtra.

The website must look and feel like a premium Indian ethnic fashion brand, with a sophisticated shopping experience, beautiful product presentation, smooth interactions, and a powerful admin dashboard.

This is a client presentation demo. Use realistic MOCK DATA throughout. Do not create or connect any database.

---

## 1. STRICT TECHNOLOGY REQUIREMENTS

Use ONLY:

- React
- Vite
- Tailwind CSS
- JavaScript
- Native React functionality
- Standard browser APIs where necessary

STRICTLY DO NOT USE:

- Next.js
- TypeScript
- MongoDB
- Firebase
- Supabase
- Node.js backend
- Any database
- Any external UI component library
- Any icon library
- Any additional frontend framework
- Any unnecessary npm packages

Use React components, Tailwind CSS, custom CSS, and inline SVG icons.

Keep the project lightweight, clean, modular, and easy to maintain.

All functionality must work with mock data and frontend state.

Use localStorage where appropriate to preserve demo cart information, mock orders, and admin-created records across page refreshes.

## 2. BUSINESS INFORMATION

Business Name: VASTRAKALA SAREES LADIES WEAR

Business Category: Women's Clothing, Sarees & Ethnic Wear

Address:
1935, Laxmi Rd, C Ward, Maharana Pratap Chowk, Kolhapur, Maharashtra 416002, India.

Phone: +91 91305 00855

Email: [vastrakaala@gmail.com](mailto\:vastrakaala@gmail.com)

Instagram:
[https://www.instagram.com/vastrakala_sarees_ladies_wear/?hl=en](https://www.instagram.com/vastrakala_sarees_ladies_wear/?hl=en)

Business Description:

VASTRAKALA SAREES LADIES WEAR is a popular women's clothing store in Kolhapur, known for its wedding sarees, designer sarees, traditional collections, and a wide variety of ethnic wear.

Product Categories:

1. Wedding Sarees
2. Designer Sarees
3. Tussar Silk Sarees
4. Pure Satin Silk Sarees
5. Traditional Sarees
6. Festive Sarees
7. Lehengas
8. Ladies Dresses
9. Readymade Garments
10. Dress Materials

Business Highlights:

- Wide variety of sarees and ethnic fashion.
- Wedding and bridal collections.
- New arrivals and trending designs.
- Delivery services.
- In-store shopping.
- Cash and digital payment acceptance.

Use the supplied business information consistently across the website.

Do not invent product certifications, fabric authenticity claims, discounts, or delivery promises.

## 3. BRAND IDENTITY & COLOR PALETTE

Create a luxury Indian ethnic fashion identity.

Recommended color palette:

- Deep Burgundy: #641C32
- Royal Wine: #812D48
- Antique Gold: #C5A15A
- Warm Ivory: #FFF9F1
- Soft Beige: #EDE1D2
- Charcoal: #292326
- White: #FFFFFF

Design direction:

Premium Indian boutique + modern luxury fashion ecommerce.

The website should feel elegant, feminine, traditional, and contemporary.

Use:

- Elegant serif typography for headings.
- Smooth, readable sans-serif typography for body text.
- Beautiful spacing and alignment.
- Soft shadows.
- Premium product cards.
- Subtle gold accents.
- Smooth transitions.
- Beautiful hover effects.
- Refined borders and rounded corners.
- High-quality fashion photography.

Suggested typography: elegant serif fonts similar to Playfair Display for headings and a clean sans-serif similar to DM Sans for body text. Load fonts reliably and provide attractive fallback fonts.

Avoid excessive gradients, unnecessary animations, overly rounded cards, and generic template-style designs.

## 4. WEBSITE DESIGN & HEADER

Create a premium announcement bar at the top:

"Discover Timeless Elegance – Explore Our Latest Saree Collection"

Header should include:

- Brand logo / VASTRAKALA wordmark.
- Home
- Shop
- Sarees
- Ethnic Wear
- New Arrivals
- About Us
- Contact
- Search icon.
- Wishlist icon.
- Shopping bag/cart icon.

Header requirements:

- Sticky navigation.
- Elegant transparent-to-solid scroll effect.
- Mobile hamburger navigation.
- Search functionality.
- Cart item counter.
- Wishlist item counter.
- Premium hover effects.

Do not overcrowd the navigation.

IMPORTANT ROUTING REQUIREMENT:

Every navigation item must open its OWN separate page with its own URL.

Do not make all navigation links redirect to Home.

Do not build the website as one large homepage with only anchor scrolling.

Create separate working routes:

- /
- /shop
- /sarees
- /ethnic-wear
- /new-arrivals
- /product/\:id
- /about
- /contact
- /cart
- /wishlist
- /checkout
- /admin/login
- /admin/dashboard

Implement lightweight client-side routing using React and the browser History API without installing a routing library.

Support direct URL loading, browser back/forward navigation, and page refresh without breaking routes.

## 5. HOME PAGE

The homepage should be visually impressive and contain all important business sections.

### A. Hero Banner

Create a full-width premium fashion hero section with a beautiful Indian woman wearing an elegant traditional designer saree.

Use a large luxury saree campaign banner image.

Suggested headline:

"Elegance Woven in Every Thread"

Subheading:

"Discover the beauty of timeless sarees and exquisite ethnic wear at Vastrakala."

Buttons:

- Explore Collection
- Shop New Arrivals

Use a sophisticated editorial fashion layout with image overlays, subtle animation, and premium typography.

The hero image must be visually rich and professionally composed.

### B. Shop By Category

Create premium image-based category cards for:

- Wedding Sarees
- Designer Sarees
- Silk Sarees
- Traditional Sarees
- Lehengas
- Ladies Wear
- Dress Materials

Each card should have:

- Distinct category image.
- Category name.
- Explore Collection link.
- Smooth hover animation.

Each category must navigate to its relevant filtered shop page.

### C. Featured Collections

Show curated collections:

- Bridal Collection
- Royal Silk Collection
- Festive Collection
- Designer Collection
- Everyday Elegance

### D. Bestselling Products

Display beautiful product cards with:

- Product image.
- Product name.
- Price.
- Optional original price.
- Category.
- New Arrival / Bestseller label.
- Wishlist button.
- Quick View.
- View Details.
- Add to Cart.
- WhatsApp Enquiry.

Use realistic mock product information.

### E. New Arrivals

Create a visually appealing new arrivals section featuring the latest sarees and ladies wear.

### F. Brand Introduction

Heading:

"Celebrating the Art of Indian Elegance"

Include a short introduction about Vastrakala and its collection of wedding sarees, designer sarees, silk sarees, and ethnic fashion.

Button: Discover Our Story.

### G. Instagram Section

Heading:

"Follow Our Style Journey"

Subheading:

"Discover our latest arrivals, saree inspirations, and festive collections."

Instagram handle:
@vastrakala_sarees_ladies_wear

Display a beautiful grid of six Instagram-style fashion posts using relevant mock fashion images.

Include:

- Instagram icon.
- Follow Us button.
- Link to the actual Instagram profile.
- Image hover effects.

Do not claim these are live Instagram posts. Use curated demo images until actual brand assets are provided.

### H. Customer Testimonials

Create elegant testimonial cards with mock customer reviews.

Clearly treat demo testimonials as sample content, not verified customer reviews.

### I. Store Information

Display:

- Address.
- Phone number.
- Email.
- Instagram link.
- Google Maps directions link.

### J. Newsletter / Updates

Create an elegant newsletter subscription section with a working mock frontend interaction.

### K. Footer

Premium multi-column footer containing:

- Brand introduction.
- Quick links.
- Shop categories.
- Contact details.
- Instagram link.
- WhatsApp link.
- Privacy Policy.
- Terms & Conditions.
- Admin Login redirect link.

Display the exact footer credit:

"Designed and development by SOSynch Ai Tech"

## 6. SHOP PAGE – ECOMMERCE FUNCTIONALITY

Create a complete ecommerce catalogue.

Include:

- Product grid.
- Search products.
- Category filters.
- Price range filter.
- Sort by price low to high.
- Sort by price high to low.
- Newest arrivals.
- Popular products.
- Bestseller filter.
- Responsive grid layout.

Product cards must include:

- High-quality product image.
- Product title.
- Price.
- Original price where applicable.
- Product category.
- Wishlist toggle.
- Quick view.
- View details.
- Add to cart.
- WhatsApp enquiry.

Create at least 24 realistic mock products across all business categories.

Use varied and realistic product names, for example:

- Royal Banarasi Bridal Saree
- Elegant Tussar Silk Saree
- Premium Satin Silk Saree
- Designer Festive Saree
- Traditional Maharashtrian Saree
- Floral Embroidered Lehenga
- Designer Ethnic Dress
- Premium Dress Material

Use realistic INR pricing, with different price ranges across categories.

Do not use the same product image for every card.

## 7. PRODUCT DETAILS PAGE

Every product must open its own product details page.

Include:

- Large product image gallery.
- Multiple product images.
- Product title.
- Price.
- Product description.
- Category.
- Fabric information where supplied in mock data.
- Available variants where applicable.
- Quantity selector.
- Add to Cart.
- Add to Wishlist.
- WhatsApp Enquiry.
- Related products.

WhatsApp enquiry should open a pre-filled message containing the selected product name and product details.

## 8. CART & CHECKOUT

Create a complete frontend demo shopping flow.

Cart features:

- Add products.
- Remove products.
- Increase/decrease quantity.
- Automatically calculate subtotal.
- Display total.
- Continue shopping.
- Proceed to checkout.

Checkout page:

- Customer name.
- Phone.
- Email.
- Address.
- City.
- State.
- PIN code.
- Order summary.
- Place Demo Order button.

After submission:

- Generate a mock order ID.
- Display order confirmation.
- Show the customer details and order summary.
- Add the mock order to the admin order management section.

Clearly label checkout as a demonstration. Do not collect or process real payment information.

## 9. WISHLIST

Create a functional wishlist.

Customers should be able to:

- Add products.
- Remove products.
- View saved products.
- Move products to cart.
- Continue shopping.

## 10. INSTAGRAM LEAD MANAGEMENT – MOST IMPORTANT FEATURE

This is a major business requirement.

Build a dedicated Instagram Lead Management module inside the admin dashboard.

The goal is to help Vastrakala manage enquiries coming from Instagram and convert them into sales.

Instagram profile:
[https://www.instagram.com/vastrakala_sarees_ladies_wear/?hl=en](https://www.instagram.com/vastrakala_sarees_ladies_wear/?hl=en)

### Instagram Leads Dashboard

Create an overview showing:

- Total Instagram Leads.
- New Leads.
- Pending Follow-ups.
- Interested Customers.
- Converted Leads.
- Lost Leads.
- Total Enquiry Value (mock data).

### Lead Management Table

Display:

- Lead ID.
- Customer Name.
- Instagram Username.
- Phone Number.
- Enquiry Date.
- Interested Product.
- Product Category.
- Estimated Budget.
- Lead Source.
- Lead Status.
- Assigned Staff.
- Actions.

Lead source options:

- Instagram DM.
- Instagram Story.
- Instagram Post.
- Instagram Reel.
- Website.
- WhatsApp.
- Walk-in.

Lead status options:

- New.
- Contacted.
- Interested.
- Follow-up Required.
- Negotiation.
- Converted.
- Lost.

### Lead Management Actions

Admin should be able to:

- Add New Lead manually.
- View Lead.
- Edit Lead.
- Delete Lead.
- Update Lead Status.
- Add Follow-up Notes.
- Add Customer Phone Number.
- Record Interested Products.
- Add Customer Budget.
- Assign Staff.
- Set Next Follow-up Date.
- Search Leads.
- Filter Leads.
- Export leads as CSV using native JavaScript functionality.

### Instagram Enquiry Form

Create a dedicated form to manually register enquiries received from Instagram.

Fields:

- Customer Name.
- Instagram Username.
- Phone Number.
- Product Interested In.
- Category.
- Budget.
- Enquiry Message.
- Lead Source.
- Follow-up Date.
- Notes.

### Lead Detail View

When the admin clicks the View button, show:

- Customer information.
- Instagram username.
- Enquiry details.
- Interested products.
- Communication notes.
- Follow-up history.
- Current lead status.
- Next follow-up date.

Provide convenient WhatsApp and Instagram profile links wherever possible.

### Lead Pipeline

Create a premium Kanban-style lead pipeline:

New → Contacted → Interested → Follow-up → Negotiation → Converted / Lost.

Allow admins to update the lead status using simple controls.

### Instagram Content Reference

Create an Instagram content section inside admin with:

- Instagram profile link.
- Mock post previews.
- Content title.
- Product/category reference.
- Campaign notes.
- Enquiry count (mock).
- Lead generation notes.

### Instagram Integration Disclaimer

Since this project uses React, Vite, Tailwind CSS, and mock data only, do not claim automatic Instagram DM synchronization.

Implement:

- Manual lead entry.
- Mock Instagram lead records.
- Instagram profile navigation.
- Demo enquiry tracking.
- Simulated lead conversion.

Keep the module structured so a real Instagram Graph API integration can be added in a future backend-enabled version.

## 11. ADMIN PANEL

Create a professional, modern admin dashboard.

Admin Login URL:
/admin/login

### Demo Admin Credentials

Show demo credentials clearly on the login page.

Email:
[admin@vastrakala.demo](mailto\:admin@vastrakala.demo)

Password:
Vastrakala\@123

Add a visible button:

"Auto Fill Demo Credentials"

On clicking this button:

- Automatically populate the email field.
- Automatically populate the password field.
- Allow the user to click Login.

Provide a Show/Hide Password option.

Implement mock frontend authentication and protected admin routes.

After successful login, redirect to:

/admin/dashboard

Provide Logout functionality.

Do not use a real authentication backend.

### Admin Dashboard Overview

Show dashboard statistics:

- Total Products.
- Total Orders.
- Total Customers.
- Total Instagram Leads.
- New Enquiries.
- Pending Follow-ups.
- Converted Leads.
- Total Revenue (mock).

Create visually attractive analytics charts using native CSS/SVG or custom React components. Do not install chart libraries.

### Admin Sidebar Navigation

Create these admin modules:

1. Dashboard
2. Product Management
3. Category Management
4. Order Management
5. Customer Management
6. Instagram Lead Management
7. Enquiry Management
8. Testimonials Management
9. Instagram Content
10. Banner Management
11. Coupon Management
12. Store Settings
13. Website Settings
14. Logout

### Product Management

Admin can:

- Add Product.
- Edit Product.
- View Product.
- Delete Product.
- Update Price.
- Update Description.
- Change Category.
- Mark as Bestseller.
- Mark as New Arrival.
- Manage Product Images using demo image URLs.
- Change Product Availability.

### Category Management

Admin can:

- Add Category.
- Edit Category.
- View Category.
- Delete Category.
- Change Category Image.
- Update Category Description.

### Order Management

Admin can:

- View Orders.
- Edit Orders.
- Delete Demo Orders.
- View Customer Details.
- Update Order Status.
- Search Orders.
- Filter Orders.

Order statuses:

- Pending.
- Confirmed.
- Processing.
- Shipped.
- Delivered.
- Cancelled.

### Customer Management

Show:

- Customer Name.
- Phone.
- Email.
- Address.
- Total Orders.
- Customer Status.

Allow View, Edit, and Delete actions.

### Enquiry Management

Display all website enquiries with:

- Customer Name.
- Phone.
- Email.
- Product Interested In.
- Message.
- Enquiry Date.
- Status.

Provide View, Edit, Delete, and Status Update actions.

### Testimonials Management

Admin can:

- Add testimonial.
- Edit testimonial.
- View testimonial.
- Delete testimonial.
- Publish/unpublish testimonial.

### Banner Management

Admin can:

- Add homepage banner.
- Edit banner.
- View banner.
- Delete banner.
- Change banner image.
- Update heading, description, and CTA.

### Coupon Management

Create mock coupon management:

- Coupon Code.
- Discount Type.
- Discount Value.
- Expiry Date.
- Active/Inactive Status.

### Store Settings

Manage:

- Business Name.
- Phone.
- Email.
- Address.
- Instagram URL.
- WhatsApp Number.
- Footer Information.
- Social Media Links.

IMPORTANT:

Every admin module must have working Add, View, Edit, and Delete functionality wherever relevant.

Do not create decorative buttons that do nothing.

All CRUD operations should update mock frontend state and remain consistent throughout the demo.

## 12. FLOATING CONTACT BUTTONS

Add fixed floating buttons on the bottom-right side of the website.

Three separate buttons:

1. Instagram
2. WhatsApp
3. Call

Requirements:

- Always visible on desktop and mobile.
- Elegant circular buttons.
- Proper brand-inspired colors.
- Smooth hover animation.
- Tooltip on hover.
- Accessible spacing.
- Must not cover important mobile content.

Instagram should open:
[https://www.instagram.com/vastrakala_sarees_ladies_wear/?hl=en](https://www.instagram.com/vastrakala_sarees_ladies_wear/?hl=en)

WhatsApp should open a chat with +91 91305 00855 using a wa.me link.

Call should open the phone dialer using tel:+919130500855.

Use appropriate pre-filled WhatsApp messages for product enquiries.

## 13. CONTACT PAGE

Create a separate Contact Us page.

Include:

- Business name.
- Full address.
- Phone number.
- Email.
- Instagram.
- WhatsApp.
- Contact enquiry form.
- Google Maps location embed or directions link.
- Store information.

Enquiry form fields:

- Name.
- Phone.
- Email.
- Subject.
- Message.

On submission, display a success message and add the enquiry to mock admin data.

## 14. ABOUT PAGE

Create a dedicated About Us page with:

- Premium fashion hero image.
- Brand introduction.
- Vastrakala's fashion philosophy.
- Saree and ethnic wear collections.
- Store experience.
- Beautiful fashion imagery.
- Instagram CTA.
- Contact CTA.

Keep the content authentic and do not invent an establishment year or ownership history.

## 15. IMAGE REQUIREMENTS – VERY IMPORTANT

The website must be visually rich and image-focused.

Use high-quality fashion images relevant to an Indian women's ethnic fashion showroom.

Required image types:

- Luxury bridal sarees.
- Banarasi sarees.
- Tussar silk sarees.
- Satin silk sarees.
- Traditional Indian sarees.
- Designer sarees.
- Lehenga collections.
- Ladies ethnic dresses.
- Dress materials.
- Indian fashion editorial images.
- Boutique shopping imagery.

Image instructions:

- Use different images for different products.
- Never repeat one image across the entire catalogue.
- Avoid unrelated Western fashion imagery.
- Use beautiful Indian models and traditional Indian clothing.
- Use premium product photography.
- Maintain consistent image ratios.
- Use high-resolution images.
- Add graceful hover zoom effects.
- Add loading fallbacks and proper alt text.
- Ensure images do not break after deployment.

For reliable Vercel deployment:

- Prefer stable, direct image URLs or locally bundled image assets.
- Do not use temporary image URLs.
- Do not rely on random image-source services.
- If using remote images, verify that their URLs load correctly.
- Add fallback images for broken links.
- Ensure all image paths work in production builds.
- Check all hero, category, product, gallery, and Instagram-preview images after deployment.

Use the actual brand Instagram images only when they are accessible and authorized. Otherwise, use relevant curated demo fashion photography.

## 16. UI/UX & RESPONSIVENESS

The entire website must have a polished and premium feel.

Pay special attention to:

- Smooth page transitions.
- Elegant typography.
- Consistent spacing.
- Premium visual hierarchy.
- Smooth scrolling.
- Attractive buttons.
- Product card hover effects.
- Subtle animations.
- Loading states.
- Empty states.
- Success/error notifications.
- Mobile-friendly navigation.
- Mobile product grids.
- Responsive admin dashboard.
- Accessible forms.
- Consistent design system.

Desktop, tablet, and mobile must all look professionally designed.

Avoid:

- Basic template appearance.
- Unnecessary whitespace.
- Broken image layouts.
- Overcrowded navigation.
- Generic ecommerce design.
- Inconsistent typography.
- Nonfunctional UI elements.

## 17. MOCK DATA REQUIREMENTS

Create realistic frontend mock data for:

- Minimum 24 products.
- Minimum 7 categories.
- Minimum 10 Instagram leads.
- Minimum 8 orders.
- Minimum 8 customers.
- Minimum 5 enquiries.
- Minimum 4 testimonials.
- Minimum 6 Instagram-style content previews.
- Homepage banners.
- Coupon records.

Use realistic Indian customer names and INR currency formatting.

Make sure the admin dashboard statistics match the underlying mock data.

All admin-created and updated records should reflect on the corresponding frontend sections wherever applicable.

## 18. VERCEL DEPLOYMENT – MANDATORY

Prepare the project for successful Vercel deployment.

Requirements:

- React + Vite project configuration.
- Correct package.json scripts.
- Production build must succeed.
- Add a proper Vercel configuration for SPA routing and direct nested-route access.
- Ensure refreshing /shop, /product/\:id, and /admin/dashboard does not show 404 errors.
- Verify all navigation routes.
- Verify all images after deployment.
- Verify responsive layouts.
- Verify admin login and auto-fill demo credentials.
- Verify product search and filters.
- Verify cart and wishlist.
- Verify mock checkout.
- Verify Instagram lead CRUD.
- Verify admin CRUD operations.
- Check browser console for errors.
- Fix broken links and nonfunctional buttons.

Provide clear Vercel deployment instructions and ensure the final application is ready to deploy.

## 19. FINAL QUALITY CHECK

Before completing the project, check the following:

1. Home page is fully designed and complete.
2. All navigation items open separate pages.
3. All product categories work.
4. Product detail pages work individually.
5. Search and filters work.
6. Cart functionality works.
7. Wishlist functionality works.
8. Checkout demo works.
9. WhatsApp enquiry links work.
10. Instagram profile links work.
11. Floating Instagram, WhatsApp, and Call buttons work.
12. Admin login works.
13. Demo credentials are visible.
14. Auto Fill Demo Credentials button works.
15. Admin dashboard displays accurate mock statistics.
16. Product CRUD works.
17. Order management works.
18. Instagram lead management works.
19. Lead status updates work.
20. Enquiry management works.
21. All relevant modules have View, Edit, and Delete actions.
22. Footer contains the Admin Login link.
23. Footer contains the exact SOSynch AI Tech credit.
24. Mobile responsiveness is excellent.
25. All images load correctly.
26. Vercel production build succeeds.
27. Nested routes work after deployment.
28. No broken buttons or placeholder navigation.

## FINAL DESIGN DIRECTION

The final result should look like a real premium Indian saree and ethnic fashion ecommerce brand, not a basic demo template.

Think of an elegant luxury boutique with a modern ecommerce experience.

Prioritize beautiful saree photography, premium product cards, refined burgundy-and-gold branding, smooth fonts, excellent mobile responsiveness, and a powerful Instagram Lead Management Admin Dashboard.

Build the entire project completely with working frontend interactions and mock data.

Do not stop after creating only the homepage. Complete all customer-facing pages, the ecommerce experience, and the admin dashboard.

**Brand Credit: Designed and development by SOSynch Ai Tech.**

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f2ed3e55-52c4-45e6-8e93-26cff5864642).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
