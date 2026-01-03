import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingCart, Search, Star, Truck, Shield, RotateCcw, Heart, X,
  Settings, Globe, MessageCircle, Eye, ZoomIn, ZoomOut, Clock, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('tops');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchHistory, setSearchHistory] = useState([]);
  const [showSearchHistory, setShowSearchHistory] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [showSettings, setShowSettings] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [language, setLanguage] = useState('es');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({});
  const [viewedProducts, setViewedProducts] = useState({});
  const [viewAllStates, setViewAllStates] = useState({});
  const [zoomedImage, setZoomedImage] = useState(null);

  const settingsRef = useRef(null);
  const searchRef = useRef(null);
  const productsSectionRef = useRef(null);
  const holidaySectionRef = useRef(null);
  const tracksuitsSectionRef = useRef(null);
  const topsSectionRef = useRef(null);
  const pantsSectionRef = useRef(null);
  const shoesSectionRef = useRef(null);
  const accessoriesSectionRef = useRef(null);
  const viralSectionRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target)) {
        setShowSettings(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSearchHistory(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prevent copying
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's')) {
        e.preventDefault();
      }
    };
    const handleContextMenu = (e) => {
      e.preventDefault();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('contextmenu', handleContextMenu);
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
    document.body.style.MozUserSelect = 'none';
    document.body.style.msUserSelect = 'none';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.body.style.userSelect = '';
      document.body.style.webkitUserSelect = '';
      document.body.style.MozUserSelect = '';
      document.body.style.msUserSelect = '';
    };
  }, []);

  const toggleCategoryExpansion = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const toggleViewAll = (categoryId) => {
    setViewAllStates(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const getTranslatedText = (esText, enText) => {
    return language === 'es' ? esText : enText;
  };

  const addToSearchHistory = (searchQuery) => {
    if (searchQuery.trim() === '') return;
    const filteredHistory = searchHistory.filter(item => item !== searchQuery);
    const newHistory = [searchQuery, ...filteredHistory].slice(0, 5);
    setSearchHistory(newHistory);
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchTerm(query);
    if (query.trim() === '') {
      setShowSearchHistory(true);
      setShowSearchResults(false);
    } else {
      setShowSearchHistory(false);
      setShowSearchResults(true);
    }
  };

  const selectSearchHistory = (query) => {
    setSearchTerm(query);
    setShowSearchHistory(false);
    setShowSearchResults(true);
  };

  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  const scrollToSection = (elementRef) => {
    if (elementRef.current) {
      elementRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const products = [
    {
      id: 23,
      name: getTranslatedText("Camiseta Amiri Con Diseño", "Amiri Graphic T-Shirt"),
      price: 290.00,
      originalPrice: 350.00,
      category: "tops",
      image: "https://images.thebestshops.com/product_images/original/SL12250-082_02-50d4f2.jpg",
      images: [
        "https://images.thebestshops.com/product_images/original/SL12250-082_02-50d4f2.jpg",
        "https://images.thebestshops.com/product_images/original/SL12250-082_01-50d4f2.jpg",
        "https://images.thebestshops.com/product_images/original/SL12250-082_03-50d4f2.jpg",
        "https://images.thebestshops.com/product_images/original/SL12250-082_04-50d4f2.jpg"
      ],
      rating: 4.8,
      reviews: 89,
      brand: "Amiri",
      keywords: ["amiri", "graphic", "t-shirt", "luxury", "designer", "casual"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: getTranslatedText(
        "Camiseta premium de Amiri con diseño gráfico distintivo. Fabricada con algodón de alta calidad para máxima comodidad y estilo urbano contemporáneo.",
        "Premium Amiri graphic t-shirt featuring distinctive design. Made with high-quality cotton for maximum comfort and contemporary urban style."
      ),
      details: language === 'es'
        ? ["100% Algodón", "Diseño gráfico exclusivo", "Corte regular", "Cuello acanalado", "Hecho en EE.UU."]
        : ["100% Cotton", "Exclusive graphic design", "Regular fit", "Ribbed collar", "Made in USA"]
    },
    {
      id: 22,
      name: getTranslatedText("Chándal Essentials", "Essentials Tracksuit"),
      price: 220.00,
      originalPrice: 250.00,
      category: "tracksuits",
      image: "https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_11_1bb34687-fee0-4971-b1d3-537160d36348.webp?v=1757802393&width=800",
      images: [
        "https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_11_1bb34687-fee0-4971-b1d3-537160d36348.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-heather-light-oatmeal-hoodie_a55cba5c-6c25-4106-8daf-4bb7ee94958a.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-heather-light-oatmeal-hoodie-2_e8ac0175-76b0-4f9d-ab26-44e3f54a797e.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-heather-light-oatmeal-pants_3f9eb91c-46bf-46dc-bd61-c6146aede67d.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_10_e58673a8-5b55-4203-8683-5c204dec8b36.webp?v=1757802392&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-dark-oatmeal-hoodie_b64a8825-b73f-4382-9122-d4fa97d32259.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-dark-oatmeal-pants_5bb70bef-0dc2-4aff-847e-812def3cf002.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_12_cb51b481-0cd0-431f-94d6-4f0d01cc7df2.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-limo-strech-black-hoodie_acf4dbed-6bce-4a47-98db-37d745133d85.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-limo-strech-black-hoodie-2_9b12ce2d-d2be-44bc-a1dd-1349d159c5e3.webp?v=1757802393&width=800",
        "https://www.noircrew.com/cdn/shop/files/fear-of-god-essentials-strech-limo-black-pants.webp?v=1757802392&width=800"
      ],
      colorImages: {
        "Light Oatmeal": "https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_11_1bb34687-fee0-4971-b1d3-537160d36348.webp?v=1757802393&width=800",
        "Dark Oatmeal": "https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_10_e58673a8-5b55-4203-8683-5c204dec8b36.webp?v=1757802392&width=800",
        "Limo Black": "https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_12_cb51b481-0cd0-431f-94d6-4f0d01cc7df2.webp?v=1757802393&width=800"
      },
      rating: 4.9,
      reviews: 156,
      brand: "Fear of God Essentials",
      keywords: ["tracksuit", "essentials", "fog", "hoodie", "sweatpants", "casual", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Light Oatmeal", "Dark Oatmeal", "Limo Black"],
      description: getTranslatedText(
        "Conjunto completo Essentials de Fear of God, incluyendo sudadera y pantalón a juego. Fabricado con algodón premium para máxima comodidad y estilo de streetwear contemporáneo.",
        "Complete Essentials tracksuit from Fear of God, including matching hoodie and pants. Made with premium cotton for maximum comfort and contemporary streetwear style."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Corte oversized", "Logo bordado sutil", "Sudadera con capucha", "Pantalón con cordón ajustable"]
        : ["Premium cotton", "Oversized fit", "Subtle embroidered logo", "Hooded sweatshirt", "Drawstring pants"]
    },
    {
      id: 34,
      name: getTranslatedText("Chándal Denim Tears", "Denim Tears Tracksuit"),
      price: 320.00,
      originalPrice: 380.00,
      category: "tracksuits",
      image: "https://www.noircrew.com/cdn/shop/files/httpswww.five-leafs.comproductstears-tracksuit_pos_1__psq_flow__ss_e__v_1.0-removebg-preview.png?v=1762302928&width=400",
      images: [
        "https://www.noircrew.com/cdn/shop/files/httpswww.five-leafs.comproductstears-tracksuit_pos_1__psq_flow__ss_e__v_1.0-removebg-preview.png?v=1762302928&width=400",
        "https://www.noircrew.com/cdn/shop/files/denim-tears-the-cotton-wreath-grey-hoodie-301-070-30-front.webp?v=1762302928&width=800",
        "https://www.noircrew.com/cdn/shop/files/denim-tears-the-cotton-wreath-grey-sweatpants-front.webp?v=1762302928&width=800"
      ],
      colorImages: {
        "Grey": "https://www.noircrew.com/cdn/shop/files/httpswww.five-leafs.comproductstears-tracksuit_pos_1__psq_flow__ss_e__v_1.0-removebg-preview.png?v=1762302928&width=400",
        "Black": "https://www.noircrew.com/cdn/shop/files/DenimTearsTracksuitBlack_500x_71de57ce-0f18-4480-b138-a22512a3e699.webp?v=1762302928&width=500"
      },
      rating: 4.7,
      reviews: 42,
      brand: "Denim Tears",
      keywords: ["denim tears", "tracksuit", "hoodie", "sweatpants", "streetwear", "limited"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Grey", "Black", "Pink"],
      description: getTranslatedText(
        "Chándal exclusivo de Denim Tears con diseño distintivo y detalles artesanales. Fabricado con algodón premium para máxima comodidad y estilo urbano único.",
        "Exclusive Denim Tears tracksuit featuring distinctive design and handcrafted details. Made with premium cotton for maximum comfort and unique urban style."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Diseño exclusivo", "Corte oversized", "Sudadera con capucha", "Pantalón con cordón ajustable"]
        : ["Premium cotton", "Exclusive design", "Oversized fit", "Hooded sweatshirt", "Drawstring pants"],
      outOfStockColors: ["Pink"]
    },
    {
      id: 35,
      name: getTranslatedText("Chándal Denim Tears Rosa", "Denim Tears Pink Tracksuit"),
      price: 320.00,
      originalPrice: 380.00,
      category: "tracksuits",
      image: "https://www.noircrew.com/cdn/shop/files/4_681e9a49-5b9c-4b01-9c5e-4d01c052f5d2.webp?v=1762302928&width=800",
      images: [
        "https://www.noircrew.com/cdn/shop/files/4_681e9a49-5b9c-4b01-9c5e-4d01c052f5d2.webp?v=1762302928&width=800",
        "https://www.noircrew.com/cdn/shop/files/denim-tears-the-cotton-wreath-pink-hoodie-front.webp?v=1762302928&width=800"
      ],
      rating: 4.7,
      reviews: 0,
      brand: "Denim Tears",
      keywords: ["denim tears", "tracksuit", "pink", "hoodie", "sweatpants", "sold out"],
      sizes: [],
      colors: ["Pink"],
      description: getTranslatedText(
        "Chándal exclusivo de Denim Tears en color rosa. AGOTADO - No disponible para compra.",
        "Exclusive Denim Tears tracksuit in pink color. SOLD OUT - Not available for purchase."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Diseño exclusivo", "Corte oversized", "Sudadera con capucha", "Pantalón con cordón ajustable"]
        : ["Premium cotton", "Exclusive design", "Oversized fit", "Hooded sweatshirt", "Drawstring pants"],
      outOfStock: true
    },
    {
      id: 36,
      name: getTranslatedText("Chándal SGT", "SGT Tracksuit"),
      price: 199.00,
      originalPrice: 249.00,
      category: "tracksuits",
      image: "https://www.noircrew.com/cdn/shop/files/6_66755b27-d9a2-4ef2-b811-6555fec8951e-removebg-preview_1.png?v=1766367311&width=400",
      images: [
        "https://www.noircrew.com/cdn/shop/files/6_66755b27-d9a2-4ef2-b811-6555fec8951e-removebg-preview_1.png?v=1766367311&width=400",
        "https://www.noircrew.com/cdn/shop/files/2__1_-removebg-preview_6b3f8500-7964-4c89-a777-ebd056be5e31.png?v=1766367311&width=400",
        "https://www.noircrew.com/cdn/shop/files/3_6a361295-8801-4c1e-84e7-702d95a3205b-removebg-preview.png?v=1762543928&width=400",
        "https://www.noircrew.com/cdn/shop/files/1_2e998bcc-a7fc-4cfa-99c8-8ff88949bed8-removebg-preview.png?v=1762543928&width=400"
      ],
      colorImages: {
        "Dark Grey": "https://www.noircrew.com/cdn/shop/files/6_66755b27-d9a2-4ef2-b811-6555fec8951e-removebg-preview_1.png?v=1766367311&width=400",
        "Black": "https://www.noircrew.com/cdn/shop/files/2__1_-removebg-preview_6b3f8500-7964-4c89-a777-ebd056be5e31.png?v=1766367311&width=400",
        "White": "https://www.noircrew.com/cdn/shop/files/3_6a361295-8801-4c1e-84e7-702d95a3205b-removebg-preview.png?v=1762543928&width=400",
        "Blue": "https://www.noircrew.com/cdn/shop/files/1_2e998bcc-a7fc-4cfa-99c8-8ff88949bed8-removebg-preview.png?v=1762543928&width=400"
      },
      rating: 4.8,
      reviews: 67,
      brand: "SGTworld",
      keywords: ["sgt", "tracksuit", "hoodie", "sweatpants", "exclusive", "signature"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Dark Grey", "Black", "White", "Blue"],
      description: getTranslatedText(
        "Chándal exclusivo de SGTworld con diseño distintivo y materiales premium. Perfecto para looks casuales con estilo contemporáneo.",
        "Exclusive SGTworld tracksuit featuring distinctive design and premium materials. Perfect for casual looks with contemporary style."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Logo SGT bordado", "Corte moderno", "Sudadera con capucha", "Pantalón con cordón ajustable"]
        : ["Premium cotton", "Embroidered SGT logo", "Modern fit", "Hooded sweatshirt", "Drawstring pants"]
    },
    {
      id: 37,
      name: getTranslatedText("Chándal NOCTA x Nike", "NOCTA x Nike Tracksuit"),
      price: 280.00,
      originalPrice: 320.00,
      category: "tracksuits",
      image: "https://images.stockx.com/images/Nike-x-NOCTA-Tech-Fleece-Hoodie-Joggers-Set-Black.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1694540611",
      images: [
        "https://images.stockx.com/images/Nike-x-NOCTA-Tech-Fleece-Hoodie-Joggers-Set-Black.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1694540611",
        "https://limitededt.com/cdn/shop/files/FD8454-010_85f548bd-25b8-4495-9187-da433762e4c5_800x.jpg?v=1690520541",
        "https://media.footdistrict.com/width/2000/src/catalog/product/8/9/89_196607428313/--/chaquetas-abrigos-chaqueta-de-chandal-nike-x-drake-nocta-tech-fleece-para-hombre-fd8453-010-14.jpg",
        "https://images.stockx.com/images/Nike-x-Drake-NOCTA-Fleece-Pants-Black-Product-1.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1738193358"
      ],
      rating: 4.9,
      reviews: 128,
      brand: "Nike x NOCTA",
      keywords: ["nike", "nocta", "drake", "tracksuit", "tech fleece", "hoodie", "sweatpants", "black"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: getTranslatedText(
        "Chándal premium de la colaboración entre Nike y NOCTA (Drake). Fabricado con tecnología Tech Fleece para máxima comodidad y estilo urbano contemporáneo.",
        "Premium tracksuit from the Nike x NOCTA (Drake) collaboration. Made with Tech Fleece technology for maximum comfort and contemporary urban style."
      ),
      details: language === 'es'
        ? ["Tecnología Tech Fleece", "Colaboración exclusiva", "Corte moderno", "Sudadera con capucha", "Pantalón con cordón ajustable"]
        : ["Tech Fleece technology", "Exclusive collaboration", "Modern fit", "Hooded sweatshirt", "Drawstring pants"]
    },
    {
      id: 21,
      name: getTranslatedText("Pantalón Loose", "Loose Pants"),
      price: 79.99,
      originalPrice: 99.99,
      category: "pants",
      image: "https://www.celio.com/dw/image/v2/BGBR_PRD/on/demandware.static/-/Sites-celio-master/default/dw40e53551/hi-res/174049-2081-LOLOOSE_GREY-WEB3-1.jpg?sw=862&sh=1108&q=85",
      images: [
        "https://www.celio.com/dw/image/v2/BGBR_PRD/on/demandware.static/-/Sites-celio-master/default/dw40e53551/hi-res/174049-2081-LOLOOSE_GREY-WEB3-1.jpg?sw=862&sh=1108&q=85",
        "https://image.hm.com/assets/hm/fa/ef/faefbc14e35813780fa95c2316ba827b4ae0e502.jpg"
      ],
      colorImages: {
        "Grey": "https://www.celio.com/dw/image/v2/BGBR_PRD/on/demandware.static/-/Sites-celio-master/default/dw40e53551/hi-res/174049-2081-LOLOOSE_GREY-WEB3-1.jpg?sw=862&sh=1108&q=85",
        "Black": "https://image.hm.com/assets/hm/fa/ef/faefbc14e35813780fa95c2316ba827b4ae0e502.jpg"
      },
      rating: 4.6,
      reviews: 124,
      brand: "Celio",
      keywords: ["pants", "loose", "casual", "comfortable", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Grey", "Black"],
      description: getTranslatedText(
        "Pantalón cómodo de corte holgado perfecto para uso casual diario. Fabricado con algodón suave que ofrece máxima comodidad y movilidad.",
        "Comfortable loose fit pants perfect for casual everyday wear. Made with soft cotton that offers maximum comfort and mobility."
      ),
      details: language === 'es'
        ? ["Algodón suave", "Corte holgado", "Cintura elástica", "Bolsillos laterales", "Piernas anchas"]
        : ["Soft cotton", "Loose fit", "Elastic waist", "Side pockets", "Wide legs"]
    },
    {
      id: 24,
      name: getTranslatedText("Pantalón Mostin Flared Carpenter", "Mostin Flared Carpenter Pants"),
      price: 189.00,
      originalPrice: 220.00,
      category: "pants",
      image: "https://www.noircrew.com/cdn/shop/files/O1CN01r3Rt6q1UCLb4WpopD__2920992481-0-cib.jpg?v=1756326120&width=800",
      images: [
        "https://www.noircrew.com/cdn/shop/files/O1CN01r3Rt6q1UCLb4WpopD__2920992481-0-cib.jpg?v=1756326120&width=800",
        "https://www.noircrew.com/cdn/shop/files/B7331D57-A98C-4551-AEC0-A22FA1D55322.webp?v=1756245271&width=800",
        "https://www.noircrew.com/cdn/shop/files/O1CN010iPxW229pBST2Y6JT__2210957298116-0-cib.jpg?v=1756326108&width=800",
        "https://www.noircrew.com/cdn/shop/files/Descriptionimages_12.jpg?v=1756245271&width=1000"
      ],
      colorImages: {
        "Black": "https://www.noircrew.com/cdn/shop/files/O1CN01r3Rt6q1UCLb4WpopD__2920992481-0-cib.jpg?v=1756326120&width=800",
        "Blue": "https://www.noircrew.com/cdn/shop/files/O1CN010iPxW229pBST2Y6JT__2210957298116-0-cib.jpg?v=1756326108&width=800"
      },
      rating: 4.7,
      reviews: 86,
      brand: "Mostin",
      keywords: ["mostin", "carpenter", "flared", "pants", "denim", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "Blue"],
      description: getTranslatedText(
        "Pantalones carpintero Mostin con corte acampanado distintivo. Diseñados con múltiples bolsillos funcionales y tela premium para un estilo urbano atrevido.",
        "Mostin carpenter pants featuring distinctive flared cut. Designed with multiple functional pockets and premium fabric for bold urban style."
      ),
      details: language === 'es'
        ? ["Tela premium", "Corte acampanado", "Múltiples bolsillos", "Cintura ajustable", "Estilo carpintero"]
        : ["Premium fabric", "Flared cut", "Multiple pockets", "Adjustable waist", "Carpenter style"]
    },
    {
      id: 25,
      name: getTranslatedText("Joggers Grises", "Grey Joggers"),
      price: 159.00,
      originalPrice: 199.00,
      category: "pants",
      image: "https://assets.laboutiqueofficielle.com/w_450,q_auto,f_auto/media/products/2025/04/25/lbo_463993_LBO_1070521-2102_20250617T150542_01.jpg",
      images: [
        "https://assets.laboutiqueofficielle.com/w_450,q_auto,f_auto/media/products/2025/04/25/lbo_463993_LBO_1070521-2102_20250617T150542_01.jpg",
        "https://assets.laboutiqueofficielle.com/w_450,q_auto,f_auto/media/products/2025/04/25/lbo_463993_LBO_1070521-2102_20250617T150526_02.jpg",
        "https://assets.laboutiqueofficielle.com/w_450,q_auto,f_auto/media/products/2025/04/25/lbo_463993_LBO_1070521-2102_20250617T150528_03.jpg",
        "https://assets.laboutiqueofficielle.com/w_450,q_auto,f_auto/media/products/2025/04/25/lbo_463993_LBO_1070521-2102_20250617T150529_04.jpg"
      ],
      rating: 4.8,
      reviews: 72,
      brand: "Essentials",
      keywords: ["joggers", "grey", "casual", "comfortable", "athleisure"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: getTranslatedText(
        "Joggers premium en gris con corte relajado y tejido suave de algodón. Perfectos para looks casuales con máximo confort y estilo contemporáneo.",
        "Premium grey joggers with relaxed cut and soft cotton fabric. Perfect for casual looks with maximum comfort and contemporary style."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Corte relajado", "Cintura elástica con cordón", "Bolsillos laterales", "Piernas ajustadas"]
        : ["Premium cotton", "Relaxed fit", "Elastic waist with drawstring", "Side pockets", "Tapered legs"]
    },
    {
      id: 26,
      name: getTranslatedText("Vaqueros Gris Oscuro", "Dark Grey Jeans"),
      price: 135.00,
      originalPrice: 165.00,
      category: "pants",
      image: "https://www.noircrew.com/cdn/shop/files/S6f32307d3f34497199fbef45e1a3577a4.webp?v=1763692662&width=800",
      images: [
        "https://www.noircrew.com/cdn/shop/files/S6f32307d3f34497199fbef45e1a3577a4.webp?v=1763692662&width=800",
        "https://www.noircrew.com/cdn/shop/files/S6bc2ad49168d4c55bd5ced3657e24e31f.webp?v=1763692662&width=700"
      ],
      rating: 4.7,
      reviews: 94,
      brand: "Noir",
      keywords: ["jeans", "grey", "denim", "casual", "everyday"],
      sizes: ["28", "30", "32", "34", "36", "38"],
      description: getTranslatedText(
        "Vaqueros en tono gris oscuro con lavado contemporáneo. Fabricados con denim de alta calidad que ofrece durabilidad y confort para uso diario.",
        "Dark grey jeans with contemporary wash. Made with high-quality denim that offers durability and comfort for everyday wear."
      ),
      details: language === 'es'
        ? ["Denim premium", "Lavado contemporáneo", "Corte regular", "Cintura media", "Resistente y duradero"]
        : ["Premium denim", "Contemporary wash", "Regular fit", "Mid-rise waist", "Durable construction"]
    },
    {
      id: 27,
      name: getTranslatedText("Pantalón Baggy Sakura", "Sakura Baggy Pants"),
      price: 215.00,
      originalPrice: 250.00,
      category: "pants",
      image: "https://www.noircrew.com/cdn/shop/files/Sakura-Embroidery-Baggy-Pants_1.png?v=1756256297&width=700",
      images: [
        "https://www.noircrew.com/cdn/shop/files/Sakura-Embroidery-Baggy-Pants_1.png?v=1756256297&width=700",
        "https://www.noircrew.com/cdn/shop/files/Sakura-Embroidery-Baggy-Pants-2_1.png?v=1756256297&width=700"
      ],
      rating: 4.9,
      reviews: 68,
      brand: "Noir",
      keywords: ["baggy", "embroidery", "sakura", "japanese", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: getTranslatedText(
        "Pantalón baggy con delicados bordados de flores de cerezo Sakura. Diseño atrevido que combina elementos tradicionales japoneses con estilo urbano contemporáneo.",
        "Baggy pants featuring delicate Sakura cherry blossom embroidery. A bold design that combines traditional Japanese elements with contemporary urban style."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Bordados artesanales", "Corte oversized", "Cintura ajustable", "Bolsillos funcionales"]
        : ["Premium cotton", "Handcrafted embroidery", "Oversized fit", "Adjustable waist", "Functional pockets"]
    },
    {
      id: 28,
      name: getTranslatedText("Vaqueros 'Blossom' Bordado", "'Blossom' Embroidered Jeans"),
      price: 245.00,
      originalPrice: 280.00,
      category: "pants",
      image: "https://www.noircrew.com/cdn/shop/files/erasebg-transformed.png?v=1756255802&width=700",
      images: [
        "https://www.noircrew.com/cdn/shop/files/erasebg-transformed.png?v=1756255802&width=700",
        "https://www.noircrew.com/cdn/shop/files/erasebg-transformed_1.png?v=1756255924&width=700",
        "https://www.noircrew.com/cdn/shop/files/2_25d01962-9a05-496d-8123-e067918fbaa6.png?v=1756255924&width=800"
      ],
      rating: 4.8,
      reviews: 53,
      brand: "Noir",
      keywords: ["jeans", "embroidered", "blossom", "floral", "designer"],
      sizes: ["28", "30", "32", "34", "36", "38"],
      color: "Azul Medio",
      description: getTranslatedText(
        "Vaqueros azules con intrincados bordados florales 'Blossom' en las piernas. Una pieza única que transforma el denim clásico en una obra de arte wearable.",
        "Blue jeans featuring intricate 'Blossom' floral embroidery on the legs. A unique piece that transforms classic denim into wearable art."
      ),
      details: language === 'es'
        ? ["Denim premium de Japón", "Bordados florales detallados", "Corte recto", "Cintura alta", "Hecho a mano"]
        : ["Premium Japanese denim", "Detailed floral embroidery", "Straight leg cut", "High waist", "Handcrafted details"]
    },
    {
      id: 2,
      name: getTranslatedText("Chaqueta Ralph Lauren Reflectante", "Ralph Lauren Reflective Jacket"),
      price: 45.99,
      originalPrice: 59.99,
      category: "tops",
      image: "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-AI710968281001_lifestyle",
      images: [
        "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-AI710968281001_lifestyle",
        "https://img01.ztat.net/article/spp-media-p1/bb8028a63aff4fd8890c569173da66e6/de2ee0da936c498496592b2d41b4f298.jpg?imwidth=762&filter=packshot"
      ],
      colorImages: {
        "Black": "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-AI710968281001_lifestyle",
        "White": "https://img01.ztat.net/article/spp-media-p1/bb8028a63aff4fd8890c569173da66e6/de2ee0da936c498496592b2d41b4f298.jpg?imwidth=762&filter=packshot"
      },
      rating: 4.6,
      reviews: 89,
      brand: "Ralph Lauren",
      keywords: ["reflective", "premium", "casual", "jacket", "streetwear"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      colors: ["Black", "White"],
      description: getTranslatedText(
        "Chaqueta reflectante premium de Ralph Lauren fabricada con materiales de alta calidad para máxima visibilidad y comodidad. Perfecta para uso diario con estilo urbano moderno.",
        "Premium reflective jacket from Ralph Lauren made from high-quality materials for maximum visibility and comfort. Perfect for everyday wear with modern urban style."
      ),
      details: language === 'es'
        ? ["Material reflectante", "Lavable a máquina", "Corte regular", "Cremallera frontal", "Bolsillos funcionales"]
        : ["Reflective material", "Machine washable", "Regular fit", "Front zipper", "Functional pockets"]
    },
    {
      id: 13,
      name: getTranslatedText("Puffer Ralph Lauren Gris", "Ralph Lauren Grey Puffer"),
      price: 145.00,
      originalPrice: 165.00,
      category: "tops",
      image: "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-1418503_lifestyle?$rl_4x5_pdp$",
      images: [
        "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-1418503_lifestyle?$rl_4x5_pdp$",
        "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-1418503_alternate1?$rl_4x5_zoom$",
        "https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-1418503_alternate3?$rl_4x5_zoom$"
      ],
      rating: 4.7,
      reviews: 124,
      brand: "Ralph Lauren",
      keywords: ["ralph lauren", "puffer", "grey", "winter", "casual"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: getTranslatedText(
        "Chaqueta puffer clásica de Ralph Lauren en gris, con el icónico logo del jugador de polo. Cálida, cómoda y elegante para uso diario en invierno.",
        "Classic Ralph Lauren grey puffer jacket featuring the iconic polo player logo. Warm, comfortable and stylish for everyday winter wear."
      ),
      details: language === 'es'
        ? ["Relleno térmico", "Logo del jugador de polo", "Cremallera frontal", "Cuello alto", "Resistente al agua"]
        : ["Thermal padding", "Polo player logo", "Front zipper", "High collar", "Water resistant"]
    },
    {
      id: 17,
      name: getTranslatedText("Chaqueton Zara", "Zara Padded Jacket"),
      price: 59.99,
      originalPrice: 79.99,
      category: "tops",
      image: "https://pikastore.pl/cdn/shop/files/Zara_Feather_Down_Puffer_Jacket_Black.png?v=1736469443",
      images: [
        "https://static.zara.net/assets/public/5710/380f/7a9d4802a304/a3ad32edddb5/03411510800-a1/03411510800-a1.jpg?ts=1758886624356&w=800",
        "https://static.zara.net/assets/public/904b/c589/fadf40aabe2e/1b1af3a35b5a/03411411800-a2/03411411800-a2.jpg?ts=1727429982088",
        "https://pikastore.pl/cdn/shop/files/Zara_Feather_Down_Puffer_Jacket_Black.png?v=1736469443"
      ],
      rating: 4.5,
      reviews: 215,
      brand: "Zara",
      keywords: ["zara", "padded jacket", "casual", "fashion", "winter"],
      sizes: ["XS", "S", "M", "L", "XL", "XXL"],
      description: getTranslatedText(
        "Chaquetón acolchado moderno de Zara, perfecto para crear looks de invierno elegantes y funcionales. Fabricado con materiales resistentes y cálido relleno térmico.",
        "Modern padded jacket from Zara, perfect for creating stylish and functional winter looks. Made from durable materials with warm thermal padding."
      ),
      details: language === 'es'
        ? ["Relleno térmico", "Cremallera frontal", "Cuello con capucha", "Bolsillos con cremallera", "Corte moderno"]
        : ["Thermal padding", "Front zipper", "Hooded collar", "Zippered pockets", "Modern fit"]
    },
    {
      id: 18,
      name: getTranslatedText("Chaqueta Mukhtar", "Mukhtar Jacket"),
      price: 189.00,
      originalPrice: 220.00,
      category: "tops",
      image: "https://flamingoclothing.nl/cdn/shop/files/Mainimage_05_9ae065f7-6e96-48f3-800b-2fcfee0dec34.jpg?v=1758500319",
      images: [
        "https://flamingoclothing.nl/cdn/shop/files/Mainimage_05_9ae065f7-6e96-48f3-800b-2fcfee0dec34.jpg?v=1758500319",
        "https://www.five-leafs.com/cdn/shop/files/file_17.png?v=1765921172&width=900",
        "https://www.five-leafs.com/cdn/shop/files/Mainimage_06.jpg?v=1765921172&width=800",
        "https://www.five-leafs.com/cdn/shop/files/5711724f-d4e7-43bc-a09e-fb7a2f5f89cb.jpg?v=1765921172&width=1500",
        "https://www.five-leafs.com/cdn/shop/files/fb06d3ce-2bf2-4d54-8566-97caea41276d.jpg?v=1765921172&width=1500"
      ],
      colorImages: {
        "Grey": "https://flamingoclothing.nl/cdn/shop/files/Mainimage_05_9ae065f7-6e96-48f3-800b-2fcfee0dec34.jpg?v=1758500319",
        "Black": "https://www.five-leafs.com/cdn/shop/files/Mainimage_06.jpg?v=1765921172&width=800"
      },
      rating: 4.6,
      reviews: 98,
      brand: "Mukhtar",
      keywords: ["mukhtar", "jacket", "denim", "casual", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Grey", "Black"],
      description: getTranslatedText(
        "Chaqueta clásica de Mukhtar, con diseño atemporal y elementos modernos de streetwear. Versátil y duradera para cualquier ocasión casual.",
        "Classic Mukhtar jacket featuring a timeless design with modern streetwear elements. Versatile and durable for any casual occasion."
      ),
      details: language === 'es'
        ? ["Denim premium", "Cierre frontal con botones", "Cuello con solapa", "Múltiples bolsillos", "Corte regular"]
        : ["Premium denim", "Button front", "Collared neckline", "Multiple pockets", "Regular fit"]
    },
    {
      id: 14,
      name: getTranslatedText("Jersey Burberry de Lana", "Burberry Wool Jersey"),
      price: 1290.00,
      originalPrice: 1290.00,
      category: "tops",
      image: "https://cdn-images.farfetch-contents.com/26/87/31/57/26873157_56508578_600.jpg",
      images: [
        "https://cdn-images.farfetch-contents.com/26/87/31/57/26873157_56508578_600.jpg",
        "https://cdn-images.farfetch-contents.com/26/87/31/57/26873157_56508574_1000.jpg",
        "https://cdn-images.farfetch-contents.com/26/87/31/57/26873157_56508575_1000.jpg",
        "https://cdn-images.farfetch-contents.com/26/87/31/57/26873157_56508573_1000.jpg",
        "https://cdn-images.farfetch-contents.com/26/87/31/57/26873157_56508571_1000.jpg"
      ],
      rating: 4.8,
      reviews: 98,
      brand: "Burberry",
      keywords: ["burberry", "wool", "jersey", "luxury", "designer"],
      sizes: ["XS", "S", "M", "L", "XL"],
      description: getTranslatedText(
        "Jersey de lana de lujo de Burberry, fabricado con materiales premium con atención excepcional al detalle. Una pieza atemporal para cualquier guardarropa.",
        "Luxury wool jersey from Burberry, crafted from premium materials with exceptional attention to detail. A timeless piece for any wardrobe."
      ),
      details: language === 'es'
        ? ["Lana premium", "Interior forrado", "Corte clásico", "Logo distintivo", "Artesanía británica"]
        : ["Premium wool", "Lined interior", "Classic cut", "Distinctive logo", "British craftsmanship"]
    },
    {
      id: 11,
      name: getTranslatedText("Jersey de Lana Saint Laurent", "Saint Laurent Wool Jersey"),
      price: 890.00,
      originalPrice: 950.00,
      category: "tops",
      image: "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-saint-laurent-de-lana-negro-51125732-1_2.jpg",
      images: [
        "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-saint-laurent-de-lana-negro-51125732-1_2.jpg",
        "https://cdn11.bigcommerce.com/s-mqq1i1xa2c/images/stencil/1280x1280/products/108502/5295779/926714_black_and_other_2__38180.1700140309.jpg?c=1"
      ],
      rating: 4.6,
      reviews: 28,
      brand: "Saint Laurent",
      keywords: ["saint laurent", "wool", "jersey", "luxury", "designer"],
      sizes: ["XS", "S", "M", "L", "XL"],
      description: getTranslatedText(
        "Jersey de lana de lujo de Saint Laurent, con la estética minimalista icónica de la marca y artesanía premium.",
        "Luxurious wool jersey from Saint Laurent, featuring the brand's signature minimalist aesthetic and premium craftsmanship."
      ),
      details: language === 'es'
        ? ["100% Lana", "Diseño minimalista", "Corte regular", "Cuello acanalado", "Hecho en Francia"]
        : ["100% Wool", "Minimalist design", "Regular fit", "Ribbed collar", "Made in France"]
    },
    {
      id: 19,
      name: getTranslatedText("Sudadera Amiri", "Amiri Sweatshirt"),
      price: 450.00,
      originalPrice: 520.00,
      category: "tops",
      image: "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484286.jpg?pictureSize=W640",
      images: [
        "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484286.jpg?pictureSize=W640",
        "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484321.jpg?pictureSize=W640"
      ],
      colorImages: {
        "Black": "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484286.jpg?pictureSize=W640",
        "White": "https://cdn.wallapop.com/images/10420/jv/q6/__/c10420p1202147447/i6105484321.jpg?pictureSize=W640"
      },
      rating: 4.7,
      reviews: 87,
      brand: "Amiri",
      keywords: ["amiri", "sweatshirt", "luxury", "designer", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "White"],
      description: getTranslatedText(
        "Sudadera premium de Amiri con diseño distintivo y materiales de lujo. Combina estilo streetwear con artesanía de alta costura.",
        "Premium Amiri sweatshirt featuring distinctive design and luxury materials. Combines streetwear style with haute couture craftsmanship."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Estampado exclusivo", "Cuello redondo", "Mangas acanaladas", "Hecho en EE.UU."]
        : ["Premium cotton", "Exclusive print", "Crew neck", "Ribbed cuffs", "Made in USA"]
    },
    {
      id: 20,
      name: getTranslatedText("Jersey Stussy", "Stussy Jersey"),
      price: 120.00,
      originalPrice: 150.00,
      category: "tops",
      image: "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-stussy-de-algodon-negro-40741970-1_3.jpg",
      images: [
        "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-stussy-de-algodon-negro-40741970-1_3.jpg",
        "https://images.stockx.com/images/Stussy-Stock-Sweater-Pink-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1744142786"
      ],
      colorImages: {
        "Black": "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/jerseis-stussy-de-algodon-negro-40741970-1_3.jpg",
        "Pink": "https://images.stockx.com/images/Stussy-Stock-Sweater-Pink-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1744142786"
      },
      rating: 4.5,
      reviews: 124,
      brand: "Stussy",
      keywords: ["stussy", "jersey", "streetwear", "casual", "fashion"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Black", "Pink"],
      description: getTranslatedText(
        "Jersey icónico de Stussy fabricado en algodón premium con el logo característico de la marca. Un básico esencial para el armario streetwear.",
        "Iconic Stussy jersey made from premium cotton featuring the brand's characteristic logo. An essential basic for any streetwear wardrobe."
      ),
      details: language === 'es'
        ? ["100% Algodón", "Logo bordado", "Corte regular", "Cuello acanalado", "Estilo casual"]
        : ["100% Cotton", "Embroidered logo", "Regular fit", "Ribbed collar", "Casual style"]
    },
    {
      id: 29,
      name: getTranslatedText("Dollar Sweater", "Dollar Sweater"),
      price: 199.00,
      originalPrice: 249.00,
      category: "tops",
      image: "https://www.noircrew.com/cdn/shop/files/155_420924fc-d866-46b2-856a-7740ceaabfdc.jpg?v=1764186484&width=800",
      images: [
        "https://www.noircrew.com/cdn/shop/files/155_420924fc-d866-46b2-856a-7740ceaabfdc.jpg?v=1764186484&width=800",
        "https://www.noircrew.com/cdn/shop/files/d619853339e3e035594b37f3e73f1927.jpg?v=1764186484&width=700"
      ],
      rating: 4.8,
      reviews: 105,
      brand: "Noir",
      keywords: ["dollar", "sweater", "luxury", "designer", "streetwear"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      description: getTranslatedText(
        "Sudadera premium con diseño distintivo de símbolo dollar. Fabricada con materiales de alta calidad para combinar estilo urbano con lujo contemporáneo.",
        "Premium sweater featuring distinctive dollar symbol design. Made with high-quality materials to blend urban style with contemporary luxury."
      ),
      details: language === 'es'
        ? ["Algodón premium", "Estampado de símbolo dollar", "Corte relajado", "Cuello redondo", "Hecho en Europa"]
        : ["Premium cotton", "Dollar symbol print", "Relaxed fit", "Crew neck", "Made in Europe"]
    },
    {
      id: 10,
      name: getTranslatedText("Dior B30", "Dior B30"),
      price: 3800.00,
      originalPrice: 3800.00,
      category: "shoes",
      image: "https://images.stockx.com/images/Dior-B30-Black-Black-Product.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1738193358",
      images: [
        "https://images.stockx.com/images/Dior-B30-Black-Black-Product.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1738193358",
        "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/deportivas-b30-dior-de-lona-negro-48793967-4_2.jpg",
        "https://assets.christiandior.com/is/image/diorprod/3SN279ZRFH900_E03?$default_GHC$&crop=260,706,1460,851&wid=1850&hei=2000&scale=0.875",
        "https://hhunt.es/_next/image?url=https%3A%2F%2Fapi.hhunt.es%2Fstorage%2Fproducts%2F1741159362.webp&w=1080&q=75"
      ],
      rating: 4.9,
      reviews: 42,
      brand: "Dior",
      keywords: ["dior", "b30", "luxury", "formal", "designer"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      description: getTranslatedText(
        "Zapatillas elegantes de Dior B30 confeccionadas en materiales premium con sastrería icónica. Perfectas para ocasiones formales y uso sofisticado diario.",
        "Elegant Dior B30 sneakers crafted from premium materials with signature tailoring. Perfect for formal occasions and sophisticated everyday wear."
      ),
      details: language === 'es'
        ? ["Cuero premium", "Suela de goma", "Logo Dior", "Cómodo acolchado", "Hecho en Italia"]
        : ["Premium leather", "Rubber sole", "Dior logo", "Comfortable padding", "Made in Italy"]
    },
    {
      id: 30,
      name: getTranslatedText("Nike Air Force 1 Blanco", "Nike Air Force 1 White"),
      price: 120.00,
      originalPrice: 120.00,
      category: "shoes",
      image: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/b01c67f2-2481-45d7-b383-a1476d768f6e/W+AIR+FORCE+1+%2707+NEXT+NATURE.png",
      images: [
        "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/b01c67f2-2481-45d7-b383-a1476d768f6e/W+AIR+FORCE+1+%2707+NEXT+NATURE.png",
        "https://img01.ztat.net/article/spp-media-p1/18a1651d64d946faa8cfc880e8d5fd38/2defc8840967431da1a6b8eaea7a9e50.jpg?imwidth=1800",
        "https://i0.wp.com/net-stocks.com/wp-content/uploads/2021/09/nike-air-force-1-07-white-4.png?fit=1000%2C600&ssl=1"
      ],
      colorImages: {
        "White": "https://novayasdescalzo.com/3958-home_default/air-force-one-blancas.jpg",
        "Black": "https://i8.amplience.net/i/jpl/jd_014125_a?v=1"
      },
      rating: 4.8,
      reviews: 156,
      brand: "Nike",
      keywords: ["nike", "air force 1", "white", "black", "casual", "sneakers"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      colors: ["White", "Black"],
      description: getTranslatedText(
        "Las icónicas Nike Air Force 1 en blanco puro. Un clásico atemporal que combina estilo urbano con comodidad duradera para cualquier ocasión.",
        "The iconic Nike Air Force 1 in pure white. A timeless classic that combines urban style with lasting comfort for any occasion."
      ),
      details: language === 'es'
        ? ["Cuero premium", "Cámara de aire Nike", "Suela de goma duradera", "Cierre con cordones", "Diseño low-top"]
        : ["Premium leather", "Nike Air cushioning", "Durable rubber sole", "Lace-up closure", "Low-top design"]
    },
    {
      id: 31,
      name: getTranslatedText("Nike Air Force 1 Negro", "Nike Air Force 1 Black"),
      price: 120.00,
      originalPrice: 120.00,
      category: "shoes",
      image: "https://i8.amplience.net/i/jpl/jd_014125_a?v=1",
      images: [
        "https://i8.amplience.net/i/jpl/jd_014125_a?v=1",
        "https://i8.amplience.net/i/jpl/jd_156845_b?v=1",
        "https://novayasdescalzo.com/9343-medium_default/air-force-one-negras.jpg"
      ],
      colorImages: {
        "Black": "https://i8.amplience.net/i/jpl/jd_014125_a?v=1",
        "White": "https://novayasdescalzo.com/3958-home_default/air-force-one-blancas.jpg"
      },
      rating: 4.8,
      reviews: 142,
      brand: "Nike",
      keywords: ["nike", "air force 1", "black", "white", "casual", "sneakers"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      colors: ["Black", "White"],
      description: getTranslatedText(
        "Las icónicas Nike Air Force 1 en negro elegante. Un clásico atemporal que combina estilo urbano con comodidad duradera para cualquier ocasión.",
        "The iconic Nike Air Force 1 in elegant black. A timeless classic that combines urban style with lasting comfort for any occasion."
      ),
      details: language === 'es'
        ? ["Cuero premium", "Cámara de aire Nike", "Suela de goma duradera", "Cierre con cordones", "Diseño low-top"]
        : ["Premium leather", "Nike Air cushioning", "Durable rubber sole", "Lace-up closure", "Low-top design"]
    },
    {
      id: 32,
      name: getTranslatedText("Nike x Nocta Hot Step 2 Negro", "Nike x Nocta Hot Step 2 Black"),
      price: 180.00,
      originalPrice: 200.00,
      category: "shoes",
      image: "https://images.stockx.com/images/Nike-Hot-Step-2-Drake-NOCTA-Black-Product.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1738193358",
      images: [
        "https://images.stockx.com/images/Nike-Hot-Step-2-Drake-NOCTA-Black-Product.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1738193358"
      ],
      rating: 4.7,
      reviews: 89,
      brand: "Nike x Nocta",
      keywords: ["nike", "nocta", "hot step 2", "black", "collaboration"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      description: getTranslatedText(
        "Zapatillas exclusivas de la colaboración entre Nike y Nocta en el modelo Hot Step 2 en color negro. Diseño innovador con materiales premium y estética urbana contemporánea.",
        "Exclusive sneakers from the Nike x Nocta collaboration on the Hot Step 2 model in black color. Innovative design with premium materials and contemporary urban aesthetic."
      ),
      details: language === 'es'
        ? ["Materiales premium", "Colaboración Nocta", "Suela de goma", "Cierre con cordones", "Edición limitada"]
        : ["Premium materials", "Nocta collaboration", "Rubber sole", "Lace-up closure", "Limited edition"]
    },
    {
      id: 33,
      name: getTranslatedText("Louis Vuitton LV Trainer", "Louis Vuitton LV Trainer"),
      price: 1250.00,
      originalPrice: 1250.00,
      category: "shoods",
      image: "https://image.goxip.com/mL8ITK_RGkkKIdNyiQIHcN97Q3c=/fit-in/500x500/filters:format(jpg):quality(80):fill(white)/https:%2F%2Fimages.stockx.com%2Fimages%2FLouis-Vuitton-LV-Trainer-White-Black-White-Product.jpg",
      images: [
        "https://image.goxip.com/mL8ITK_RGkkKIdNyiQIHcN97Q3c=/fit-in/500x500/filters:format(jpg):quality(80):fill(white)/https:%2F%2Fimages.stockx.com%2Fimages%2FLouis-Vuitton-LV-Trainer-White-Black-White-Product.jpg",
        "https://images.stockx.com/360/Louis-Vuitton-LV-Trainer-White/Images/Louis-Vuitton-LV-Trainer-White/Lv2/img01.jpg?w=480&q=60&dpr=1&updated_at=1709109036&h=320",
        "https://images.stockx.com/images/Louis-Vuitton-Trainer-Monogram-Denim-Grey-White-Product.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1740172327"
      ],
      colorImages: {
        "White/Black": "https://image.goxip.com/mL8ITK_RGkkKIdNyiQIHcN97Q3c=/fit-in/500x500/filters:format(jpg):quality(80):fill(white)/https:%2F%2Fimages.stockx.com%2Fimages%2FLouis-Vuitton-LV-Trainer-White-Black-White-Product.jpg",
        "Grey/White": "https://images.stockx.com/images/Louis-Vuitton-Trainer-Monogram-Deniment-Grey-White-Product.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&updated_at=1740172327",
        "White": "https://images.stockx.com/360/Louis-Vuitton-LV-Trainer-White/Images/Louis-Vuitton-LV-Trainer-White/Lv2/img01.jpg?w=480&q=60&dpr=1&updated_at=1709109036&h=320"
      },
      rating: 4.9,
      reviews: 78,
      brand: "Louis Vuitton",
      keywords: ["louis vuitton", "lv trainer", "luxury", "sneakers", "designer", "white", "grey"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      colors: ["White/Black", "Grey/White", "White"],
      description: getTranslatedText(
        "Zapatillas premium Louis Vuitton LV Trainer, icónicas por su diseño elegante y materiales de lujo. La combinación perfecta entre artesanía francesa y estilo urbano contemporáneo.",
        "Premium Louis Vuitton LV Trainer sneakers, iconic for their elegant design and luxury materials. The perfect blend of French craftsmanship and contemporary urban style."
      ),
      details: language === 'es'
        ? ["Cuero premium", "Logo LV distintivo", "Suela de goma", "Interior acolchado", "Hecho en Italia"]
        : ["Premium leather", "Distinctive LV logo", "Rubber sole", "Cushioned interior", "Made in Italy"]
    },
    {
      id: 41,
      name: getTranslatedText("Zapatillas Alexander McQueen", "Alexander McQueen Sneakers"),
      price: 650.00,
      originalPrice: 650.00,
      category: "shoes",
      image: "https://www.santaeulalia.com/cdn/shop/files/806-000444-01_01.jpg?v=1766441034",
      images: [
        "https://www.santaeulalia.com/cdn/shop/files/806-000444-01_01.jpg?v=1766441034",
        "https://www.santaeulalia.com/cdn/shop/files/806-000444-01_02.jpg?v=1766441037",
        "https://www.santaeulalia.com/cdn/shop/files/806-000444-01_03.jpg?v=1766441038",
        "https://www.santaeulalia.com/cdn/shop/files/806-000444-01_04.jpg?v=1766441038"
      ],
      rating: 4.9,
      reviews: 203,
      brand: "Alexander McQueen",
      keywords: ["alexander mcqueen", "sneakers", "luxury", "white", "platform", "designer"],
      sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
      description: getTranslatedText(
        "Zapatillas icónicas de Alexander McQueen con suela gruesa distintiva y diseño atemporal. Fabricadas con materiales premium que combinan estilo contemporáneo con artesanía de lujo.",
        "Iconic Alexander McQueen sneakers featuring the distinctive chunky sole and timeless design. Crafted with premium materials that blend contemporary style with luxury craftsmanship."
      ),
      details: language === 'es'
        ? ["Cuero premium", "Suela gruesa distintiva", "Logo grabado", "Forro de cuero", "Hecho en Italia"]
        : ["Premium leather", "Signature chunky sole", "Embossed logo", "Leather lining", "Made in Italy"]
    },
    {
      id: 3,
      name: getTranslatedText("Cinturón Clásico Louis Vuitton", "Louis Vuitton Classic Belt"),
      price: 890.00,
      originalPrice: 890.00,
      category: "accessories",
      image: "https://cdn1.jolicloset.com/img4/detail4b/2022/06/554795-1/cinturones-hombre-louis-vuitton.jpg",
      rating: 4.9,
      reviews: 256,
      brand: "Louis Vuitton",
      keywords: ["luxury", "leather", "classic", "designer", "fashion"],
      sizes: ["S", "M", "L", "XL"],
      description: getTranslatedText(
        "Cinturón icónico de cuero Louis Vuitton con el patrón monograma y hebilla pulida. Un accesorio atemporal que eleva cualquier atuendo.",
        "Iconic Louis Vuitton leather belt featuring the signature monogram pattern and polished buckle. A timeless accessory that elevates any outfit."
      ),
      details: language === 'es'
        ? ["Cuero genuino", "Monograma icónico", "Longitud ajustable", "Hebilla metálica", "Hecho en Francia"]
        : ["Genuine leather", "Signature monogram", "Adjustable length", "Metal buckle", "Made in France"]
    },
    {
      id: 38,
      name: getTranslatedText("Cinturón Gucci", "Gucci Belt"),
      price: 850.00,
      originalPrice: 850.00,
      category: "accessories",
      image: "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/cinturones-interlocking-buckle-gucci-de-charol-negro-42669174-1_3.jpg",
      images: [
        "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/cinturones-interlocking-buckle-gucci-de-charol-negro-42669174-1_3.jpg"
      ],
      rating: 4.9,
      reviews: 187,
      brand: "Gucci",
      keywords: ["gucci", "belt", "luxury", "leather", "interlocking buckle", "black"],
      sizes: ["S", "M", "L", "XL"],
      description: getTranslatedText(
        "Cinturón icónico de Gucci con hebilla de doble G distintiva. Fabricado con cuero de charol premium para un acabado brillante y duradero.",
        "Iconic Gucci belt featuring the distinctive double G buckle. Made with premium patent leather for a glossy and durable finish."
      ),
      details: language === 'es'
        ? ["Cuero de charol premium", "Hebilla de metal dorado", "Diseño atemporal", "Longitud ajustable", "Hecho en Italia"]
        : ["Premium patent leather", "Gold-tone metal buckle", "Timeless design", "Adjustable length", "Made in Italy"]
    },
    {
      id: 39,
      name: getTranslatedText("Gafas Chrome Hearts", "Chrome Hearts Eyeglasses"),
      price: 1200.00,
      originalPrice: 1450.00,
      category: "accessories",
      image: "https://images.stockx.com/images/Chrome-Hearts-Smoke-Show-Eyeglasses-Crystal-Crystal.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&trimcolor=ffffff&updated_at=1740495906",
      images: [
        "https://images.stockx.com/images/Chrome-Hearts-Smoke-Show-Eyeglasses-Crystal-Crystal.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&trimcolor=ffffff&updated_at=1740495906",
        "https://shyd.in/cdn/shop/files/IMG_9167.jpg?v=1753607523"
      ],
      colorImages: {
        "Crystal": "https://images.stockx.com/images/Chrome-Hearts-Smoke-Show-Eyeglasses-Crystal-Crystal.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&trimcolor=ffffff&updated_at=1740495906",
        "Black": "https://shyd.in/cdn/shop/files/IMG_9167.jpg?v=1753607523"
      },
      rating: 4.8,
      reviews: 93,
      brand: "Chrome Hearts",
      keywords: ["chrome hearts", "eyeglasses", "luxury", "glasses", "crystal", "black", "designer"],
      sizes: ["One Size"],
      colors: ["Crystal", "Black"],
      description: getTranslatedText(
        "Gafas de lujo de Chrome Hearts con montura de acetato premium y detalles metálicos distintivos. Una pieza icónica que combina moda y funcionalidad.",
        "Luxury Chrome Hearts eyeglasses featuring premium acetate frames and distinctive metal details. An iconic piece that combines fashion and functionality."
      ),
      details: language === 'es'
        ? ["Montura de acetato premium", "Detalles metálicos Chrome Hearts", "Cristales de alta calidad", "Diseño icónico", "Hecho en Japón"]
        : ["Premium acetate frames", "Chrome Hearts metal details", "High-quality lenses", "Iconic design", "Made in Japan"]
    },
    {
      id: 40,
      name: getTranslatedText("Tarjetero Goyard Azul", "Goyard Card Holder Royal Blue"),
      price: 320.00,
      originalPrice: 320.00,
      category: "accessories",
      image: "https://images.stockx.com/images/Goyard-Saint-Sulpice-Card-Holder-Chevron-Royal-Blue.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&trimcolor=ffffff&updated_at=1746401515",
      images: [
        "https://images.stockx.com/images/Goyard-Saint-Sulpice-Card-Holder-Chevron-Royal-Blue.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&trimcolor=ffffff&updated_at=1746401515",
        "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/marroquineria-saint-sulpice-goyard-de-cuero-marron-35286803-1_3.jpg",
        "https://images.stockx.com/images/Goyard-Saint-Sulpice-Card-Case-Chevron-Green-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&trimcolor=ffffff&updated_at=1744405878"
      ],
      colorImages: {
        "Royal Blue": "https://images.stockx.com/images/Goyard-Saint-Sulpice-Card-Holder-Chevron-Royal-Blue.jpg?fit=fill&bg=FFFFFF&w=1200&h=857&q=60&dpr=1&trim=color&trimcolor=ffffff&updated_at=1746401515",
        "Brown": "https://images.vestiairecollective.com/images/resized/w=1246,q=75,f=auto,/produit/marroquineria-saint-sulpice-goyard-de-cuero-marron-35286803-1_3.jpg",
        "Green": "https://images.stockx.com/images/Goyard-Saint-Sulpice-Card-Case-Chevron-Green-Product.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&trimcolor=ffffff&updated_at=1744405878"
      },
      rating: 4.9,
      reviews: 156,
      brand: "Goyard",
      keywords: ["goyard", "card holder", "wallet", "chevron", "royal blue", "brown", "green", "luxury", "leather"],
      sizes: ["One Size"],
      colors: ["Royal Blue", "Brown", "Green"],
      description: getTranslatedText(
        "Tarjetero premium de Goyard con el icónico patrón Chevron. Fabricado con cuero de alta calidad y acabados metálicos dorados para un look elegante y funcional.",
        "Premium Goyard card holder featuring the iconic Chevron pattern. Made with high-quality leather and gold-tone metal finishes for an elegant and functional look."
      ),
      details: language === 'es'
        ? ["Patrón Chevron icónico", "Cuero de alta calidad", "Acabados metálicos dorados", "6 ranuras para tarjetas", "Hecho en Francia"]
        : ["Iconic Chevron pattern", "High-quality leather", "Gold-tone metal finishes", "6 card slots", "Made in France"]
    }
  ];

  const categories = [
    {
      id: 'tracksuits',
      name: getTranslatedText('Chándales', 'Tracksuits'),
      image: 'https://www.noircrew.com/cdn/shop/files/FearofGodEssentials_11_1bb34687-fee0-4971-b1d3-537160d36348.webp?v=1757802393&width=800'
    },
    {
      id: 'tops',
      name: getTranslatedText('Ropa Superior', 'Tops'),
      image: 'https://flamingoclothing.nl/cdn/shop/files/Mainimage_05_9ae065f7-6e96-48f3-800b-2fcfee0dec34.jpg?v=1758500319'
    },
    {
      id: 'pants',
      name: getTranslatedText('Pantalones', 'Pants'),
      image: 'https://www.celio.com/dw/image/v2/BGBR_PRD/on/demandware.static/-/Sites-celio-master/default/dw40e53551/hi-res/174049-2081-LOLOOSE_GREY-WEB3-1.jpg?sw=862&sh=1108&q=85'
    },
    {
      id: 'shoes',
      name: getTranslatedText('Zapatos', 'Shoes'),
      image: 'https://novayasdescalzo.com/3958-home_default/air-force-one-blancas.jpg'
    },
    {
      id: 'accessories',
      name: getTranslatedText('Accesorios', 'Accessories'),
      image: 'https://cdn1.jolicloset.com/img4/detail4b/2022/06/554795-1/cinturones-hombre-louis-vuitton.jpg'
    }
  ];

  const searchResults = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.keywords?.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSearch;
  });

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.keywords?.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    return matchesCategory && matchesSearch && matchesPrice;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      case 'newest': return b.id - a.id;
      default: return 0;
    }
  });

  const addToCart = (product) => {
    // Check if product is out of stock
    if (product.outOfStock || (product.outOfStockColors && product.outOfStockColors.includes(selectedColor))) {
      alert(getTranslatedText('Este producto está agotado y no se puede añadir al carrito.', 'This product is out of stock and cannot be added to cart.'));
      return;
    }
    let displayImage = product.image;
    if (selectedColor && product.colorImages && product.colorImages[selectedColor]) {
      displayImage = product.colorImages[selectedColor];
    }
    const productToAdd = {
      ...product,
      displayImage,
      selectedSize,
      selectedColor,
      quantity
    };
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item =>
        item.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
      );
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id && item.selectedSize === selectedSize && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, productToAdd];
    });
    addToSearchHistory(product.name);
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const addToWishlist = (product) => {
    const existingItem = wishlistItems.find(item => item.id === product.id);
    if (!existingItem) {
      setWishlistItems(prevItems => [...prevItems, product]);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleAddReview = () => {
    if (reviewText.trim() && selectedProduct) {
      alert(getTranslatedText('¡Reseña enviada correctamente!', 'Review submitted successfully!'));
      setReviewText('');
      setReviewRating(5);
    }
  };

  const toggleLanguage = () => {
    setLanguage(prevLang => prevLang === 'es' ? 'en' : 'es');
  };

  const t = {
    priceRange: getTranslatedText('Rango de Precio', 'Price Range'),
    to: getTranslatedText('a', 'to'),
    relevance: getTranslatedText('Relevancia', 'Relevance'),
    priceLow: getTranslatedText('Precio: Bajo a Alto', 'Price: Low to High'),
    priceHigh: getTranslatedText('Precio: Alto a Bajo', 'Price: High to Low'),
    rating: getTranslatedText('Valoración', 'Rating'),
    newest: getTranslatedText('Más recientes', 'Newest'),
    filters: getTranslatedText('Filtros', 'Filters'),
    size: getTranslatedText('Talla', 'Size'),
    color: getTranslatedText('Color', 'Color'),
    quantity: getTranslatedText('Cantidad', 'Quantity'),
    description: getTranslatedText('Descripción', 'Description'),
    details: getTranslatedText('Detalles', 'Details'),
    addToCart: getTranslatedText('Añadir al Carrito', 'Add to Cart'),
    buyNow: getTranslatedText('Comprar Ahora', 'Buy Now'),
    reviews: getTranslatedText('Reseñas de Clientes', 'Customer Reviews'),
    writeReview: getTranslatedText('Escribir una Reseña', 'Write a Review'),
    submitReview: getTranslatedText('Enviar Reseña', 'Submit Review'),
    verifiedPurchase: getTranslatedText('Compra Verificada', 'Verified Purchase'),
    weeksAgo: getTranslatedText('hace 2 semanas', '2 weeks ago'),
    views: getTranslatedText('vistas', 'views'),
    customerService: getTranslatedText('Servicio al Cliente', 'Customer Service'),
    contact: getTranslatedText('Contacto', 'Contact'),
    returns: getTranslatedText('Devoluciones', 'Returns'),
    privacyPolicy: getTranslatedText('Política de Privacidad', 'Privacy Policy'),
    terms: getTranslatedText('Términos y Condiciones', 'Terms & Conditions'),
    information: getTranslatedText('Información', 'Information'),
    shipping: getTranslatedText('Envíos', 'Shipping'),
    payment: getTranslatedText('Métodos de Pago', 'Payment Methods'),
    faq: getTranslatedText('Preguntas Frecuentes', 'FAQ'),
    premiumAssurance: getTranslatedText('Garantía Premium', 'Premium Assurance'),
    expressDelivery: getTranslatedText('Entrega express • Autenticidad garantizada • Devoluciones sin complicaciones', 'Express delivery • Authenticity guaranteed • Hassle-free returns'),
    shoppingCart: getTranslatedText('Carrito de Compras', 'Shopping Cart'),
    wishlist: getTranslatedText('Lista de Deseos', 'Wishlist'),
    total: getTranslatedText('Total:', 'Total:'),
    proceedCheckout: getTranslatedText('Proceder al Pago', 'Proceed to Checkout'),
    remove: getTranslatedText('Eliminar', 'Remove'),
    qty: getTranslatedText('Cant:', 'Qty:'),
    premiumFashion: getTranslatedText('Moda premium seleccionada para el individuo exigente.', 'Premium fashion curated for the discerning individual.'),
    allRights: getTranslatedText('Todos los derechos reservados.', 'All rights reserved.'),
    noProducts: getTranslatedText('No se encontraron productos', 'No products found'),
    adjustSearch: getTranslatedText('Intenta ajustar tu búsqueda o filtros.', 'Try adjusting your search or filters.'),
    selectSize: getTranslatedText('Por favor selecciona una talla', 'Please select a size'),
    selectColor: getTranslatedText('Por favor selecciona un color', 'Please select a color'),
    yourCart: getTranslatedText('Tu carrito está vacío', 'Your cart is empty'),
    yourWishlist: getTranslatedText('Tu lista de deseos está vacía', 'Your wishlist is empty'),
    languageText: getTranslatedText('Idioma', 'Language'),
    sku: getTranslatedText('SKU', 'SKU'),
    share: getTranslatedText('Compartir', 'Share'),
    tracksuits: getTranslatedText('Chándales', 'Tracksuits'),
    holidaySale: getTranslatedText('PRODUCTOS DESTACADOS', 'FEATURED ITEMS'),
    shopAll: getTranslatedText('VER TODOS', 'SHOP ALL'),
    newCollection: getTranslatedText('NUEVA COLECCIÓN', 'NEW COLLECTION'),
    shopNow: getTranslatedText('COMPRAR AHORA', 'SHOP NOW'),
    featuredItems: getTranslatedText('PRODUCTOS DESTACADOS', 'FEATURED ITEMS'),
    limitedEdition: getTranslatedText('EDICIÓN LIMITADA', 'LIMITED EDITION'),
    newArrivals: getTranslatedText('NUEVOS LLEGADOS', 'NEW ARRIVALS'),
    bestSellers: getTranslatedText('MÁS VENDIDOS', 'BEST SELLERS'),
    viewAll: getTranslatedText('VER TODOS', 'VIEW ALL'),
    viewLess: getTranslatedText('VER MENOS', 'VIEW LESS'),
    recentSearches: getTranslatedText('Búsquedas recientes', 'Recent searches'),
    clearHistory: getTranslatedText('Limpiar historial', 'Clear history'),
    outOfStock: getTranslatedText('AGOTADO', 'OUT OF STOCK'),
    viralOutfits: getTranslatedText('OUTFITS VIRALES', 'VIRAL OUTFITS')
  };

  if (isLoading) {
    return (
      <div className="min-h-screen w-full bg-white font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-gray-200 rounded mb-8"></div>
            <div className="flex flex-wrap gap-4 mb-8">
              {Array(4).fill().map((_, i) => (
                <div key={i} className="h-10 w-32 bg-gray-200 rounded-full"></div>
              ))}
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array(8).fill().map((_, i) => (
                <div key={i} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                  <div className="h-64 bg-gray-200"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const productsByCategory = {
    tops: products.filter(p => p.category === 'tops'),
    pants: products.filter(p => p.category === 'pants').sort((a, b) => b.id - a.id),
    shoes: products.filter(p => p.category === 'shoes'),
    tracksuits: products.filter(p => p.category === 'tracksuits'),
    accessories: products.filter(p => p.category === 'accessories')
  };

  const holidaySaleProducts = [
    products.find(p => p.id === 17),
    products.find(p => p.id === 11),
    products.find(p => p.id === 10),
    products.find(p => p.id === 18)
  ].filter(Boolean);

  const getSectionRef = (categoryId) => {
    switch (categoryId) {
      case 'tracksuits': return tracksuitsSectionRef;
      case 'tops': return topsSectionRef;
      case 'pants': return pantsSectionRef;
      case 'shoes': return shoesSectionRef;
      case 'accessories': return accessoriesSectionRef;
      default: return productsSectionRef;
    }
  };

  const viralOutfits = [
    "https://i.pinimg.com/736x/91/42/01/9142015ed1193cc7be641f340ebba557.jpg",
    "https://i.pinimg.com/736x/c7/d7/f7/c7d7f7cc504fbe9ee007e503f8e86a1f.jpg",
    "https://i.pinimg.com/originals/45/94/26/4594266f1543147e9f42e9c896feae91.jpg",
    "https://i.pinimg.com/736x/94/29/c6/9429c659424b02106ab82edabe483728.jpg"
  ];

  return (
    <div className="min-h-screen w-full bg-white font-sans text-gray-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="text-3xl font-light tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>
                SGT<span className="font-medium text-gray-800">world</span>
              </h1>
            </motion.div>
            <div className="flex items-center space-x-4 relative" ref={settingsRef}>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <Settings className="h-5 w-5" />
              </button>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                className="hidden md:flex flex-1 max-w-lg"
              >
                <div className="relative w-full" ref={searchRef}>
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder={getTranslatedText("Buscar productos premium...", "Search premium products...")}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent bg-white text-gray-900"
                    value={searchTerm}
                    onChange={handleSearch}
                    onFocus={() => setShowSearchHistory(true)}
                  />
                  {showSearchHistory && searchHistory.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      <div className="p-3 border-b border-gray-200 flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{t.recentSearches}</span>
                        <button
                          onClick={clearSearchHistory}
                          className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
                        >
                          {t.clearHistory}
                        </button>
                      </div>
                      {searchHistory.map((search, index) => (
                        <button
                          key={index}
                          className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center"
                          onClick={() => selectSearchHistory(search)}
                        >
                          <Clock className="h-4 w-4 mr-2 text-gray-400" />
                          {search}
                        </button>
                      ))}
                    </div>
                  )}
                  {showSearchResults && searchResults.length > 0 && searchTerm.trim() !== '' && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
                      {searchResults.map((product, index) => (
                        <button
                          key={product.id}
                          className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center"
                          onClick={() => {
                            setSelectedProduct(product);
                            setSelectedSize('');
                            setSelectedColor('');
                            setQuantity(1);
                            setSelectedImageIndex(0);
                            setSearchTerm('');
                            setShowSearchResults(false);
                          }}
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-10 h-10 object-contain mr-3 rounded border border-gray-200"
                            onError={(e) => {
                              e.target.src = 'https://placehold.co/40x40/000000/FFFFFF?text=Img';
                            }}
                          />
                          <div className="flex-1 min-w-0">
                            <div className="font-medium text-sm truncate">{product.name}</div>
                            <div className="text-xs text-gray-500">${product.price}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
              <div className="flex items-center space-x-2">
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                  onClick={() => setIsWishlistOpen(true)}
                  className="flex items-center p-2 text-gray-600 hover:text-gray-800 transition-colors relative"
                >
                  <Heart className="h-6 w-6" />
                  {wishlistItems.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute -top-1 -right-1 bg-gray-800 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                    >
                      {wishlistItems.length}
                    </motion.span>
                  )}
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                  onClick={() => setIsCartOpen(true)}
                  className="flex items-center p-2 text-gray-600 hover:text-gray-800 transition-colors relative"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {getTotalItems() > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="absolute -top-1 -right-1 bg-gray-800 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold"
                    >
                      {getTotalItems()}
                    </motion.span>
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed right-4 top-20 z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-64"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{t.languageText}</span>
                <button
                  onClick={toggleLanguage}
                  className="flex items-center space-x-2 text-sm px-3 py-1 bg-gray-100 rounded-full"
                >
                  <Globe className="h-4 w-4" />
                  <span>{language === 'es' ? 'ES' : 'EN'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
        className="md:hidden px-4 py-3 bg-white border-b border-gray-200"
      >
        <div className="relative" ref={searchRef}>
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder={getTranslatedText("Buscar productos premium...", "Search premium products...")}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:border-transparent bg-white text-gray-900"
            value={searchTerm}
            onChange={handleSearch}
            onFocus={() => setShowSearchHistory(true)}
          />
          {showSearchHistory && searchHistory.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              <div className="p-3 border-b border-gray-200 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">{t.recentSearches}</span>
                <button
                  onClick={clearSearchHistory}
                  className="text-xs text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {t.clearHistory}
                </button>
              </div>
              {searchHistory.map((search, index) => (
                <button
                  key={index}
                  className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center"
                  onClick={() => selectSearchHistory(search)}
                >
                  <Clock className="h-4 w-4 mr-2 text-gray-400" />
                  {search}
                </button>
              ))}
            </div>
          )}
          {showSearchResults && searchResults.length > 0 && searchTerm.trim() !== '' && (
            <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
              {searchResults.map((product, index) => (
                <button
                  key={product.id}
                  className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center"
                  onClick={() => {
                    setSelectedProduct(product);
                    setSelectedSize('');
                    setSelectedColor('');
                    setQuantity(1);
                    setSelectedImageIndex(0);
                    setSearchTerm('');
                    setShowSearchResults(false);
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 object-contain mr-3 rounded border border-gray-200"
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/40x40/000000/FFFFFF?text=Img';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{product.name}</div>
                    <div className="text-xs text-gray-500">${product.price}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
{/* Dynamic Hero Section */}
<section className="relative w-full h-[90vh] min-h-[700px] overflow-hidden">
  {/* Fondo con movimiento sutil */}
  <div className="absolute inset-0">
    <div 
      className="absolute inset-0 bg-[url('https://djmag.com/sites/default/files/styles/djm_23_961x540_jpg/public/article/image/ymrzvgjnj4-1.jpeg.jpg?itok=n6murnBk')] bg-cover bg-center transition-transform duration-1000"
      style={{ transform: 'scale(1.05)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/90"></div>
    </div>
    
    {/* Partículas decorativas */}
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight
          }}
          animate={{
            opacity: [0, 0.2, 0],
            x: [
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth - 100,
              Math.random() * window.innerWidth + 100
            ],
            y: [
              -100,
              window.innerHeight + 100,
              window.innerHeight + 200
            ]
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{ 
            filter: 'blur(1px)',
            opacity: Math.random() * 0.3
          }}
        />
      ))}
    </div>
    
    {/* Líneas diagonales decorativas */}
    <div className="absolute inset-0 opacity-20 pointer-events-none">
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-white to-transparent transform rotate-1"></div>
      <div className="absolute top-2/3 right-0 w-full h-px bg-gradient-to-r from-transparent via-white to-transparent transform -rotate-1"></div>
    </div>
  </div>
  
  {/* Contenido principal con animaciones */}
  <div className="relative h-full flex items-center justify-center px-4">
    <div className="text-center max-w-4xl z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mb-8"
      >
        <div className="flex justify-center mb-6">
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
        </div>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-4 leading-none"
          style={{ 
            fontFamily: "'Playfair Display', serif",
            textShadow: '0 4px 20px rgba(0,0,0,0.3)',
            letterSpacing: '-0.03em'
          }}
        >
          <span className="relative">
            SGT
            <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-white/0 via-white/30 to-white/0"></span>
          </span>
          <span className="text-white/80 ml-2">world</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="text-2xl md:text-3xl text-gray-200 mb-12 max-w-2xl mx-auto font-light"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {getTranslatedText(
            'Moda premium seleccionada para el individuo exigente.',
            'Premium fashion curated for the discerning individual.'
          )}
        </motion.p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
        className="flex flex-col sm:flex-row justify-center gap-6"
      >
        <motion.button
          whileHover={{ 
            scale: 1.03,
            boxShadow: '0 10px 30px rgba(255,255,255,0.2)',
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => scrollToSection(productsSectionRef)}
          className="relative px-10 py-5 bg-white text-black rounded-full font-medium text-xl overflow-hidden group shadow-lg"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <span className="relative z-10 flex items-center">
            {t.shopNow}
            <motion.span 
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="ml-2"
            >
              →
            </motion.span>
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </motion.button>
        
        <motion.button
  whileHover={{ 
    scale: 1.03,
    boxShadow: '0 0 20px rgba(255,255,255,0.1)',
    transition: { duration: 0.2 }
  }}
  whileTap={{ scale: 0.95 }}
  onClick={() => scrollToSection(holidaySectionRef)}
  className="relative px-10 py-5 bg-transparent border border-white/30 text-white rounded-full font-medium text-xl overflow-hidden group backdrop-blur-sm cursor-pointer"
  style={{ fontFamily: "'Montserrat', sans-serif" }}
>
  <span className="relative z-10">{getTranslatedText('Colección Premium', 'Premium Collection')}</span>
  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</motion.button>
      </motion.div>
      
      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center"
          >
            <div className="w-1 h-3 bg-white/80 rounded-full"></div>
          </motion.div>
          <span className="mt-2 text-white/70 text-sm font-medium" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            {getTranslatedText('Explorar', 'Explore')}
          </span>
        </div>
      </motion.div>
    </div>
  </div>
  
  {/* Efecto de brillo al pasar el mouse */}
  <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shine"></div>
  </div>
</section>


<section ref={holidaySectionRef} className="py-16 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
  {/* Elementos decorativos de fondo */}
  <div className="absolute inset-0 opacity-5 pointer-events-none">
    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-black to-transparent rounded-full blur-3xl"></div>
    <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-l from-black to-transparent rounded-full blur-3xl"></div>
  </div>
  
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <div className="flex justify-center mb-6">
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-black/30 to-transparent"></div>
      </div>
      <motion.h2 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-4xl md:text-5xl font-light tracking-tight mb-4"
        style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '-0.02em' }}
      >
        {t.holidaySale}
      </motion.h2>
      <p className="text-gray-600 max-w-2xl mx-auto font-medium" style={{ fontFamily: "'Montserrat', sans-serif" }}>
        {getTranslatedText('Descubre nuestra selección premium de prendas exclusivas y diseños limitados', 'Discover our premium selection of exclusive pieces and limited designs')}
      </p>
    </motion.div>
    
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
      {holidaySaleProducts.map((product, index) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
          className="group cursor-pointer relative"
          onClick={() => {
            setSelectedProduct(product);
            setSelectedSize('');
            setSelectedColor('');
            setQuantity(1);
            setSelectedImageIndex(0);
          }}
        >
          {/* Tarjeta con diseño mejorado */}
          <div className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-1">
            {/* Imagen con efecto mejorado */}
            <div className="relative aspect-square bg-gray-50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.src = 'https://placehold.co/400x400/000000/FFFFFF?text=Premium';
                }}
              />
              {product.originalPrice > product.price && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg z-10"
                >
                  -{(100 - (product.price / product.originalPrice) * 100).toFixed(0)}%
                </motion.div>
              )}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                onClick={(e) => {
                  e.stopPropagation();
                  addToWishlist(product);
                }}
                className={`absolute top-3 right-3 p-2 rounded-full transition-colors shadow-sm z-10 ${
                  wishlistItems.find(item => item.id === product.id)
                    ? 'bg-red-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-red-500 hover:text-white'
                }`}
              >
                <Heart className="h-4 w-4" />
              </motion.button>
            </div>
            
            {/* Contenido con mejor jerarquía visual */}
            <div className="p-4">
              <div className="flex items-center mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-amber-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
              </div>
              <h3 
                className="font-medium text-sm line-clamp-2 min-h-[3rem] mb-1 group-hover:text-gray-800 transition-colors"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {product.name}
              </h3>
              <p className="text-xs text-gray-600 mb-2 font-medium">{product.brand}</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-lg font-bold text-gray-900">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-400 line-through ml-1">${product.originalPrice}</span>
                  )}
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + i * 0.1 }}
                      className={`w-1.5 h-1.5 rounded-full ${
                        i === 0 ? 'bg-amber-400' : 
                        i === 1 ? 'bg-amber-300' : 'bg-amber-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Efecto de brillo al pasar el mouse */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine"></div>
          </div>
        </motion.div>
      ))}
    </div>
    
    {/* Botón de ver todos mejorado */}
    <div className="text-center mt-12">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative px-8 py-3 bg-black text-white rounded-full font-medium text-lg overflow-hidden group shadow-lg"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <span className="relative">{t.shopAll}</span>
      </motion.button>
    </div>
  </div>
</section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="flex flex-wrap justify-center gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col items-center cursor-pointer"
              onClick={() => {
                setSelectedCategory(category.id);
                scrollToSection(getSectionRef(category.id));
              }}
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-20 h-20 rounded-full overflow-hidden border-2 transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'border-black'
                    : 'border-gray-300'
                }`}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/80x80/000000/FFFFFF?text=Img';
                  }}
                />
              </motion.div>
              <span className="mt-2 text-sm font-medium text-center">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
      <section ref={productsSectionRef} className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {Object.entries(productsByCategory).map(([categoryId, categoryProducts]) => (
  categoryProducts.length > 0 && (
    <div key={categoryId} className="mb-16">
      <div className="flex justify-between items-center mb-8">
        <h2
          className="text-2xl font-bold"
          ref={getSectionRef(categoryId)}
        >
          {categories.find(c => c.id === categoryId)?.name}
        </h2>
        {categoryProducts.length > (categoryId === 'tops' || categoryId === 'pants' ? 6 : 4) && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
            onClick={() => toggleViewAll(categoryId)}
            className="text-black hover:text-gray-700 font-medium transition-colors text-lg"
          >
            {viewAllStates[categoryId] ? t.viewLess : t.viewAll}
          </motion.button>
        )}
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {categoryProducts
          .slice(0, viewAllStates[categoryId] 
            ? categoryProducts.length 
            : (categoryId === 'tops' || categoryId === 'pants' ? 6 : 4)
          )
          .map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
              whileTap={{ scale: 0.98 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
              onClick={() => {
                setSelectedProduct(product);
                setSelectedSize('');
                setSelectedColor('');
                setQuantity(1);
                setSelectedImageIndex(0);
              }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              <div className="relative pt-[120%] sm:pt-[110%]">
                <img
                  src={hoveredProduct === product.id && product.images && product.images.length > 1
                    ? product.images[1]
                    : product.image}
                  alt={product.name}
                  className="absolute top-0 left-0 w-full h-full object-contain p-2 sm:p-3 transition-all duration-300"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/400x400/000000/FFFFFF?text=Premium';
                  }}
                />
                {product.originalPrice > product.price && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute top-2 left-2 bg-gray-800 text-white px-2 py-1 rounded-full text-[10px] font-medium z-10"
                  >
                    -{(100 - (product.price / product.originalPrice) * 100).toFixed(0)}%
                  </motion.div>
                )}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    addToWishlist(product);
                  }}
                  className={`absolute top-2 right-2 p-1 rounded-full transition-colors shadow-sm z-10 ${
                    wishlistItems.find(item => item.id === product.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'
                  }`}
                >
                  <Heart className="h-3 w-3 sm:h-4 sm:w-4" />
                </motion.button>
              </div>
              <div className="p-2 sm:p-3">
                <div className="flex items-center mb-1">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 sm:h-4 sm:w-4 ${
                          i < Math.floor(product.rating)
                            ? 'text-gray-800 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] sm:text-xs text-gray-600 ml-1">({product.reviews})</span>
                </div>
                <h3 className="font-medium text-[11px] sm:text-sm line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
                <p className="text-[10px] sm:text-xs text-gray-600 mb-1">{product.brand}</p>
                <div className="flex items-center">
                  <span className="text-sm font-medium">${product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-[10px] sm:text-xs text-gray-500 line-through ml-1">${product.originalPrice}</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
      </div>
      <div className="border-t border-gray-200 mt-12"></div>
    </div>
  )
))}
        </div>
      </section>
      {/* Viral Outfits Section */}
      {/* Viral Outfits Section */}
      <section ref={viralSectionRef} className="w-full bg-black py-24 relative overflow-hidden">
  <div className="absolute inset-0 opacity-5">
    <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-gray-800 to-transparent rounded-full mix-blend-overlay animate-pulse"></div>
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-l from-gray-900 to-transparent rounded-full mix-blend-overlay animate-pulse delay-700"></div>
  </div>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <div className="flex justify-center mb-6">
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
      </div>
      <motion.h2
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-5xl md:text-6xl font-bold tracking-tighter mb-4"
        style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '-0.025em' }}
      >
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-white">
          {t.viralOutfits}
        </span>
      </motion.h2>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Montserrat', sans-serif" }}>
        {getTranslatedText('Descubre los looks que están definiendo la moda urbana', 'Discover the looks that are defining urban fashion')}
      </p>
    </motion.div>
    
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {viralOutfits.map((image, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
          viewport={{ once: true }}
          whileHover={{ y: -8, transition: { duration: 0.3 } }}
          className="relative group overflow-hidden"
        >
          <div className="relative aspect-[9/13] bg-black">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
            <motion.img
              initial={{ scale: 1.05 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              src={image}
              alt={`Viral Outfit ${index + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.target.src = 'https://placehold.co/400x600/000000/FFFFFF?text=Viral+Outfit';
              }}
            />
            <div className="absolute bottom-4 left-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="bg-white bg-opacity-10 backdrop-blur-sm border border-white/20 rounded-lg p-3"
              >
                <span className="text-white font-medium text-sm" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                  {getTranslatedText(`Outfit #${index + 1}`, `Outfit #${index + 1}`)}
                </span>
              </motion.div>
            </div>
          </div>
          
          {/* Efecto de brillo al pasar el mouse */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shine"></div>
          </div>
        </motion.div>
      ))}
    </div>
    
    <div className="text-center mt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        viewport={{ once: true }}
        className="inline-block"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative px-8 py-4 bg-white text-black rounded-full font-medium text-lg overflow-hidden group"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </motion.button>
      </motion.div>
    </div>
  </div>
</section>
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center"
            onClick={() => setSelectedProduct(null)}
          >
            <div className="absolute inset-0 bg-black bg-opacity-75" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative max-w-6xl mx-auto bg-white rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto w-full m-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedProduct.name}</h2>
                    <p className="text-xl text-gray-600">{selectedProduct.brand}</p>
                  </div>
                  <motion.button
                    whileHover={{ rotate: 90, backgroundColor: '#f3f4f6' }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => setSelectedProduct(null)}
                    className="text-gray-400 hover:text-gray-600 p-2 rounded-full"
                  >
                    <X className="h-6 w-6" />
                  </motion.button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-200">
                      <img
                        src={selectedProduct.images ? selectedProduct.images[selectedImageIndex] : selectedProduct.image}
                        alt={selectedProduct.name}
                        className="w-full h-full object-contain p-8 cursor-zoom-in"
                        onClick={() => setZoomedImage(selectedProduct.images[selectedImageIndex])}
                        onError={(e) => {
                          e.target.src = 'https://placehold.co/600x600/000000/FFFFFF?text=Premium';
                        }}
                      />
                      <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white p-1 rounded-full">
                        <ZoomIn className="h-4 w-4" />
                      </div>
                    </div>
                    {selectedProduct.images && selectedProduct.images.length > 1 && (
                      <div className="grid grid-cols-5 gap-3">
                        {selectedProduct.images.map((img, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedImageIndex(index)}
                            className={`aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                              selectedImageIndex === index
                                ? 'border-black'
                                : 'border-gray-200 hover:border-gray-400'
                            }`}
                          >
                            <img
                              src={img}
                              alt={`View ${index + 1}`}
                              className="w-full h-full object-cover cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImageIndex(index);
                              }}
                              onError={(e) => {
                                e.target.src = 'https://placehold.co/100x100/000000/FFFFFF?text=Img';
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < Math.floor(selectedProduct.rating)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">({selectedProduct.reviews} {getTranslatedText('reseñas', 'reviews')})</span>
                      </div>
                      <div className="flex items-end space-x-4">
                        <span className="text-4xl font-bold text-gray-900">${selectedProduct.price}</span>
                        {selectedProduct.originalPrice > selectedProduct.price && (
                          <span className="text-xl text-gray-500 line-through">${selectedProduct.originalPrice}</span>
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="font-medium">{t.sku}:</span>
                        <span>SGT-{selectedProduct.id.toString().padStart(4, '0')}</span>
                      </div>
                    </div>
                    {selectedProduct.colors && selectedProduct.colorImages && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-medium text-gray-900">{t.color}</h3>
                        <div className="flex flex-wrap gap-3">
                          {selectedProduct.colors.map((color) => (
                            <button
                              key={color}
                              onClick={() => {
                                setSelectedColor(color);
                                const colorImage = selectedProduct.colorImages[color];
                                if (colorImage) {
                                  const imageIndex = selectedProduct.images?.findIndex(img => img === colorImage);
                                  if (imageIndex !== -1 && imageIndex !== undefined) {
                                    setSelectedImageIndex(imageIndex);
                                  }
                                }
                              }}
                              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                                selectedColor === color
                                  ? 'bg-black text-white shadow-md'
                                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                              }`}
                            >
                              {color}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {selectedProduct.sizes && selectedProduct.sizes.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-medium text-gray-900">{t.size}</h3>
                        <div className="flex flex-wrap gap-3">
                          {selectedProduct.category === 'shoes'
                            ? Array.from({ length: 9 }, (_, i) => i + 38).map((size) => (
                              <button
                                key={size}
                                onClick={() => setSelectedSize(size.toString())}
                                className={`w-12 h-12 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center ${
                                  selectedSize === size.toString()
                                    ? 'bg-black text-white shadow-md'
                                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                }`}
                              >
                                {size}
                              </button>
                            ))
                            : selectedProduct.sizes.map((size) => (
                              <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                                  selectedSize === size
                                    ? 'bg-black text-white shadow-md'
                                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                        </div>
                      </div>
                    )}
                    <div className="space-y-3">
                      <h3 className="text-lg font-medium text-gray-900">{t.quantity}</h3>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-12 text-center font-medium">{quantity}</span>
                          <button
                            onClick={() => setQuantity(quantity + 1)}
                            className="w-10 h-10 flex items-center justify-center text-gray-600 hover:bg-gray-100 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4 pt-4">
                      <div className="flex gap-4">
                        {(() => {
                          const hasVariants = (selectedProduct.sizes && selectedProduct.sizes.length > 0) ||
                            (selectedProduct.colors && selectedProduct.colorImages);
                          const isSizeSelected = !selectedProduct.sizes || selectedProduct.sizes.length === 0 || selectedSize;
                          const isColorSelected = !selectedProduct.colors || !selectedProduct.colorImages || selectedColor;
                          const isAddToCartDisabled = hasVariants && (!isSizeSelected || !isColorSelected);
                          return (
                            <>
                              <motion.button
                                whileHover={{ backgroundColor: isAddToCartDisabled ? '#9ca3af' : '#000000', y: isAddToCartDisabled ? 0 : -2 }}
                                whileTap={{ scale: isAddToCartDisabled ? 1 : 0.98 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                onClick={() => {
                                  if (!isSizeSelected) {
                                    alert(t.selectSize);
                                    return;
                                  }
                                  if (!isColorSelected) {
                                    alert(t.selectColor);
                                    return;
                                  }
                                  addToCart(selectedProduct);
                                  setSelectedProduct(null);
                                }}
                                className={`flex-1 py-4 rounded-lg font-medium text-lg transition-colors shadow-lg ${
                                  isAddToCartDisabled
                                    ? 'bg-gray-400 text-gray-300 cursor-not-allowed'
                                    : 'bg-black hover:bg-gray-800 text-white hover:shadow-xl'
                                }`}
                                disabled={isAddToCartDisabled}
                              >
                                {t.addToCart}
                              </motion.button>
                              <motion.button
                                whileHover={{ backgroundColor: isAddToCartDisabled ? '#9ca3af' : '#000000', y: isAddToCartDisabled ? 0 : -2 }}
                                whileTap={{ scale: isAddToCartDisabled ? 1 : 0.98 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className={`px-8 py-4 rounded-lg font-medium text-lg transition-colors shadow-lg ${
                                  isAddToCartDisabled
                                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                                    : 'bg-black hover:bg-gray-800 text-white hover:shadow-xl'
                                }`}
                                disabled={isAddToCartDisabled}
                              >
                                {t.buyNow}
                              </motion.button>
                            </>
                          );
                        })()}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        onClick={() => {
                          addToWishlist(selectedProduct);
                          setSelectedProduct(null);
                        }}
                        className={`flex items-center justify-center w-full py-3 rounded-lg font-medium transition-colors text-lg ${
                          wishlistItems.find(item => item.id === selectedProduct.id)
                            ? 'bg-red-500 text-white hover:bg-red-600'
                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                        }`}
                      >
                        <Heart className="h-5 w-5 mr-2" />
                        {wishlistItems.find(item => item.id === selectedProduct.id)
                          ? getTranslatedText('En lista de deseos', 'In Wishlist')
                          : getTranslatedText('Añadir a lista de deseos', 'Add to Wishlist')}
                      </motion.button>
                    </div>
                    <div className="pt-6 border-t border-gray-200">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{t.description}</h3>
                      <p className="text-gray-700 leading-relaxed">{selectedProduct.description}</p>
                    </div>
                    <div className="pt-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">{t.details}</h3>
                      <ul className="text-gray-700 space-y-2">
                        {selectedProduct.details.map((detail, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-gray-400 mr-3">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="mt-16 pt-8 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-gray-900">{t.reviews}</h3>
                    <button className="flex items-center text-gray-600 hover:text-black transition-colors">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      {t.writeReview}
                    </button>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl mb-8">
                    <h4 className="font-bold text-lg mb-4">{t.writeReview}</h4>
                    <div className="flex items-center mb-4">
                      <span className="text-sm text-gray-600 mr-4">
                        {getTranslatedText('Valoración:', 'Rating:')}
                      </span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="text-2xl"
                          >
                            <Star
                              className={`h-6 w-6 ${
                                star <= reviewRating
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      placeholder={getTranslatedText("Comparte tus pensamientos sobre este producto...", "Share your thoughts about this product...")}
                      className="w-full p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-gray-800 focus:border-transparent bg-white text-gray-900"
                      rows="4"
                    />
                    <div className="flex justify-end mt-4">
                      <motion.button
                        whileHover={{ backgroundColor: '#1a1a1a', y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        onClick={handleAddReview}
                        className="bg-black hover-bg-gray-800 text-white px-8 py-3 rounded-lg font-medium transition-colors shadow-lg hover:shadow-xl"
                        disabled={!reviewText.trim()}
                      >
                        {t.submitReview}
                      </motion.button>
                    </div>
                  </div>
                  <div className="space-y-8">
                    {Array.from({ length: Math.min(3, selectedProduct.reviews) }).map((_, index) => (
                      <div key={index} className="border-b border-gray-200 pb-8 last:border-b-0 last:pb-0">
                        <div className="flex items-center mb-4">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-5 w-5 ${
                                  i < Math.floor(selectedProduct.rating)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600 ml-3">{t.verifiedPurchase}</span>
                        </div>
                        <p className="text-gray-700 text-lg leading-relaxed">
                          {language === 'es'
                            ? "Calidad excepcional y ajuste perfecto. El material se siente premium y el diseño es atemporal. Recomiendo altamente este producto a cualquiera que busque moda de lujo."
                            : "Exceptional quality and fits perfectly. The material feels premium and the design is timeless. Highly recommend this product to anyone looking for luxury fashion."}
                        </p>
                        <div className="flex items-center justify-between mt-4">
                          <span className="text-sm text-gray-500">
                            {language === 'es' ? 'John D. • hace 2 semanas' : 'John D. • 2 weeks ago'}
                          </span>
                          <div className="flex items-center text-gray-500">
                            <Eye className="h-4 w-4 mr-1" />
                            <span className="text-sm">124 {t.views}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
            onClick={() => setZoomedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative max-w-4xl max-h-[90vh] p-4"
            >
              <img
                src={zoomedImage}
                alt="Zoomed product"
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
                onError={(e) => {
                  e.target.src = 'https://placehold.co/800x800/000000/FFFFFF?text=Zoomed+Image';
                }}
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute top-4 right-4 bg-white bg-opacity-20 text-white p-2 rounded-full hover:bg-opacity-30 transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomedImage(null);
                }}
              >
                <ZoomOut className="h-6 w-6" />
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isWishlistOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-hidden"
            onClick={() => setIsWishlistOpen(false)}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <h2 className="text-lg font-medium">{t.wishlist}</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => setIsWishlistOpen(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </motion.button>
                </div>
                <div className="flex-1 overflow-y-auto p-6">
                  {wishlistItems.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="text-center py-8"
                    >
                      <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600">{t.yourWishlist}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="space-y-4"
                    >
                      {wishlistItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
                          className="flex gap-4"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-contain p-2 rounded border border-gray-200"
                            onError={(e) => {
                              e.target.src = 'https://placehold.co/64x64/000000/FFFFFF?text=Item';
                            }}
                          />
                          <div className="flex-1">
                            <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
                            <p className="text-gray-800 font-medium">${item.price}</p>
                            {(item.selectedSize || item.selectedColor) && (
                              <p className="text-xs text-gray-600">
                                {item.selectedSize && `Talla: ${item.selectedSize}`}
                                {item.selectedColor && ` ${item.selectedSize ? '• ' : ''}Color: ${item.selectedColor}`}
                              </p>
                            )}
                            <div className="flex items-center justify-between mt-2">
                              {!item.outOfStock && (
                                <motion.button
                                  whileHover={{ backgroundColor: '#1a1a1a' }}
                                  whileTap={{ scale: 0.95 }}
                                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                  onClick={() => {
                                    addToCart(item);
                                    setIsWishlistOpen(false);
                                  }}
                                  className="text-xs bg-black text-white px-2 py-1 rounded"
                                >
                                  {getTranslatedText('Comprar', 'Buy')}
                                </motion.button>
                              )}
                              {item.outOfStock && (
                                <span className="text-xs text-red-500 font-medium">{t.outOfStock}</span>
                              )}
                              <motion.button
                                whileHover={{ color: '#ef4444' }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                onClick={() => removeFromWishlist(item.id)}
                                className="text-red-500 hover:text-red-700 text-xs font-medium"
                              >
                                {t.remove}
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 overflow-hidden"
            onClick={() => setIsCartOpen(false)}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40" />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                  <h2 className="text-lg font-medium">{t.shoppingCart}</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => setIsCartOpen(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-6 w-6" />
                  </motion.button>
                </div>
                <div className="flex-1 overflow-y-auto p-6">
                  {cartItems.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="text-center py-8"
                    >
                      <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600">{t.yourCart}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="space-y-4"
                    >
                      {cartItems.map((item, index) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 50 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
                          className="flex gap-4"
                        >
                          <img
                            src={item.displayImage || item.image}
                            alt={item.name}
                            className="w-16 h-16 object-contain p-2 rounded border border-gray-200"
                            onError={(e) => {
                              e.target.src = 'https://placehold.co/64x64/000000/FFFFFF?text=Item';
                            }}
                          />
                          <div className="flex-1">
                            <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
                            <p className="text-gray-800 font-medium">${item.price}</p>
                            {(item.selectedSize || item.selectedColor) && (
                              <p className="text-xs text-gray-600">
                                {item.selectedSize && `Talla: ${item.selectedSize}`}
                                {item.selectedColor && ` ${item.selectedSize ? '• ' : ''}Color: ${item.selectedColor}`}
                              </p>
                            )}
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-gray-600">
                                {t.qty} {item.quantity}
                              </span>
                              <motion.button
                                whileHover={{ color: '#ef4444' }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:text-red-700 text-xs font-medium"
                              >
                                {t.remove}
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
                {cartItems.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                    className="border-t border-gray-200 p-6"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-lg font-medium">{t.total}</span>
                      <span className="text-xl font-medium">${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <motion.button
                      whileHover={{
                        backgroundColor: '#1a1a1a',
                        y: -2,
                        transition: { duration: 0.2, ease: "easeOut" }
                      }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="w-full bg-black hover:bg-gray-800 text-white py-3.5 rounded-lg font-light tracking-wide transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      {t.proceedCheckout}
                    </motion.button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
        className="bg-black text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-light tracking-wider mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                SGT<span className="font-medium">world</span>
              </h3>
              <p className="text-gray-400">{t.premiumFashion}</p>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-gray-300">{t.customerService}</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">{t.contact}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t.returns}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t.privacyPolicy}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t.terms}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-gray-300">{t.information}</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">{t.shipping}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t.payment}</li>
                <li className="hover:text-white transition-colors cursor-pointer">{t.faq}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4 text-gray-300">{t.premiumAssurance}</h4>
              <div className="flex space-x-4 text-gray-400">
                <Truck className="h-6 w-6" />
                <Shield className="h-6 w-6" />
                <RotateCcw className="h-6 w-6" />
              </div>
              <p className="text-xs text-gray-500 mt-2">{t.expressDelivery}</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; 2025 SGTworld. {t.allRights}</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
};

export default App;
