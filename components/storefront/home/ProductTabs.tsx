"use client";

import { useState } from "react";
import { newArrivals, products } from "@/data";
import { Slider } from "@/components/ui/Slider";
import { ProductCard } from "@/components/products/ProductCard";
import styles from "./ProductTabs.module.css";

const tabs = [
  { id: "new", label: "New in", products: newArrivals },
  { id: "women", label: "Women", products: products.filter((product) => product.categoryIds.includes("cat_women")) },
  { id: "home", label: "Home & living", products: products.filter((product) => product.categoryIds.includes("cat_home")) },
  { id: "beauty", label: "Beauty & care", products: products.filter((product) => product.categoryIds.includes("cat_beauty")) },
];

export function ProductTabs() {
  const [active, setActive] = useState("new");
  const group = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <div>
      <div className={styles.head}>
        <div>
          <span className={styles.index}>03 / The shelves</span>
          <h2 className={styles.title}>Picked from the shelves</h2>
        </div>
        <div className={styles.tabs} role="tablist" aria-label="Product groups">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`shelf-tab-${tab.id}`}
              aria-selected={active === tab.id}
              aria-controls="shelf-panel"
              className={`${styles.tab} ${active === tab.id ? styles.tabActive : ""}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
              <span>{tab.products.length}</span>
            </button>
          ))}
        </div>
      </div>

      <div id="shelf-panel" role="tabpanel" aria-labelledby={`shelf-tab-${group.id}`} key={group.id}>
        <Slider variant="product" label={`${group.label} products`}>
          {group.products.slice(0, 8).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </Slider>
      </div>
    </div>
  );
}
