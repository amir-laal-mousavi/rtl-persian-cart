"use client"

import { useCallback, useState } from "react"
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react"
import { useCartStore } from "../cart"
import { formatToman } from "../format-toman"
import { cn } from "../ui/cn"
import { Button } from "../ui/button"

interface CartDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCheckout?: (items: CartItem[]) => void | Promise<void>
  className?: string
}

export function CartDrawer({
  open,
  onOpenChange,
  onCheckout,
  className,
}: CartDrawerProps) {
  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
  } = useCartStore()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCheckout = useCallback(async () => {
    if (items.length === 0) return
    setIsSubmitting(true)
    try {
      if (onCheckout) await onCheckout([...items])
    } finally {
      setIsSubmitting(false)
    }
  }, [items, onCheckout])

  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange(false)}
      />
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 w-full max-w-md flex flex-col bg-white text-gray-900 border-l border-gray-200 shadow-2xl",
          className
        )}
        dir="rtl"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h2 className="text-base font-bold">سبد خرید</h2>
          {items.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => clearCart()}>
              <Trash2 className="w-3.5 h-3.5" />
              خالی کردن
            </Button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 divide-y divide-gray-100/50">
          {items.length === 0 ? (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center gap-3 p-6 text-center">
              <ShoppingBag className="h-6 w-6 text-gray-400" />
              <p className="font-bold">سبد خرید خالی است</p>
              <p className="text-sm text-gray-500">محصولات را به سبد اضافه کنید.</p>
            </div>
          ) : (
            items.map((item) => {
              const itemTotal = item.price * item.quantity
              const hasReachedMax = item.maxStock
                ? item.quantity >= item.maxStock
                : false

              return (
                <div
                  key={item.id}
                  className="py-4 flex gap-3 items-center border-b border-gray-100/50 last:border-0"
                >
                  <div className="relative h-16 w-16 shrink-0 rounded-lg border border-gray-200 bg-gray-50 overflow-hidden">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="truncate text-sm font-semibold">
                      {item.name}
                    </h3>
                    {(item.weight || item.packaging) && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.weight && `وزن: ${item.weight}`}
                        {item.weight && item.packaging && " | "}
                        {item.packaging && `بسته: ${item.packaging}`}
                      </p>
                    )}
                    <p className="text-xs font-bold mt-1 flex items-baseline gap-1">
                      <span>{formatToman(item.price)}</span>
                      <span className="text-[10px] font-normal text-gray-500">
                        تومان
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                      title="حذف قلم کالا"
                      aria-label={`حذف ${item.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center rounded border border-gray-200 bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-gray-100 rounded text-gray-800"
                        title="کاهش تعداد"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={hasReachedMax}
                        className={cn(
                          "p-1 rounded transition-colors",
                          hasReachedMax
                            ? "opacity-30 cursor-not-allowed"
                            : "hover:bg-gray-100 text-gray-800"
                        )}
                        title={
                          hasReachedMax
                            ? "حداکثر موجودی"
                            : "افزایش تعداد"
                        }
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-gray-500">
                      مجموع: {formatToman(itemTotal)} تومان
                    </span>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gray-100 bg-gray-50 p-4">
            <div className="flex items-center justify-between text-sm mb-3">
              <span className="text-gray-500">جمع کل:</span>
              <span className="font-bold text-primary">
                {formatToman(getTotalPrice())} تومان
              </span>
            </div>
            <Button
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full h-11 font-bold"
            >
              {isSubmitting ? "در حال تسویه..." : "تسویه نهایی"}
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
