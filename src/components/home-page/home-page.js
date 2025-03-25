import "./home-page.css";
import { v4 as uuidv4 } from "uuid";
import { useRef } from "react";
import Faq from "../Faqs/faqs";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useState, useEffect } from "react";
import { RiSubtractFill } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";
import { BestSeller } from "../bestsellers/bestseller";
import { Cart } from "../cart/cart";
import { CustomerReviews } from "../customerreviews/customerreview";
import { Customersignup } from "../customersignupp/customersignup";
import SearchBar from "../searchbar/searchbar";
import { CarouselContainer } from "../CarouselContainer/carousel";
import ReactPlayer from "react-player";
import Blog from "../Blogs/blogs";
import { fishProducts } from "../../App";
const settings = {
  dots: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  arrows: false,
};

// export const fishProducts = [
//   // Fish Category (5 items)
//   {
//     id: uuidv4(),
//     name: "Tuna / ట్యూనా",
//     category: "Fish",
//     stock: 15,
//     ratings: 4.2,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466488/fish-1_xw1n6l.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],

//     description: "Premium quality deep-sea Tuna fish.",
//     isAvailable: true,
    
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(),
//   },
//   {
//     id: uuidv4(),
//     name: "Pomfret / పప్లెట్",
//     category: "Fish",
//     stock: 10,
//     ratings: 4.7,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466488/fish-1_xw1n6l.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Delicious Pomfret, perfect for frying.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 600g
//   },
//   {
//     id: uuidv4(),
//     name: "Mackerel / బంగాడ",
//     category: "Fish",
//     stock: 12,
//     ratings: 4.1,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466488/fish-1_xw1n6l.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Fresh Mackerel, great for grilling.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 500g
//   },
//   {
//     id: uuidv4(),
//     name: "Sardine / సార్డిన్",
//     category: "Fish",
//     stock: 20,
//     ratings: 4.0,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466488/fish-1_xw1n6l.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Fresh sardines, high in Omega-3.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 500g
//   },

//   // Prawns Category (1 item)
//   {
//     id: uuidv4(),
//     name: "Tiger Prawns / టైగర్ ప్రాన్స్",
//     category: "Prawns",
//     stock: 10,
//     ratings: 4.8,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740544706/prawns_w79zni.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Jumbo Tiger Prawns, perfect for grilling.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 1kg
//   },

//   // Squid Category (1 item)
//   {
//     id: uuidv4(),
//     name: "Squid / స్క్విడ్",
//     category: "Squid",
//     stock: 10,
//     ratings: 4.3,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740807285/squid_1_am56i8.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Soft and tender squid rings.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 750g
//   },

//   // Lobster Category (1 item)
//   {
//     id: uuidv4(),
//     name: "Lobster / లాబస్టర్",
//     category: "Lobster",
//     stock: 5,
//     ratings: 4.8,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1741010891/lobstar_dizcxm.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Wild-caught lobster, best for fine dining.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 1.2kg
//   },

//   // Octopus Category (1 item)
//   {
//     id: uuidv4(),
//     name: "Octopus / ఆక్టోపస్",
//     category: "Octopus",
//     stock: 7,
//     ratings: 4.6,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740807285/octopus_zkvz91.webp",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Premium octopus, great for exotic dishes.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 1.5kg
//   },
//   {
//     id: uuidv4(),
//     name: "Lobster / లాబస్టర్",
//     category: "Lobster",
//     stock: 5,
//     ratings: 4.8,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1741010891/lobstar_dizcxm.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Wild-caught lobster, best for fine dining.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 1.2kg
//   },
//   {
//     id: uuidv4(),
//     name: "Lobster / లాబస్టర్",
//     category: "Lobster",
//     stock: 5,
//     ratings: 4.8,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1741010891/lobstar_dizcxm.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Wild-caught lobster, best for fine dining.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 1.2kg
//   },
//   {
//     id: uuidv4(),
//     name: "Lobster / లాబస్టర్",
//     category: "Lobster",
//     stock: 5,
//     ratings: 4.8,
//     images: [
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1741010891/lobstar_dizcxm.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466607/fish-2_crkqyb.jpg",
//       "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740466608/fish-3_mqhsjy.jpg",
//     ],
//     description: "Wild-caught lobster, best for fine dining.",
//     isAvailable: true,
//     quantity: 0,
//     quantityByWeight: [
//       { weight: "0.5kg", quantity: 0, price: 1100, id: uuidv4() },
//       { weight: "1kg", quantity: 0, price: 2200, id: uuidv4() },
//       { weight: "1.5kg", quantity: 0, price: 3300, id: uuidv4() },
//       { weight: "2kg", quantity: 0, price: 4400, id: uuidv4() },
//       { weight: "2.5kg", quantity: 0, price: 5500, id: uuidv4() },
//     ], // Default quantity 0

//     defaultPrice: 600,
//     defaultWeight: "0.5kg",
//     defaultWeightId: uuidv4(), // Default price set to 1.2kg
//   },
// ];

const categories = [
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740544706/freshwater_e8wimq.jpg",
    imageCategory: "Fish",
  },
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740544706/prawns_w79zni.jpg",
    imageCategory: "Prawns",
  },
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740544707/crab_mxo0i6.jpg",
    imageCategory: "Crab",
  },
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740807285/octopus_zkvz91.webp",
    imageCategory: "Octopus",
  },
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1740807285/squid_1_am56i8.jpg",
    imageCategory: "Squid",
  },
  {
    imageUrl:
      "https://res.cloudinary.com/ddjsaoac6/image/upload/v1741010891/lobstar_dizcxm.jpg",
    imageCategory: "Lobster",
  },
];

// console.log(fishProducts);

export const HomePage = (props) => {
  const scrollRef = useRef(null);
  const [selectedCatogery, setSelectedCategory] = useState(null);
  const [categories,setCategories]=useState(null)
  const [error,setError]=useState(null)


  const {
    cartList,
    setCartList,
    isCartOpened,
    setIsCartOpened,
    isSignup,
    setIsSignup,
    displayedPopupList,
    setDisplayedPopupList,
    displayedList,
    setDisplayedList,
    display,
    setDisplay,
  } = props;
  const [eachPrice, setEachPrice] = useState(null);
  const [eachId, setEachId] = useState(null);
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/categories");
        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }
        const data = await response.json();
        setCategories(data.categories);
      } catch (error) {
        setError(error.message);
      }
    };

    fetchCategories();
  }, []);

  const onClickCategory = (e) => {
    setSelectedCategory(e);
  };
  const onClickWeight = (e) => {
    // e.target.value=e.target.options[e.target.selectedIndex].weight
    const updatedPrice = displayedList.map((each) => {
      if (each.id === e.target.id) {
        return {
          ...each,
          
          defaultWeight: e.target.options[e.target.selectedIndex].textContent,
          defaultWeightId: parseInt(e.target.options[e.target.selectedIndex].id),
        };
      } else {
        return each;
      }
    });
    const updatedBestSeller=display.map(each=>{
      if (each.id===e.target.id){
        return {...each,defaultWeight:e.target.options[e.target.selectedIndex].textContent,defaultWeightId:e.target.options[e.target.selectedIndex].id}
      }
      else{
        return each
      }
    })

    setDisplayedList(updatedPrice);
    setDisplay(updatedBestSeller)
  };

  
  const onClickAdd = (e) => {
    const updatedQuantity = displayedList.map((each) => {
      if (each.id === e.target.id) {
        return {
          ...each,
          quantity: each.quantity + 1,
          quantityByWeight: each.quantityByWeight.map((weight) => {
            if (
              weight.weight === each.defaultWeight &&
              weight.id === each.defaultWeightId
            ) {
              return { ...weight, quantity: weight.quantity + 1 };
            } else {
              return weight;
            }
          }),
        };
      } else {
        return each;
      }
    });
    const updatedBestSeller=display.map(each=>{
      if (each.id===e.target.id){
        return {...each,quantity:each.quantity+1,quantityByWeight:each.quantityByWeight.map(weight=>{
          if (weight.id===each.defaultWeightId){
            return {...weight,quantity:weight.quantity+1}
          }
          else{
            return weight
          }
        })}
      }
      else{
        return each
      }
    })

    
    
    setDisplayedList(updatedQuantity);
    setDisplay(updatedBestSeller)
  };
  

  //   const quantityUpdate = displayedList.map((each) => {
  //     if (each.id === e.target.id) {
  //       return {
  //         ...each,
  //         defaultWeight: "1kg",
  //         quantity: 0,
  //         quantityByWeight: each.quantityByWeight.map((weight) => {
  //           if (weight.weight !== each.defaultWeight) {
  //             return { ...weight, quantity: 0 };
  //           } else {
  //             return weight;
  //           }
  //         }),
  //       };
  //     } else {
  //       return each;
  //     }
  //   });
  //   setDisplayedList(quantityUpdate);
  //   const isItemInCart = (cartList || []).find((each) => {
  //     if (
  //       each.id === e.target.id &&
  //       each.defaultWeight === e.target.dataset.key
  //     ) {
  //       return each;
  //     }
  //     return null;
  //   });
  //   if (isItemInCart) {
  //     const updatedCart = cartList.map((each) => {
  //       if (each.id === isItemInCart.id) {
  //         return {
  //           ...each,
  //           quantity:isItemInCart.map(weight=>{if (weight.id===each.defaultWeightId){
  //             return {...weight,quantity:weight.quantity+1}
  //         }
  //         else{
  //             return weight
  //         }
  //         }),
  //           quantityByWeight: each.quantityByWeight.map((weight) => {
  //             if (weight.weight === each.defaultWeight) {
  //               return { ...weight, quantity: weight.quantity + 1 };
  //             } else {
  //               return weight;
  //             }
  //           }),
  //         };
  //       }
  //     });
  //     setCartList(updatedCart);
  //   } else {
  //     const addNewItemToCart = displayedList.find(
  //       (each) => each.id === e.target.id
  //     );
  //     console.log(addNewItemToCart, "hi");
  //     if (addNewItemToCart) {
  //       setCartList((prev) => [...prev, addNewItemToCart]);
  //     }
  //   }
  // };
  const onClickAddToCart = (e) => {
    const updatedQuantity = displayedList.map((each) => {
      if (each.id === e.target.id && each.defaultWeight === e.target.dataset.key) {
        return {
          ...each,
          quantity: 0,
          defaultWeight: "0.5kg",
          // quantityByWeight: each.quantityByWeight.map((weight) =>
          //   weight.id === each.defaultWeightId
          //     ? { ...weight, quantity: 0 }
          //     : weight
          // ),
        };
      }
      return each;
    });
    const updatedBestSeller=display.map(each=>{
      if (each.id===e.target.id){
        return {...each,quantity:0,defaultWeight:"0.5kg"
          
        }}
      
      else{
        return each
      }
    })
  
    const isItemInCart = cartList.find(
      (each) => each.id === e.target.id && each.defaultWeight === e.target.dataset.key

    );
    const isItemInUpdated=displayedList.find(each=>each.id===e.target.id && each.defaultWeight===e.target.dataset.key)
    console.log("up",updatedQuantity)
    console.log("lol",isItemInUpdated)
    
console.log("Searching for ID:", e.target.id, "Weight:", e.target.dataset.key);

  
    if (isItemInCart) {
      // const updatedCart = cartList.map((each) => {
      //   if (each.id === e.target.id && each.defaultWeight === e.target.dataset.key) {
      //     return {
      //       ...each,
      //       quantity: isItemInCart.quantity+1,
      //       quantityByWeight: isItemInCart.quantityByWeight.map((weight) =>
      //         weight.id === isItemInCart.defaultWeightId && weight.weight===e.target.dataset.key
      //           ? { ...weight, quantity: weight.quantity+each.quantity }
      //           : weight
      //       ),
      //     };
      //   }
      //   return each;
      // });
      // setCartList(updatedCart);
    setCartList(prev=>prev.map(each=>{
      if (each.id===isItemInCart.id && each.defaultWeight===e.target.dataset.key){
        return {
          ...each,
          quantity:isItemInCart.quantity+isItemInUpdated.quantity,
          quantityByWeight:each.quantityByWeight.map(weight=>{
            if (weight.id===each.defaultWeightId && weight.weight===e.target.dataset.key){
              return {
                ...weight,quantity:weight.quantity+isItemInUpdated.quantity
              }
            }
            else{
              return weight
            }
          })
        }
      }
      else{
        return each
      }
    }))
    } else {
      const isItemInProduct = displayedList.find(
        (each) => each.id === e.target.id && each.defaultWeight === e.target.dataset.key
      
      );
      setCartList(prev=>[...prev,isItemInProduct])
  
      
    }
  
    setDisplayedList(updatedQuantity);
    setDisplay(updatedBestSeller)
  
  };
  const onClickSub=(e)=>{
    const updatedQuantity=displayedList.map(each=>{
      if (each.id===e.target.id && each.quantity>0){
        return {...each,quantity:each.quantity-1,quantityByWeight:each.quantityByWeight.map(weight=>{
          if (weight.id===Number(each.defaultWeightId)){
            return {...weight,quantity:weight.quantity-1}
          }
          else{
            return weight
          }
        })}
      }
      else{
        return each

      }
    })
    const updatedBestSeller=display.map(each=>{
      if (each.id===e.target.id && each.quantity>0){
        return {...each,quantity:each.quantity-1,
          quantityByWeight:each.quantityByWeight.map(weight=>{
            if (weight.id===each.defaultWeightId){
              return {...weight,quantity:weight.quantity-1}
            }
            else{
              return weight
            }
          })
        }
      }
      else{
        return each
      }
    })
    setDisplayedList(updatedQuantity)
    setDisplay(updatedBestSeller)
  }
  useEffect(()=>{
    console.log("hi",displayedList)
    console.log("bye",display)
  })
  
  console.log("quantity", displayedList);
  // const onClickSub = (e) => {
  //   const updatedQuantity = displayedList.map((each) => {
  //     if (each.id === e.target.id && each.quantity > 0) {
  //       const updatedItem = { ...each, quantity: each.quantity - 1 };

  //       return updatedItem;
  //     } else {
  //       return each;
  //     }
  //   });
  //   setDisplayedList(updatedQuantity);
  // };
console.log("category",selectedCatogery)
console.log("categories",categories)
  useEffect(() => {
    const filteredList = selectedCatogery
      ? (fishProducts||[]).filter((each) => each.category === selectedCatogery)
      : (fishProducts||[]);
    setDisplayedList(filteredList);
  }, [selectedCatogery]);


  // const onScrollLeft = () => {
  //     if (scrollRef.current) {
  //         const cardWidth = scrollRef.current.firstChild?.offsetWidth || 0;
  //         scrollRef.current.scrollLeft -= cardWidth;
  //     }
  // };

  // const onScrollRight = () => {
  //     if (scrollRef.current) {
  //         const cardWidth = scrollRef.current.firstChild?.offsetWidth || 0;
  //         scrollRef.current.scrollLeft += cardWidth;
  //     }
  // };
  const onScrollLeft = () => {
    scrollRef.current.scrollLeft -= 220;
  };
  const onScrollRight = () => {
    scrollRef.current.scrollLeft += 220;
  };

  return (
    <div className="main-container">
      {/*<img src="https://res.cloudinary.com/ddjsaoac6/image/upload/v1740719965/easy_qw4qsc.webp" className="easy-fish-image"/>*/}
      {/* <div className="video-container">
        <video
          autoPlay
          loop
          muted
          controls
          className="video"
          width="100%"
          height="auto"
        >
          <source
            src="https://res.cloudinary.com/ddjsaoac6/video/upload/v1741760981/hass_pg7pkt.mp4"
            type="video/mp4"
          />
        </video>
      </div> */}
      <CarouselContainer/>
      <h1>Category</h1>
      <div className="categories-container">
        {(categories||[]).map((each, index) => (
          <div
            className="category-card"
            key={index}
            onClick={() => onClickCategory(each.category_name)}
          >
            <img
              src={each.image}
              alt={each.category_name}
              className="category-img"
            />
            <h5 className="image-category">{each.category_name}</h5>
          </div>
        ))}
      </div>
      <SearchBar
        cartList={cartList}
        setCartList={setCartList}
        displayedList={displayedList}
        setDisplayedList={setDisplayedList}
        display={display}
        setDisplay={setDisplay}
      />

      {/* <BestSeller setCartList={setCartList} cartList={cartList} /> */}
      {/* <div className="slider-container"> */}
      {/* <button className="nav-btn" onClick={onScrollLeft}>&lt;</button> */}
      <div className="items-container">
        {displayedList.map((each, index) => {
          const {
            id,
            name,
            category,
            price,
            stock,
            images,
            description,
            isAvailable,
          } = each;
          return (
            <div className="item-card" key={index} id={each.id}>
              <div className="item-image">
                {
                  <Slider {...settings}>
                    {images.map((each, index) => (
                      <img src={each} alt={index} className="item-image" />
                    ))}
                  </Slider>
                }
              </div>

              <h4 className="item-name">
                <strong className="item-name">{name}</strong>
              </h4>
              {/* <h4>Category: <strong>{category}</strong></h4> */}

              <div className="fish-details-container">
                <h4>
                  Price: <strong>₹{each.defaultPrice}.00/kg</strong>
                </h4>
                <select onChange={onClickWeight} id={each.id}>
                  {each.quantityByWeight.map((weight) => (
                    <option
                      value={weight.price}
                      id={weight.id}
                      key={weight.weight}
                      
                    >
                      {weight.weight}
                    </option>
                  ))}
                </select>
              </div>
              <div className="fish-details-container">
              <h4>Total Price: <strong> ₹{(each.quantity * each.defaultPrice * (each.defaultWeight?parseFloat(each.defaultWeight.match(/[\d.]+/)):0))}</strong></h4>

                <h4>
                  Weight: <strong>{each.defaultWeight}</strong>
                </h4>
                {/* <h4>defaultWeightId:<strong>{each.defaultWeightId}</strong></h4> */}
              </div>
              <div className="quantity-item-item-container">
                <div className="quantity-container">
                  <div className="button-container">
                    <RiSubtractFill onClick={onClickSub} id={each.id} />
                  </div>
                  <h4 className="quantity-heading">
                    <strong className="quantity-heading">
                      {each.quantity}
                    </strong>
                  </h4>
                  <div className="button-container">
                    <IoMdAdd onClick={onClickAdd} id={each.id} />
                  </div>
                </div>
                <button
                  className="add-to-cart"
                  id={each.id}
                  data-key={each.defaultWeight}
                  onClick={onClickAddToCart}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <h1 className="home-title">🐟 Easy-Fish – Fresh Seafood, Delivered!</h1>

      <p className="home-text">
        Easy-Fish brings you the freshest, high-quality seafood straight from
        trusted fisheries. We ensure chemical-free, hygienically packed, and
        ready-to-cook seafood, delivered right to your doorstep.
      </p>

      <h2 className="home-subtitle">🌊 Why Choose Us?</h2>
      <p className="home-text">
        Our seafood is carefully sourced, ensuring the best taste and nutrition.
        With hygienic packaging and reliable delivery, we guarantee freshness in
        every bite.
      </p>

      <BestSeller
        setCartList={setCartList}
        cartList={cartList}
        display={display}
        setDisplay={setDisplay}
        displayedList={displayedList}
        setDisplayedList={setDisplayedList}
      />

      {/* <button className="nav-btn" onClick={onScrollRight}>&gt;</button> */}
      {/* </div> */}
      <CustomerReviews />
      <Faq />
      {isCartOpened && (
        <Cart cartList={cartList} setIsCartOpened={setIsCartOpened} />
      )}
      {/* <CustomerReviews/> */}
      <Blog/>
      {isSignup && <Customersignup setIsSignup={setIsSignup} />}
    </div>
  );
};
