# Stock Management System

A local stock management system built with NestJS, Prisma, and SQLite.

## Features

- **Products Management**: Full CRUD operations for products
- **Database**: SQLite with Prisma ORM
- **Validation**: Class-validator for request validation
- **API**: RESTful API with global `/api` prefix
- **Health Check**: `/api/health` endpoint for monitoring

## Project Structure

```
src/
├── products/
│   ├── dto/
│   │   ├── create-product.dto.ts
│   │   └── update-product.dto.ts
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── prisma/
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── app.controller.ts
├── app.module.ts
└── main.ts
```

## Database Schema

The Product model includes:

- `id`: Auto-incrementing primary key
- `name`: Product name (string)
- `price`: Product price (float)
- `quantity`: Stock quantity (integer)
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

## API Endpoints

### Health Check

- `GET /api/health` - Returns system status, uptime, and version

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run database migrations**:

   ```bash
   npx prisma migrate dev
   ```

3. **Start the development server**:

   ```bash
   npm run start:dev
   ```

4. **Access the API**:
   - Health check: `http://localhost:3000/api/health`
   - Products: `http://localhost:3000/api/products`

## Example Usage

### Create a Product

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "price": 999.99,
    "quantity": 10
  }'
```

### Get All Products

```bash
curl http://localhost:3000/api/products
```

### Update a Product

```bash
curl -X PATCH http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 15
  }'
```

### Delete a Product

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Validation

The API includes comprehensive validation:

- Product name must be non-empty string
- Price must be positive number
- Quantity must be positive number
- All fields are required for creation
- Partial updates are supported for updates

## Technologies Used

- **NestJS**: Node.js framework
- **Prisma**: Database ORM
- **SQLite**: Local database
- **class-validator**: Request validation
- **TypeScript**: Type safety
