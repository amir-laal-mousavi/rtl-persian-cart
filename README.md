# rtl-persian-cart

Headless RTL shopping cart for React and Next.js. Prices formatted in Toman. No backend, no authentication, no database.

## Used in production

Live on [organikan-co.com](https://organikan-co.com), an Iranian organic food shop. Cart drawer open with one item:

![RTL cart drawer on organikan-co.com](https://raw.githubusercontent.com/amir-laal-mousavi/rtl-persian-cart/main/docs/cart-drawer.png)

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

Wraps the Zustand store. Provide it once at the top of your cart UI tree. It holds cart state locally — no network request is made.

### `useCart()`

Returns store state and actions:

| Field | Type | Description |
|---|---|---|
| `items` | `CartItem[]` | Cart line items |
| `addItem(item)` | `(item: CartItem) => void` | Add or merge a product by id |
| `removeItem(id)` | `(id: string) => void` | Remove a product from the cart |
| `updateQuantity(id, qty)` | `(id: string, quantity: number) => void` | Change quantity; removes item at 0 |
| `clearCart()` | `() => void` | Empty the cart |
| `getTotalItems()` | `() => number` | Sum of all item quantities |
| `getTotalPrice()` | `() => number` | Sum of `price × quantity` in Toman |

`CartItem` shape:

```ts
{
  id: string
  name: string
  image?: string
  price: number           // in Toman
  quantity: number
  maxStock?: number
  weight?: string
  packaging?: string
}
```

### `CartDrawer`

RTL slide-out drawer that opens from the right edge.

| Prop | Type | Required | Description |
|---|---|---|---|
| `open` | `boolean` | yes | Controls drawer visibility |
| `onOpenChange` | `(open: boolean) => void` | yes | Called when the drawer should close |
| `onCheckout` | `(items: CartItem[]) => void \| Promise<void>` | no | Called when the user taps checkout |
| `className` | `string` | no | Extra Tailwind classes on the drawer |

## What it does

- Renders the drawer with `dir="rtl"` so Persian text and controls align right-to-left.
- Formats prices with `Intl.NumberFormat("fa-IR")` and appends "تومان".
- Keeps quantity `+` / `-` controls and a delete button for each line item.
- Respects `maxStock` — disables `+` when the limit is reached.
- Renders an empty state when the cart has no items.
- Calls `onCheckout` with the current items when the user confirms.

## What it does not do

- No backend, no database, no Prisma, no server sync.
- No authentication or user accounts.
- No payment processing — `onCheckout` passes items to your own handler.
- No CSS framework beyond Tailwind classes you already use.

## Accessibility

- Delete and quantity buttons carry `aria-label` in Persian.
- Buttons are keyboard-focusable with visible focus rings.
- Colour contrast meets WCAG AA for text on the drawer surface.

## License

MIT
