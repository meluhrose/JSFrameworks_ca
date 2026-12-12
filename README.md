# JavaScript FrameWorks: Online Shop

## Overview
Online Shop is a responsive e-commerce application built with Next.js, React, TypeScript and Tailwind CSS for my JavaScript FrameWork course assignment.

The application demonstrates core JavaScript framework concepts, which includes routing, dynamic pages, client and server components, state management, component based architecture and REST API integration.
Users can browse products, search and sort through the catalog, view product details, manage their shopping cart and complete a simulated checkout. 

## Live Website 
[View Online Shop](https://meluhrose.github.io/JSFrameworks_ca/)

## Preview

<img width="650" height="650" alt="image" src="https://github.com/user-attachments/assets/d15d5cbe-219d-4248-84fb-916f23930c67" />
<img width="650" height="750" alt="image" src="https://github.com/user-attachments/assets/731568fb-3a1f-4c80-9baf-2d425de60150" />
<img width="650" height="650" alt="image" src="https://github.com/user-attachments/assets/361058cc-854e-40a2-ac45-505c19bb6f2a" />



## Built With

- Next.js
- React
- TypeScript
- TailwindCSS
- REST API
- Headless UI
- Sonner


## Features

### Product Listing

- Displays products in a responsive grid
- Shows title, image, rating, description, price, and discount price if available
- Discount badge with automatic percentage calculation

### Product Detail Page

- Dynamic route: /products/[id]
- Shows full product information and reviews
- Add product to the shopping cart

### Search and Sorting

- Search by titles and tags
- Sort products by:
    
    - Default
    - Price: Low to High
    - Price: High to Low
    - Rating: High to Low

### Cart Page

- Increase and decrease quantity
- Remove items from the cart
- Displays total cost and item count
- Check out button directs to a successful page

### Contact Page

- Responsive contact form layout
- Input fields for full name, email, subject, and message
- Accessible validation message
- Toast notification when submitted successfully

The contact form simulates submission and is not connected to an email service or backend.

## Portfolio 2 Improvements

As part of the Portfolio 2 assignment, the application has been reviewed and updated based on the feedback given. 

### Contact Page Refactoring

- Re designed the contact form with a cleaner and balanced layout
- Introduced a responsive 2 column layout for larger screends
- Improved input alignment and spacing
- Improved accessibility through autocomplete attributes and more readable validation messages

### Product Image Fallback

- Created a reusable `ProductImage` component
- Implemented fallback handling for missing, broken, or unavailable product images
- Introduced a user friendly placeholder when an image cannot be displayed

### Styling and Project Configuration

- Refactored global CSS using Tailwind CSS cascade layers
- Introduced customer Tailwind theme variables
- Created reusable styles for form inputs, labels, buttons and validation messages
- Simplified project configuration and development scripts

## Installation and Setup

Make sure your have Node.js and npm installed.

### Clone the repository

```bash
git clone https://github.com/meluhrose/JSFrameworks_ca.git
cd JSFrameworks_ca
```

### Install dependencies

```bash
npm install
```


### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

The application is configured for static export, generating production files in the `out` directory.

## Learning Outcomes

This project was created to practice building a modern frontend application using React and Next.js.

Through the project I worked with: 

- React components and state
- TypeScript types and interfaces
- Next.js routing
- REST API interactions
- Form validation
- Cart state management
- TailwindCSS
- Git and GitHub
- Component-based architecture

Revisiting this project helped me understand the importance of writing maintainable code, creating reusable components and improving existing applications without having to rebuild them entirely. 

## Author

**Mila Cacho**

- [Email](mailto:meluhrose@gmail.com)
- [GitHub](https://github.com/meluhrose)
- [Live Project](https://meluhrose.github.io/JSFrameworks_ca/)
