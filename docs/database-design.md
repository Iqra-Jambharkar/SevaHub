# SevaHub - Database Design

## User Model

### Fields

* name
* email
* password
* role
* createdAt

### Role Values

* customer
* provider

---

## Provider Model

### Fields

* userId
* profession
* city
* experience
* description
* phoneNumber
* profileImage
* isProfileComplete

### Notes

* Each provider belongs to one user.
* A provider can have only one profession in MVP.
* Profile must be complete before appearing in search results.

---

## Booking Model

### Fields

* customerId
* providerId
* bookingDate
* bookingTime
* problemDescription
* providerMessage
* status
* createdAt

### Status Values

* Pending
* Accepted
* Awaiting Confirmation
* Completed
* Cancelled

### Notes

* Customer can edit booking while status is Pending.
* Customer can cancel Pending or Accepted bookings.
* Provider can accept or reject bookings.
* Customer must confirm service completion.

---

## Review Model

### Fields

* customerId
* providerId
* bookingId
* rating
* comment
* providerReply
* createdAt

### Notes

* One review per completed booking.
* Reviews are allowed only after booking completion.
* Providers can reply to reviews.
* Providers cannot delete reviews.

---

## Relationships

User
↓
Provider

Customer(User)
↓
Booking
↓
Provider

Booking
↓
Review


---

## Authentication

JWT Authentication
↓
httpOnly Cookies

POST /bookings
POST /reviews
GET /customer/dashboard
GET /provider/dashboard