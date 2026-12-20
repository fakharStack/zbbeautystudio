import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Photo } from "@/components/Photo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SectionHeading, ViewAllLink } from "@/components/home/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { productCategories, products, type ProductCategory } from "@/data/products";
import { buildOrderMessage, formatPkr, orderTotal, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Filter = "All" | ProductCategory;
const filters: Filter[] = ["All", ...productCategories];

export function ProductsPreview() {
  const [filter, setFilter] = useState<Filter>("All");
  const [order, setOrder] = useState<Record<string, number>>({});
  const [listOpen, setListOpen] = useState(false);

  const visible = filter === "All" ? products : products.filter((p) => p.category === filter);

  const lines = useMemo(
    () =>
      products
        .filter((p) => (order[p.id] ?? 0) > 0)
        .map((p) => ({
          id: p.id,
          name: `${p.name} (${p.form})`,
          price: p.price,
          quantity: order[p.id] ?? 0,
        })),
    [order],
  );
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);
  const total = orderTotal(lines);

  const change = (id: string, delta: number) =>
    setOrder((prev) => {
      const next = { ...prev };
      const quantity = (prev[id] ?? 0) + delta;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });

  return (
    <section id="products" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Products" title="Skincare & health products">
          <p>
            A small range we keep at the studio. Add what you need to your order list and send it to
            us on WhatsApp.
          </p>
        </SectionHeading>
        <Button
          variant="outline"
          className="h-12 self-start border-espresso/40 bg-transparent px-5 text-base md:self-auto"
          onClick={() => setListOpen(true)}
        >
          <ShoppingBag />
          Order list
          <span
            data-testid="order-count"
            className="ml-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-medium text-primary-foreground"
          >
            {itemCount}
          </span>
        </Button>
      </div>

      <div
        role="group"
        aria-label="Filter products by category"
        className="mt-9 flex flex-wrap gap-2"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "h-10 cursor-pointer rounded-full border px-4 text-sm transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
              filter === f
                ? "border-espresso bg-espresso text-ivory"
                : "border-border bg-transparent text-foreground/80 hover:border-espresso/50",
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 rounded-md border border-dashed border-input px-5 py-10 text-center text-muted-foreground">
          More products in this category will be listed here soon. Ask us on WhatsApp for what is in
          stock today.
        </p>
      ) : (
        <ul className="mt-8 grid gap-x-12 border-t border-border md:grid-cols-2">
          {visible.map((p) => {
            const quantity = order[p.id] ?? 0;
            return (
              <li
                key={p.id}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 border-b border-border py-5"
              >
                {p.image ? (
                  <Photo
                    src={p.image}
                    alt={`${p.name} pack`}
                    width={160}
                    height={160}
                    className="h-20 w-20 shrink-0 rounded-md"
                  />
                ) : (
                  <ImagePlaceholder
                    compact
                    label={`${p.name} photo coming soon`}
                    className="h-20 w-20 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="text-xl">
                    {p.name}{" "}
                    <span className="font-sans text-sm text-muted-foreground">({p.form})</span>
                  </h3>
                  <p className="text-sm text-foreground/80">{p.use}</p>
                  <p className="mt-1 font-medium">{formatPkr(p.price)}</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Button
                    size="icon-lg"
                    variant="outline"
                    className="h-11 w-11 rounded-full border-espresso/40 bg-transparent"
                    aria-label={`Add ${p.name} to order list`}
                    onClick={() => change(p.id, 1)}
                  >
                    <Plus />
                  </Button>
                  <span className="h-4 text-xs text-muted-foreground" aria-live="polite">
                    {quantity > 0 ? `${quantity} in list` : ""}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xl space-y-1 text-sm text-muted-foreground">
          <p>Prices may change, please confirm on WhatsApp.</p>
          <p>Please consult a doctor or pharmacist before use.</p>
          <p>Product photos and the full list will be added soon.</p>
        </div>
        <ViewAllLink to="/products">View all products</ViewAllLink>
      </div>

      <Sheet open={listOpen} onOpenChange={setListOpen}>
        <SheetContent side="right" className="flex w-[92vw] max-w-md flex-col bg-background">
          <SheetHeader className="text-left">
            <SheetTitle className="font-serif text-3xl font-normal">Order list</SheetTitle>
            <SheetDescription>
              Check your items, then send the list to the studio on WhatsApp.
            </SheetDescription>
          </SheetHeader>

          {lines.length === 0 ? (
            <p className="mt-8 text-muted-foreground">
              Your list is empty. Tap the plus button next to a product to add it.
            </p>
          ) : (
            <>
              <ul className="mt-4 flex-1 overflow-y-auto border-t border-border">
                {lines.map((line) => (
                  <li
                    key={line.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-4"
                  >
                    <div className="min-w-0">
                      <p className="font-medium">{line.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatPkr(line.price)} each · {formatPkr(line.price * line.quantity)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        size="icon-lg"
                        variant="outline"
                        className="bg-transparent"
                        aria-label={
                          line.quantity === 1
                            ? `Remove ${line.name}`
                            : `Reduce quantity of ${line.name}`
                        }
                        onClick={() => change(line.id, -1)}
                      >
                        {line.quantity === 1 ? <Trash2 /> : <Minus />}
                      </Button>
                      <span className="w-7 text-center font-medium">{line.quantity}</span>
                      <Button
                        size="icon-lg"
                        variant="outline"
                        className="bg-transparent"
                        aria-label={`Increase quantity of ${line.name}`}
                        onClick={() => change(line.id, 1)}
                      >
                        <Plus />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="pt-5">
                <p className="flex items-baseline justify-between">
                  <span className="text-muted-foreground">Total</span>
                  <span data-testid="order-total" className="font-serif text-3xl">
                    {formatPkr(total)}
                  </span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Prices may change, please confirm on WhatsApp.
                </p>
                <Button asChild className="mt-5 h-12 w-full text-base">
                  <a
                    href={whatsappLink(buildOrderMessage(lines))}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon />
                    Send order on WhatsApp
                  </a>
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </section>
  );
}
