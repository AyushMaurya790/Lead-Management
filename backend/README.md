# Product Management API

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running locally on port 27017

3. Start the server:
```bash
npm run dev
```

The API will run on http://localhost:5000

## API Endpoints

### Products
- `POST /api/products` - Create a new product
- `GET /api/products` - Get all products (with search & filters)
- `GET /api/products/:id` - Get a single product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product

### Query Parameters for GET /api/products
- `search` - Text search in name and description
- `category` - Filter by category
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `stockStatus` - Filter by stock (inStock/outOfStock)

### Example Requests

Create Product:
```json
POST /api/products
{
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 999.99,
  "category": "Electronics",
  "stock": 10,
  "imageUrl": "https://example.com/laptop.jpg"
}
```

Search Products:
```
GET /api/products?search=laptop&category=Electronics&minPrice=500
```
