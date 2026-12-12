export interface PolicyDoc {
  title: string;
  kicker: string;
  description: string;
  updated: string;
  sections: Array<{ id: string; title: string; body: string[]; list?: string[] }>;
}

export const policies: Record<string, PolicyDoc> = {
  "shipping-policy": {
    title: "Shipping policy",
    kicker: "Help · Policies",
    description: "How VÉNTRA orders leave the studio, what they cost and when they arrive.",
    updated: "December 2026",
    sections: [
      {
        id: "processing",
        title: "Processing times",
        body: [
          "Each vendor packs and dispatches their own pieces. Most studios ship within 1–2 business days; made-to-order pieces can take 5–10. The product page always shows the vendor's current estimate.",
          "An order may arrive in several parcels because one checkout can contain items from several vendors. You get a separate tracking number for each shipment, and each vendor suborder has its own status in your account.",
        ],
      },
      {
        id: "rates",
        title: "Rates",
        body: ["Shipping is calculated per vendor at checkout. Standard tracked delivery is Rs 3,336, and complimentary on vendor subtotals over Rs 41,700. Express options appear when the vendor offers them."],
        list: [
          "Lahore · 1–2 business days · Rs 2,224",
          "Karachi · 2–3 business days · Rs 3,336",
          "Islamabad · 2–3 business days · Rs 3,336",
          "Rest of Pakistan · 3–5 business days · Rs 4,170",
          "International · 7–12 business days · Rs 8,896",
        ],
      },
      {
        id: "duties",
        title: "Duties and taxes",
        body: ["Taxes are calculated at checkout. International orders may attract import duties set by your country; these are the customer's responsibility unless the checkout explicitly includes them (DDP)."],
      },
      {
        id: "tracking",
        title: "Tracking",
        body: ["Every shipment is tracked. The number appears in Account → Orders → Track, and in the vendor suborder card. Carriers can take 24 hours to show the first scan."],
      },
      {
        id: "lost",
        title: "Delayed, lost or damaged",
        body: ["If a parcel has not moved for seven days, contact support with the order number. If it arrives damaged, photograph the packaging and the piece before discarding anything; vendors replace damaged pieces and the marketplace mediates if there is a disagreement."],
      },
      {
        id: "cutoff",
        title: "Holiday cut-off",
        body: ["For delivery before December 25, 2026, orders should be placed by December 18. Vendors in the EU have a slightly later cut-off; the checkout shows the live estimate."],
      },
    ],
  },

  "return-policy": {
    title: "Return policy",
    kicker: "Help · Policies",
    description: "Thirty days, per vendor, with a human on the other side.",
    updated: "December 2026",
    sections: [
      {
        id: "window",
        title: "The 30-day window",
        body: ["You have 30 days from delivery to return most pieces. The window starts when the parcel is marked delivered, not when it ships."],
      },
      {
        id: "condition",
        title: "Condition",
        body: ["Pieces must be unworn, unwashed and in the original packaging, with any tags attached. Try things on, live with them for a day, but do not take them out into the world."],
      },
      {
        id: "per-vendor",
        title: "Returns are per vendor",
        body: ["Because vendors fulfil their own orders, a return goes to one vendor suborder at a time. Start from Account → Orders → the order → Return, and the right label is generated for the right studio."],
      },
      {
        id: "exclusions",
        title: "What cannot be returned",
        body: ["Some things are final sale for good reasons."],
        list: [
          "Made-to-order or personalised pieces",
          "Engraved jewellery",
          "Pierced earrings, opened beauty products and fragrance, for hygiene",
          "Gift cards",
          "Items marked final sale at checkout",
          "Underwear and swimwear without the hygiene seal",
        ],
      },
      {
        id: "refunds",
        title: "Refunds",
        body: ["After the vendor inspects the piece, the refund goes to the original payment method in 3–5 business days. Original shipping is refunded only when the item was damaged or incorrect. Store credit is available immediately if you prefer."],
      },
      {
        id: "damaged",
        title: "Damaged or wrong",
        body: ["If the piece is damaged or not what you ordered, the vendor covers return shipping and the marketplace steps in if the response is slow. Photograph it first, then contact support."],
      },
    ],
  },

  "privacy": {
    title: "Privacy policy",
    kicker: "Help · Legal",
    description: "What VÉNTRA collects, why, and what you can do about it.",
    updated: "December 2026",
    sections: [
      {
        id: "collect",
        title: "What we collect",
        body: ["Account details (name, email, phone, addresses), order and payment metadata, browsing activity on the marketplace, messages you send to vendors or support, and the device data any website needs to load."],
        list: [
          "Identity: name, email, phone, password hash",
          "Commerce: bag, wishlist, orders, addresses, returns",
          "Support: tickets, messages, attachments",
          "Technical: IP address, browser, pages visited, cookie consent",
        ],
      },
      {
        id: "use",
        title: "How we use it",
        body: ["To run your account and orders, to show vendors what they need to fulfil a purchase, to answer support requests, to prevent fraud, and, with consent, to send editorial email."],
      },
      {
        id: "share",
        title: "Who sees it",
        body: ["The vendors you buy from see the details necessary to fulfil and support that order. Payment providers, shipping carriers and infrastructure processors see only what their job needs. We never sell personal data."],
      },
      {
        id: "cookies",
        title: "Cookies and local storage",
        body: ["Essential storage keeps your bag, wishlist, theme and session working. Analytics cookies are optional and can be turned off in Account → Settings. This demo stores its state in your browser's local storage only."],
      },
      {
        id: "rights",
        title: "Your rights",
        body: ["Depending on where you live (GDPR, CCPA and others), you can request a copy, correction, deletion, or portability of your data, and object to certain processing. Account → Settings has a data export in the demo; in production, privacy@ventra.example.com handles requests within 30 days."],
      },
      {
        id: "retention",
        title: "Retention",
        body: ["Order records are kept as long as tax law requires. Support tickets for two years. Marketing preferences until you change them. Analytics for thirteen months, aggregated after that."],
      },
      {
        id: "security",
        title: "Security",
        body: ["Encryption in transit, hashed passwords, least-privilege access and audited administrative actions. No system is perfectly secure; if a breach affects you, we would tell you promptly and plainly."],
      },
    ],
  },

  "terms": {
    title: "Terms & conditions",
    kicker: "Help · Legal",
    description: "The agreement between you, the vendors and VÉNTRA.",
    updated: "December 2026",
    sections: [
      {
        id: "marketplace",
        title: "VÉNTRA is a marketplace",
        body: ["VÉNTRA connects customers with independent vendors. The vendor is the seller of record for their suborder, responsible for the product, its description, fulfilment and returns. VÉNTRA provides the platform, the checkout and the dispute process."],
      },
      {
        id: "accounts",
        title: "Accounts",
        body: ["You must be 18 or have permission. Keep your password private, tell us if something looks wrong, and use accurate details. You can close your account at any time; orders in progress still need to complete."],
      },
      {
        id: "pricing",
        title: "Pricing & payments",
        body: ["Prices are set by vendors and shown in PKR with applicable tax at checkout. A payment is authorised when you place an order and captured when the vendor accepts it. If an item is mispriced, the vendor may cancel and refund in full."],
      },
      {
        id: "returns",
        title: "Returns & disputes",
        body: ["The return policy is part of these terms. If you and a vendor cannot agree, VÉNTRA support reviews the evidence and can issue a refund on the vendor's behalf. Chargebacks should be a last resort; talk to us first."],
      },
      {
        id: "ip",
        title: "Intellectual property",
        body: ["The VÉNTRA name, design and code belong to VÉNTRA. Vendor product photography and brand assets belong to the makers and are used with permission. You may not scrape, copy or resell the catalogue."],
      },
      {
        id: "prohibited",
        title: "Prohibited conduct",
        body: ["No counterfeit goods, harassment, fraud, scraping, review manipulation, or attempts to take payment off-platform. Vendors may not misrepresent where or how something was made."],
      },
      {
        id: "liability",
        title: "Liability",
        body: ["To the extent the law allows, VÉNTRA's liability is limited to the value of the order in question. Nothing here limits rights you have as a consumer under mandatory law."],
      },
      {
        id: "changes",
        title: "Changes",
        body: ["These terms may change with 30 days' notice for material changes. Continued use means acceptance; if you disagree, you can close your account."],
      },
    ],
  },

  "seller-guidelines": {
    title: "Seller guidelines",
    kicker: "Help · Vendors",
    description: "The standard behind the storefront: what we expect from every vendor.",
    updated: "December 2026",
    sections: [
      {
        id: "eligibility",
        title: "Eligibility",
        body: ["You need a registered business (or a documented sole-trading status), a bank account in the business name, the right to sell what you make, and the ability to answer your own customers. We verify identity and company documents before approval."],
      },
      {
        id: "products",
        title: "Products & listings",
        body: ["Describe the piece honestly: materials, origin, dimensions, care, and whether it is handmade or made in small runs. Photograph the actual product. No undisclosed dropshipping, no counterfeit goods, no misleading 'sustainable' claims without evidence."],
      },
      {
        id: "fulfilment",
        title: "Fulfilment",
        body: ["Dispatch within two business days unless the listing states otherwise. Add tracking. Pack without unnecessary plastic. If something goes wrong, tell the customer before they have to ask."],
      },
      {
        id: "service",
        title: "Customer service",
        body: ["Respond to messages within 48 hours on business days. Handle returns within 30 days. A slow or silent vendor loses their badge, then their store."],
      },
      {
        id: "prohibited",
        title: "Prohibited items",
        body: ["Weapons, hazardous materials, counterfeit goods, animal products from protected species, stolen property, and anything that requires a licence you do not hold. The full list is in the vendor agreement."],
      },
      {
        id: "fees",
        title: "Fees & payouts",
        body: ["Commission ranges from 8% to 15% depending on category (the published rate card is in the vendor portal). Payouts run twice a month after a 30-day reserve on new vendors. No listing fee, no subscription."],
      },
      {
        id: "enforcement",
        title: "Enforcement",
        body: ["Problems are handled in stages: a conversation, a written plan, a temporary suspension, removal. Fraud and counterfeits skip straight to removal. You can appeal to the marketplace team, and a different person reviews the appeal."],
      },
    ],
  },
};

export const policySlugs = Object.keys(policies);
