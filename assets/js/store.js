
/* محصولات GOLI STUDIO */
(function(){
  const categories={
    nails:{
      label:"دنیای ناخن‌ها",
      items:["ست ناخن اقتصادی","ست ناخن سفارشی","ست ناخن آماده","ابزار های جانبی"]
    },
    gadgets:{
      label:"گجت‌ها و دکوری‌ها",
      items:["اکسسوری ها","دکوری ها","فانتزی ها","میز و تحریر"]
    }
  };

  const demo=[
    // ست ناخن اقتصادی
    {
      id:"nail-001",
      name:"ست ناخن اقتصادی رزگلد",
      group:"nails",
      category:"ست ناخن اقتصادی",
      sku:"GS-001",
      price:180000,
      sale_price:155000,
      stock:15,
      rating:4.8,
      featured:true,
      description:"ست ناخن اقتصادی با ترکیب رنگ صورتی و رزگلد، مناسب استفاده روزمره با طراحی ظریف و جذاب.",
      images:["assets/images/hero-nails.svg"]
    },
    {
      id:"nail-002",
      name:"ست ناخن اقتصادی شکوفه",
      group:"nails",
      category:"ست ناخن اقتصادی",
      sku:"GS-002",
      price:165000,
      sale_price:null,
      stock:12,
      rating:4.7,
      featured:false,
      description:"طراحی لطیف با طرح شکوفه‌های کوچک و رنگ‌های ملایم، انتخابی ساده و دوست‌داشتنی.",
      images:["assets/images/product-default.svg"]
    },

    // ست ناخن سفارشی
    {
      id:"nail-003",
      name:"ست ناخن سفارشی پرنسسی",
      group:"nails",
      category:"ست ناخن سفارشی",
      sku:"GS-003",
      price:420000,
      sale_price:385000,
      stock:6,
      rating:5,
      featured:true,
      description:"ست ناخن دست‌ساز با طراحی پرنسسی، جزئیات ظریف و امکان انتخاب رنگ و طرح دلخواه.",
      images:["assets/images/product-default.svg"]
    },
    {
      id:"nail-004",
      name:"ست ناخن سفارشی آسمانی",
      group:"nails",
      category:"ست ناخن سفارشی",
      sku:"GS-004",
      price:390000,
      sale_price:null,
      stock:5,
      rating:4.9,
      featured:false,
      description:"طراحی اختصاصی با رنگ آبی آسمانی و جزئیات فانتزی، مناسب سلیقه‌های خاص.",
      images:["assets/images/product-default.svg"]
    },

    // ست ناخن آماده
    {
      id:"nail-005",
      name:"ست ناخن آماده صورتی پاپیونی",
      group:"nails",
      category:"ست ناخن آماده",
      sku:"GS-005",
      price:250000,
      sale_price:null,
      stock:10,
      rating:5,
      featured:true,
      description:"یک ست ناخن خوشگل با حال‌وهوای صورتی و پاپیونی؛ مناسب وقت‌هایی که دلت می‌خواد استایلت یه کوچولو خاص‌تر باشه.",
      images:["assets/images/hero-nails.svg","assets/images/product-default.svg"]
    },
    {
      id:"nail-006",
      name:"ست ناخن آماده یاسی",
      group:"nails",
      category:"ست ناخن آماده",
      sku:"GS-006",
      price:275000,
      sale_price:249000,
      stock:9,
      rating:4.8,
      featured:false,
      description:"ست ناخن آماده با رنگ یاسی و طراحی مینیمال، مناسب استایل‌های لطیف و روزمره.",
      images:["assets/images/product-default.svg"]
    },

    // ابزارهای جانبی
    {
      id:"nail-007",
      name:"باکس ابزار مانیکور",
      group:"nails",
      category:"ابزار های جانبی",
      sku:"GS-007",
      price:195000,
      sale_price:175000,
      stock:18,
      rating:4.7,
      featured:false,
      description:"باکس کاربردی شامل ابزارهای پایه برای مرتب‌سازی و مراقبت از ناخن‌ها.",
      images:["assets/images/product-default.svg"]
    },
    {
      id:"nail-008",
      name:"استند نمایش ناخن",
      group:"nails",
      category:"ابزار های جانبی",
      sku:"GS-008",
      price:135000,
      sale_price:null,
      stock:14,
      rating:4.9,
      featured:true,
      description:"استند رومیزی برای نمایش و نگهداری مرتب ست‌های ناخن و نمونه طرح‌ها.",
      images:["assets/images/product-default.svg"]
    },

    // اکسسوری‌ها
    {
      id:"gadget-001",
      name:"گردنبند استیل پروانه",
      group:"gadgets",
      category:"اکسسوری ها",
      sku:"GS-009",
      price:220000,
      sale_price:195000,
      stock:11,
      rating:4.8,
      featured:true,
      description:"گردنبند ظریف با آویز پروانه و طراحی مینیمال، مناسب هدیه دادن.",
      images:["assets/images/product-default.svg"]
    },
    {
      id:"gadget-002",
      name:"کیف هندزفری فانتزی",
      group:"gadgets",
      category:"اکسسوری ها",
      sku:"GS-010",
      price:145000,
      sale_price:null,
      stock:16,
      rating:4.6,
      featured:false,
      description:"کیف کوچک و سبک برای نگهداری هندزفری و وسایل ریز روزمره.",
      images:["assets/images/product-default.svg"]
    },

    // دکوری‌ها
    {
      id:"gadget-003",
      name:"چراغ خواب طرح ماه",
      group:"gadgets",
      category:"دکوری ها",
      sku:"GS-011",
      price:450000,
      sale_price:410000,
      stock:7,
      rating:4.9,
      featured:true,
      description:"چراغ خواب دکوری با طراحی ماه و نور ملایم، مناسب میز کنار تخت و اتاق خواب.",
      images:["assets/images/product-default.svg"]
    },
    {
      id:"gadget-004",
      name:"گلدان سرامیکی مینیاتوری",
      group:"gadgets",
      category:"دکوری ها",
      sku:"GS-012",
      price:185000,
      sale_price:null,
      stock:10,
      rating:4.7,
      featured:false,
      description:"گلدان سرامیکی کوچک با طراحی مینیمال برای زیباسازی میز و قفسه.",
      images:["assets/images/product-default.svg"]
    },

    // فانتزی‌ها
    {
      id:"gadget-005",
      name:"عروسک خرس پاپیونی",
      group:"gadgets",
      category:"فانتزی ها",
      sku:"GS-013",
      price:295000,
      sale_price:265000,
      stock:8,
      rating:5,
      featured:true,
      description:"عروسک خرس کوچولوی نرم با پاپیون صورتی؛ یک انتخاب بامزه برای هدیه.",
      images:["assets/images/product-default.svg"]
    },
    {
      id:"gadget-006",
      name:"آینه جیبی طرح توت‌فرنگی",
      group:"gadgets",
      category:"فانتزی ها",
      sku:"GS-014",
      price:125000,
      sale_price:null,
      stock:20,
      rating:4.8,
      featured:false,
      description:"آینه جیبی جمع‌وجور با طراحی فانتزی توت‌فرنگی و ظاهر جذاب.",
      images:["assets/images/product-default.svg"]
    },

    // میز و تحریر
    {
      id:"gadget-007",
      name:"دفترچه یادداشت پاستلی",
      group:"gadgets",
      category:"میز و تحریر",
      sku:"GS-015",
      price:110000,
      sale_price:95000,
      stock:25,
      rating:4.8,
      featured:false,
      description:"دفترچه یادداشت با جلد پاستلی، مناسب نوشتن برنامه‌ها، خاطرات و یادداشت‌های روزانه.",
      images:["assets/images/product-default.svg"]
    },
    {
      id:"gadget-008",
      name:"جامدادی رومیزی خرسی",
      group:"gadgets",
      category:"میز و تحریر",
      sku:"GS-016",
      price:235000,
      sale_price:null,
      stock:13,
      rating:4.9,
      featured:true,
      description:"جامدادی رومیزی با طراحی خرسی بامزه برای مرتب نگه داشتن خودکارها و لوازم تحریر.",
      images:["assets/images/product-default.svg"]
    }
  ];

  window.NailStore={
    demo,
    categories,
    formatPrice(value){
      return new Intl.NumberFormat("fa-IR").format(Number(value)||0)+" تومان";
    },
    images(product){
      const list=Array.isArray(product.images)?product.images:[];
      return list.length?list:(product.image_url?[product.image_url]:["assets/images/product-default.svg"]);
    },
    image(product){
      return this.images(product)[0];
    }
  };
})();
