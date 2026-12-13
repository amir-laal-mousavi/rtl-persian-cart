# rtl-persian-cart

Headless RTL Persian shopping cart for React and Next.js. Prices in Toman. No backend, no auth, no server secrets.

## Install

```bash
npm install rtl-persian-cart zustand clsx tailwind-merge lucide-react
```

Peer dependencies: `react` >=18, `react-dom` >=18.

## Usage

```tsx
"use client"

import { CartProvider, useCart, CartDrawer } from "rtl-persian-cart"

export default function Page() {
  const [open, setOpen] = React.useState(false)

  return (
    <CartProvider>
      <button onClick={() => setOpen(true)}>سبد خرید</button>

      <CartDrawer
        open={open}
        onOpenChange={setOpen}
        onCheckout={(items) => {
          console.log("checkout:", items)
        }}
      />
    </CartProvider>
  )
}
```

## API

### `CartProvider`

Wraps the Zustand store. Provide it once at the top of your cart UI tree.

### `useCart()`

Returns the store state and actions:
- `items` — cart line items
- `addItem(item)` — add or merge a product
- `removeItem(id)` — remove a product
- `updateQuantity(id, qty)` — change quantity
- `clearCart()` — empty the cart
- `getTotalItems()` — total count
- `getTotalPrice()` — total in Toman

### `CartDrawer`

Slide-out drawer from the right (RTL). Props:
- `open` (boolean)
- `onOpenChange` (boolean) => void
- `onCheckout` (items) => void | Promise<void> — optional, called when user taps checkout
- `className` — optional Tailwind classes

## Features

- Right-to-left layout (`dir="rtl"`)
- Persian numerals and Toman formatting (`Intl.NumberFormat("fa-IR")`)
- Quantity `+` / `-` controls with max-stock handling
- Delete item button
- Mobile-friendly drawer panel
- No backend, no database, no authentication

## License

MIT
