"use client";

import Icon from "@/components/ui/Icon";
import Go from "./Go";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

export function LiveAddBtn({ q = 0, item = null }) {
  const cart = useOptionalStorefrontCart();

  // Static preview mode (/storefront/[theme]/[page])
  if (!cart || !item) {
    return q ? (
      <span className="stp">
        <button type="button" aria-label="Remove"><Icon name="minus" size={15} /></button>
        <span>{q}</span>
        <button type="button" aria-label="Add"><Icon name="plus" size={15} /></button>
      </span>
    ) : (
      <Go as="button" to="modifier-selection" className="addp">
        <Icon name="plus" size={15} />Add
      </Go>
    );
  }

  const key = item._id || item.n;
  const inCart = cart.items.find((x) => (x.lineKey || x._id || x.n) === key);
  const cartKey = inCart?.lineKey || key;

  if (inCart) {
    return (
      <span className="stp" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Remove" onClick={(e) => { e.preventDefault(); e.stopPropagation(); cart.updateQty(cartKey, -1); }}>
          <Icon name="minus" size={15} />
        </button>
        <span>{inCart.qty}</span>
        <button type="button" aria-label="Add" onClick={(e) => { e.preventDefault(); e.stopPropagation(); cart.updateQty(cartKey, 1); }}>
          <Icon name="plus" size={15} />
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      className="addp"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        cart.addItem(item);
      }}
    >
      <Icon name="plus" size={15} />Add
    </button>
  );
}

export function LiveFavBtn({ item, className = "favb", style, iconSize = 16 }) {
  const cart = useOptionalStorefrontCart();
  const key = String(item?._id || item?.n || "");
  const isSaved = Boolean(cart?.favorites?.includes(key));

  return (
    <button
      type="button"
      className={className}
      style={style}
      aria-label={isSaved ? "Remove favorite" : "Save favorite"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        cart?.toggleFavorite?.(item);
      }}
    >
      <Icon name={isSaved ? "heartf" : "heart"} size={iconSize} />
    </button>
  );
}

export function DishCardGo({ item, className = "", style, children }) {
  const cart = useOptionalStorefrontCart();
  const target = item?.n ? `item-details?item=${encodeURIComponent(item.n)}` : "item-details";
  return (
    <Go
      as="div"
      to={target}
      className={className}
      style={style}
      onClick={() => {
        if (item && cart?.setSelectedDish) {
          cart.setSelectedDish(item);
        }
      }}
    >
      {children}
    </Go>
  );
}

export function LiveCartPillCount() {
  const cart = useOptionalStorefrontCart();
  const count = cart ? cart.totalCount : 0;
  return <span className="pill-count">{count}</span>;
}

export function LiveAuthPill() {
  const cart = useOptionalStorefrontCart();
  if (cart?.customer?.user) {
    const first = String(cart.customer.user.name || "Account").split(" ")[0];
    return (
      <Go as="button" to="order-history" className="ll-pill">
        <Icon name="user" size={15} />
        {first}
      </Go>
    );
  }
  return (
    <Go as="button" to="sign-in" className="ll-pill">
      <Icon name="user" size={15} />
      Log in
    </Go>
  );
}
