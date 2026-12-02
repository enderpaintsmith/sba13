
# SBA 13 — Product API

## Overview

For this project, I created a RESTful Product API using Node.js, Express, Mongoose, and MongoDB Atlas.

The purpose of this application is to provide a backend for an e-commerce inventory management system. The API allows users to create, retrieve, update, and delete products. It also supports filtering by category and price, sorting, and pagination.

This project helped me better understand how Express communicates with a database through Mongoose, how API routes are structured, and how to handle and validate incoming requests.

## Technologies Used

- JavaScript
- Node.js
- Express
- MongoDB Atlas
- Mongoose
- dotenv
- Postman
- cURL

## Project Structure

```text
sba13/
├── config/
│   └── connection.js
├── models/
│   └── Product.js
├── routes/
│   └── productRoutes.js
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

I separated the application into different files to keep the code organized and easier to understand.

- `connection.js` handles the connection to MongoDB Atlas.
- `Product.js` defines the product schema and model.
- `productRoutes.js` contains the API routes and their functionality.
- `server.js` initializes the Express application, connects to the database, and starts the server.

## Setup

1. Clone the repository:

```bash
git clone https://github.com/enderpaintsmith/sba13.git
cd sba13
```

2. Install the dependencies:

```bash
npm install
```

3. Create a `.env` file with the following variables:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3001
```

4. Start the server:

```bash
npm start
```

Alternatively, start the server in development mode:

```bash
npm run dev
```

The server runs at `http://localhost:3001`.

I used dotenv to access environment variables without placing database credentials directly in the source code. The `.env` file and `node_modules` directory are excluded from Git using `.gitignore`.

## Product Schema

I used Mongoose to define the structure of a product and establish which fields are required, what types of data they accept, and which fields have default values.

The product schema includes:

- `name`: String, required
- `description`: String, required
- `price`: Number, required, greater than zero
- `category`: String, required
- `inStock`: Boolean, defaults to true
- `tags`: Array of strings
- `createdAt`: Date, defaults to the current date and time

I also included a custom validator to prevent products from being created or updated with a price of zero or less.

## API Endpoints

I used Express Router to organize the product routes separately from the main server file.

- `POST /api/products` — Create a product.
- `GET /api/products` — Retrieve all products.
- `GET /api/products/:id` — Retrieve a product by ID.
- `PUT /api/products/:id` — Update a product.
- `DELETE /api/products/:id` — Delete a product.

These routes use Mongoose methods to interact with the products stored in MongoDB.

### Example Product

```json
{
    "name": "Wireless Headphones",
    "description": "Bluetooth headphones with noise cancellation",
    "price": 79.99,
    "category": "Electronics",
    "tags": ["audio", "wireless"]
}
```

When a product is created, MongoDB automatically generates an ID, and Mongoose applies the default values defined in the schema.

## Advanced Querying

The GET products endpoint accepts optional query parameters that allow users to narrow down and organize their results without retrieving every product.

The API supports the following query parameters:

- `category` — Filter by category.
- `minPrice` — Set a minimum price.
- `maxPrice` — Set a maximum price.
- `sortBy` — Sort by `price_asc` or `price_desc`.
- `page` — Page number, defaults to 1.
- `limit` — Products per page, defaults to 10.

I used `req.query` to access these parameters and build a query based on the values provided.

The `$gte` and `$lte` operators are used for price filtering, while Mongoose's `sort()`, `skip()`, and `limit()` methods are used for sorting and pagination.

### Examples

Filter by category:

```text
GET /api/products?category=Electronics
```

Filter by price range:

```text
GET /api/products?minPrice=20&maxPrice=80
```

Sort by price:

```text
GET /api/products?sortBy=price_asc
```

Pagination:

```text
GET /api/products?sortBy=price_asc&page=2&limit=2
```

Combined query:

```text
GET /api/products?category=Electronics&minPrice=20&maxPrice=100&sortBy=price_desc&page=1&limit=1
```

These parameters can be used individually or together in the same request.

## Error Handling

I used try/catch blocks throughout the product routes to handle errors and return appropriate responses.

The API uses the following HTTP status codes:

- `200` — OK
- `201` — Created
- `400` — Bad Request
- `404` — Not Found
- `500` — Internal Server Error

For example, if a product is missing a required field or has an invalid price, the API returns a 400 response with an error message. If a requested product does not exist, the API returns a 404 response.

I also included error handling in the database connection to prevent the server from starting if the connection to MongoDB fails.

## Testing

I tested the API using the Postman extension in VS Code and cURL commands in the terminal.

I created five different sample products with different categories and prices to test the CRUD operations and advanced querying functionality.

### CRUD Operations

- [x] Create products.
- [x] Retrieve all products.
- [x] Retrieve an individual product by ID.
- [x] Update a product's price and stock availability.
- [x] Delete products.
- [x] Verify default schema values.

### Advanced Querying

- [x] Filter by category.
- [x] Filter by minimum and maximum price.
- [x] Combine price filters.
- [x] Sort by ascending and descending price.
- [x] Test pagination across multiple pages.
- [x] Combine filtering, sorting, and pagination.

### Validation and Error Handling

- [x] Missing required fields.
- [x] Negative and zero prices.
- [x] Invalid product IDs.
- [x] Nonexistent products.
- [x] Invalid pagination.
- [x] Invalid product updates.

During testing, I also encountered some issues with requests in Postman. I used cURL to send requests directly to the server and confirm that the API was responding correctly.

All planned functional and validation tests returned the expected results. I also verified that an invalid update did not change the existing product in the database.

## Documentation and References

### Node.js and Express

- [Node.js Modules](https://nodejs.org/api/esm.html)
- [Express Installation](https://expressjs.com/en/starter/installing.html)
- [Express Routing](https://expressjs.com/en/guide/routing.html)
- [Express API Reference](https://expressjs.com/en/5x/api.html)
- [dotenv](https://www.npmjs.com/package/dotenv)

### MongoDB and Mongoose

- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [MongoDB Atlas Connection](https://www.mongodb.com/docs/atlas/connect-to-database-deployment/)
- [Mongoose Connections](https://mongoosejs.com/docs/connections.html)
- [Mongoose Schemas](https://mongoosejs.com/docs/guide.html)
- [Mongoose SchemaTypes](https://mongoosejs.com/docs/schematypes.html)
- [Mongoose Models](https://mongoosejs.com/docs/models.html)
- [Mongoose Validation](https://mongoosejs.com/docs/validation.html)
- [Mongoose Defaults](https://mongoosejs.com/docs/defaults.html)
- [Mongoose Queries](https://mongoosejs.com/docs/queries.html)
- [Mongoose Model API](https://mongoosejs.com/docs/api/model.html)
- [Mongoose Query API](https://mongoosejs.com/docs/api/query.html)
- [Mongoose findOneAndUpdate](https://mongoosejs.com/docs/tutorials/findoneandupdate.html)
- [MongoDB Comparison Operators](https://www.mongodb.com/docs/manual/reference/operator/query-comparison/)

### JavaScript and Testing

- [MDN JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [MDN await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await)
- [MDN try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)
- [MDN Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
- [MDN HTTP Request Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- [MDN HTTP Status Codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- [Postman Documentation](https://learning.postman.com/docs/sending-requests/requests/)
- [cURL Documentation](https://curl.se/docs/)
- [Git Ignore](https://git-scm.com/docs/gitignore)

## Author

Daniel Birnbaum

Per Scholas — Software Engineering

Cohort 2026-RTT-44
