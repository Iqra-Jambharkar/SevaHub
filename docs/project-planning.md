# SevaHub - Project Planning

## Project Overview

SevaHub is a platform that connects customers with trusted local service providers. Customers can browse providers, view profiles, send booking requests, and leave reviews. Service providers can manage their profiles and booking requests through a dedicated dashboard.

---

## Problem Statement

Finding reliable local service providers is often difficult. Most people depend on word-of-mouth recommendations, while many skilled workers lack an online presence.

SevaHub aims to bridge this gap by providing a platform where customers can easily discover and connect with local professionals.

---

## User Roles

### Customer

* Sign up / Login
* Browse service providers
* Search providers
* View provider profiles
* Send booking requests
* Leave reviews

### Service Provider

* Sign up / Login
* Create and manage profile
* View booking requests
* Accept or reject bookings
* View reviews

### Admin

* Manage users
* Verify service providers
* Monitor platform activity

---

## MVP Features

### Authentication

* User Registration
* User Login
* Logout

### Provider Management

* Create Profile
* Edit Profile
* Upload Profile Image

### Provider Discovery

* View All Providers
* Search Providers

### Booking System

* Create Booking Request
* Accept Booking
* Reject Booking

### Reviews

* Add Rating
* Add Review
* View Reviews

---

## Database Models

### User

* name
* email
* password
* role

### Provider

* userId
* profession
* city
* experience
* description
* profileImage
* isVerified

### Booking

* customerId
* providerId
* bookingDate
* status

### Review

* customerId
* providerId
* rating
* comment

---

## Pages

### Public Pages

* Home
* Login
* Signup
* Providers List
* Provider Details

### Customer Pages

* Dashboard
* My Bookings

### Provider Pages

* Dashboard
* Profile Management
* Booking Requests

### Admin Pages

* Admin Dashboard

---

## Development Roadmap

### Phase 1

* Authentication
* User Roles

### Phase 2

* Provider Profiles

### Phase 3

* Provider Discovery & Search

### Phase 4

* Booking System

### Phase 5

* Reviews & Ratings

### Phase 6

* Admin Dashboard
