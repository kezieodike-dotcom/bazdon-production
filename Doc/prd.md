# BAZDON PRODUCTIONS – Exact System Flow

## 1. High-Level System Architecture Flow

```
User (Browser)
   ↓
Frontend Website (Web App)
   ↓
Backend API Server
   ↓
Database (Orders, Users, Payments, Files)
   ↓
External Services
   ├─ Payment Gateway (Paystack / Flutterwave)
   ├─ Email / SMS Service
   └─ Delivery / Logistics (Manual or API-based)
```

---

## 2. Customer Journey System Flow (Step-by-Step)

### STEP 1: Website Entry

**Actor:** Visitor / Customer
**System Action:**

* User accesses `bazdonproductions.com`
* Frontend loads:

  * Services
  * Pricing ranges
  * CTA buttons

**Backend:**

* Fetch services list
* Fetch featured products
* Fetch testimonials

---

### STEP 2: Service Selection

**Actor:** Customer
**Action:**

* Clicks on a service (e.g. *Business Card Printing*)

**System Flow:**

```
Frontend → Backend
GET /services/{service_id}
```

**Backend returns:**

* Service details
* Customization options
* Pricing rules

---

### STEP 3: Product Customization

**Actor:** Customer
**Action:**

* Selects:

  * Size
  * Quantity
  * Material
  * Finish
  * Delivery type
* Uploads design OR selects “Request Design Help”

**System Flow:**

```
Frontend calculates price (live)
Frontend → Backend
POST /orders/preview
```

**Backend:**

* Validates inputs
* Applies pricing logic
* Returns final price

---

### STEP 4: User Authentication

**Actor:** Customer

**If NOT logged in:**

* Register or Login

```
POST /auth/register
POST /auth/login
```

**Backend:**

* Creates user account
* Issues authentication token
* Stores delivery addresses

---

### STEP 5: Order Creation

**Actor:** Customer
**Action:** Clicks “Place Order”

**System Flow:**

```
Frontend → Backend
POST /orders/create
```

**Backend does:**

* Creates Order ID
* Saves:

  * User ID
  * Service details
  * Customization data
  * Uploaded files
* Sets order status = **PENDING_PAYMENT**

---

### STEP 6: Payment Processing

**Actor:** Customer
**Action:** Pays via gateway

**System Flow:**

```
Frontend → Payment Gateway
Payment Gateway → Backend (Webhook)
```

**Backend:**

* Verifies payment
* Updates order status = **PAYMENT_CONFIRMED**
* Generates invoice
* Sends email/SMS confirmation

---

## 3. Internal Production System Flow

### STEP 7: Production Queue

**Actor:** Admin / Production Staff

**Backend automatically:**

* Pushes paid order to production queue

**Order Status Flow:**

```
PAYMENT_CONFIRMED
→ IN_PRODUCTION
→ QUALITY_CHECK
```

**Admin Dashboard Actions:**

* Assign order to staff
* Upload proof (if required)
* Request customer approval (optional)

---

### STEP 8: Customer Proof Approval (Optional)

**Actor:** Customer

```
Frontend → Backend
POST /orders/{id}/approve
```

**Backend:**

* Records approval
* Moves order forward

---

## 4. Delivery System Flow

### STEP 9: Delivery Assignment

**Actor:** Admin / Logistics

**Backend Actions:**

* Assign delivery method:

  * In-house delivery
  * Courier service
* Generate tracking reference

**Order Status:**

```
OUT_FOR_DELIVERY
```

---

### STEP 10: Order Tracking (Customer View)

**Actor:** Customer

**System Flow:**

```
Frontend → Backend
GET /orders/{id}/tracking
```

**Tracking Stages Visible:**

* Order Placed
* Payment Confirmed
* In Production
* Quality Check
* Out for Delivery
* Delivered

---

### STEP 11: Order Completion

**Actor:** Admin / System

**Final Status:**

```
DELIVERED
```

**Backend:**

* Locks order
* Stores completion time
* Requests customer feedback

---

## 5. Admin System Flow (Backend)

### Admin Login

```
POST /admin/login
```

### Core Admin Actions

* Manage services & pricing
* Manage orders
* Update order status
* Verify payments
* Assign delivery
* Manage customers

---

## 6. Data Flow Breakdown (Critical Tables)

### Core Database Tables

* Users
* Orders
* Order_Items
* Services
* Payments
* Uploads (Design files)
* Delivery
* Admins

---

## 7. Order Status State Machine (Exact)

```
DRAFT
→ PENDING_PAYMENT
→ PAYMENT_CONFIRMED
→ IN_PRODUCTION
→ QUALITY_CHECK
→ OUT_FOR_DELIVERY
→ DELIVERED
```

*(Optional paths: CANCELLED, REFUNDED)*

---

## 8. Error & Exception Handling Flow

### Payment Failure

* Order remains `PENDING_PAYMENT`
* Retry payment allowed

### File Upload Failure

* User prompted to re-upload
* Order not submitted

### Delivery Delay

* Admin updates status
* Automatic customer notification

---

## 9. Notification Flow

### Automated Notifications

* Email + SMS on:

  * Payment confirmation
  * Production start
  * Delivery dispatched
  * Delivery completed

---

## 10. Security & Control Flow

* SSL encryption
* Token-based authentication
* Role-based access:

  * Customer
  * Admin
  * Production staff

---

## 11. Why This Flow Works

✔ Scalable
✔ Transparent for customers
✔ Efficient for production
✔ Minimal manual follow-up
✔ Ready for automation later