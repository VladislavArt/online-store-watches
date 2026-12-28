import {
  boolean,
  doublePrecision,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp
} from 'drizzle-orm/pg-core'

export const caseShapeEnum = pgEnum('case_shape', [
  'round',
  'square',
  'rectangular',
  'octagonal'
])

export const watchColorEnum = pgEnum('watch_color', [
  'black',
  'blue',
  'silver',
  'gold',
  'green',
  'grey'
])

export const paymentMethodEnum = pgEnum('payment_method', ['card', 'cash'])

export const brands = pgTable('brands', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique()
})

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  price: doublePrecision('price').notNull(),
  brandId: integer('brand_id')
    .notNull()
    .references(() => brands.id, { onDelete: 'cascade' }),
  waterResistance: boolean('water_resistance').notNull().default(false),
  caseShape: caseShapeEnum('case_shape').notNull(),
  color: watchColorEnum('color').notNull(),
  image: text('image').notNull()
})

export const orders = pgTable('orders', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  city: text('city').notNull(),
  address: text('address').notNull(),
  paymentMethod: paymentMethodEnum('payment_method').notNull(),
  comment: text('comment'),
  totalAmount: doublePrecision('total_amount').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull()
})

export const orderItems = pgTable('order_items', {
  id: serial('id').primaryKey(),
  orderId: integer('order_id')
    .notNull()
    .references(() => orders.id, { onDelete: 'cascade' }),
  productId: integer('product_id')
    .notNull()
    .references(() => products.id),
  title: text('title').notNull(),
  price: doublePrecision('price').notNull(),
  quantity: integer('quantity').notNull()
})
