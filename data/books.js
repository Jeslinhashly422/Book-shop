// Simple shop configuration & catalog for Grace & Page Christian Bookshop

window.SHOP_CONFIG = {
  name: "Grace & Page",
  subtitle: "Christian Books, Verse Boards & Gifts",
  phone: "(555) 248-7390",
  email: "hello@graceandpagebooks.com",
  address: "412 Olive Branch Lane, Suite B, Maplewood",
  hours: [
    { days: "Mon – Fri", time: "9:30 AM – 6:30 PM" },
    { days: "Saturday", time: "10:00 AM – 5:00 PM" },
    { days: "Sunday", time: "Closed (Worship)" }
  ]
};

window.SHOP_CATEGORIES = [
  { id: "all", label: "All Items" },
  { id: "books", label: "Books & Bibles" },
  { id: "boards", label: "Verse Boards" },
  { id: "keychains", label: "Keychains" }
];

window.SHOP_ITEMS = [
  {
    id: "esv-study-bible",
    itemType: "book",
    category: "books",
    title: "ESV Study Bible",
    subtitle: "Crossway • TruTone Leather",
    price: 49.99,
    imprintable: true,
    imprintLabel: "Optional Name Imprinting",
    coverTheme: { bg: "#2E4A3E", accent: "#D4B475", text: "#FAF6EE" },
    description: "Heirloom Study Bible with 20,000+ study notes, maps, and articles for personal and church study."
  },
  {
    id: "niv-journaling-bible",
    itemType: "book",
    category: "books",
    title: "NIV Journaling Bible",
    subtitle: "Zondervan • Cloth Hardcover",
    price: 39.50,
    imprintable: true,
    imprintLabel: "Optional Name Imprinting",
    coverTheme: { bg: "#8A4F38", accent: "#E9D7B9", text: "#FFFDF9" },
    description: "Wide lined margins on thick cream paper for sermon notes, prayers, and reflections."
  },
  {
    id: "morning-and-evening",
    itemType: "book",
    category: "books",
    title: "Morning & Evening Devotional",
    subtitle: "Charles H. Spurgeon • Hardcover",
    price: 24.99,
    imprintable: false,
    coverTheme: { bg: "#495848", accent: "#E3C78A", text: "#FCF9F2" },
    description: "Classic daily meditations for every morning and evening of the year."
  },
  {
    id: "mere-christianity",
    itemType: "book",
    category: "books",
    title: "Mere Christianity",
    subtitle: "C. S. Lewis • Paperback",
    price: 16.99,
    imprintable: false,
    coverTheme: { bg: "#1E3A5F", accent: "#E6C78B", text: "#FFFFFF" },
    description: "C. S. Lewis’s clear, timeless introduction to the core beliefs of the Christian faith."
  },
  {
    id: "jesus-storybook-bible",
    itemType: "book",
    category: "books",
    title: "The Jesus Storybook Bible",
    subtitle: "Sally Lloyd-Jones • Ages 4–10",
    price: 19.99,
    imprintable: true,
    imprintLabel: "Optional Child’s Name Imprinting",
    coverTheme: { bg: "#2E5B75", accent: "#F2C97D", text: "#FFFFFF" },
    description: "Illustrated Bible stories showing how every story whispers Jesus’ name."
  },
  {
    id: "linen-prayer-journal",
    itemType: "book",
    category: "books",
    title: "Linen Prayer Journal",
    subtitle: "Grace & Page • 240 Pages",
    price: 22.00,
    imprintable: true,
    imprintLabel: "Optional Name Imprinting",
    coverTheme: { bg: "#7E8C7A", accent: "#F5E9CE", text: "#FFFFFF" },
    description: "Fountain-pen friendly prayer and sermon journal in sage linen."
  },
  {
    id: "joshua-24-oak-board",
    itemType: "board",
    category: "boards",
    title: "“As For Me & My House” Board",
    subtitle: "Solid Oak Wall Plaque (16\" × 12\")",
    verseQuote: "As for me and my house, we will serve the Lord.",
    verseRef: "Joshua 24:15",
    price: 34.00,
    imprintable: true,
    imprintLabel: "Optional Family Name Engraving",
    coverTheme: { bg: "#FAF4E8", accent: "#5E432C", text: "#2A211B", frame: "#7C5836" },
    description: "Hand-finished solid white oak Scripture board ready to hang in your entryway or living room."
  },
  {
    id: "numbers-6-framed-board",
    itemType: "board",
    category: "boards",
    title: "“The Lord Bless You” Board",
    subtitle: "Framed Linen Plaque (12\" × 16\")",
    verseQuote: "The Lord bless you and keep you.",
    verseRef: "Numbers 6:24",
    price: 38.50,
    imprintable: false,
    coverTheme: { bg: "#F4EFE4", accent: "#2E4A3E", text: "#231F1B", frame: "#4A3525" },
    description: "Textured linen Scripture board framed in walnut wood—a warm gift for homes and nurseries."
  },
  {
    id: "psalm-23-cedar-board",
    itemType: "board",
    category: "boards",
    title: "“The Lord Is My Shepherd” Board",
    subtitle: "Cedar Wood Plaque (10\" × 14\")",
    verseQuote: "The Lord is my shepherd; I shall not want.",
    verseRef: "Psalm 23:1",
    price: 29.00,
    imprintable: false,
    coverTheme: { bg: "#2E4A3E", accent: "#E7C886", text: "#FAF6EE", frame: "#8B5E3C" },
    description: "Forest green cedar plaque with gold lettering and wall hook or tabletop stand."
  },
  {
    id: "be-still-leather-keychain",
    itemType: "keychain",
    category: "keychains",
    title: "“Be Still” Leather Keychain",
    subtitle: "Full-Grain Leather & Brass",
    verseQuote: "Be still, and know that I am God.",
    verseRef: "Psalm 46:10",
    price: 11.00,
    imprintable: true,
    imprintLabel: "Optional Initials Stamp",
    coverTheme: { bg: "#7B4B2A", accent: "#F2D399", text: "#FFF7EA" },
    description: "Vegetable-tanned cognac leather key fob stamped with Psalm 46:10 on an antique brass ring."
  },
  {
    id: "mustard-seed-keychain",
    itemType: "keychain",
    category: "keychains",
    title: "Mustard Seed Faith Keychain",
    subtitle: "Brushed Brass & Walnut",
    verseQuote: "Faith as small as a mustard seed.",
    verseRef: "Matthew 17:20",
    price: 9.50,
    imprintable: false,
    coverTheme: { bg: "#B68D40", accent: "#231F1B", text: "#1F1912" },
    description: "Walnut and brass keyring with a tiny mustard-seed charm and cross tag."
  },
  {
    id: "phil-413-keychain",
    itemType: "keychain",
    category: "keychains",
    title: "“Strength in Christ” Keychain",
    subtitle: "Forest Enamel & Gold",
    verseQuote: "I can do all things through Christ.",
    verseRef: "Philippians 4:13",
    price: 10.50,
    imprintable: false,
    coverTheme: { bg: "#2E4A3E", accent: "#E8CFA0", text: "#FAF6EE" },
    description: "Hard-enamel keychain with keyring and bag clasp for daily encouragement."
  }
];
