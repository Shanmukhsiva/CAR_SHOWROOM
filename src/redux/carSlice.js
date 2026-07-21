import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cars: [
    { id: 1, name: "BMW M4", price: "₹75 Lakhs", offer: "10% OFF", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500" },
    { id: 2, name: "Audi RS7", price: "₹90 Lakhs", offer: "15% OFF", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500" },
    { id: 3, name: "Mercedes AMG", price: "₹1.2 Crore", offer: "20% OFF", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500" },
    { id: 4, name: "Tesla Model S", price: "₹1.1 Crore", offer: "12% OFF", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500" },
    { id: 5, name: "Lamborghini Huracan", price: "₹4 Crore", offer: "5% OFF", image: "https://www.indiacarnews.com/wp-content/uploads/2024/10/Upcoming-New-Cars-in-India.webp" },
    { id: 6, name: "Ferrari F8", price: "₹4.5 Crore", offer: "8% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6MoLKBakaaKwq2GvUr-VlHe7hDijt0zNUMbfzcPoKahIFWexb79sbkbA_&s=10" },
    { id: 7, name: "Porsche 911", price: "₹2 Crore", offer: "10% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMsfebGLqeVKBJkFsBh31IssXSYXeJp90iSjO67uMYnXeT0pOj9ZXsr30&s=10" },
    { id: 8, name: "Rolls Royce Ghost", price: "₹7 Crore", offer: "7% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCTmncHE3_aR0Uvoks3UAbSolffRth9WzqLHDC7nZvpNiQ3sghaa0q9fdE&s=10" },
    { id: 9, name: "Bentley Continental", price: "₹5 Crore", offer: "9% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQco30kSYfbPyuyywLBEq3i3Eb6GOhRzO--8InP279bCKPfK2viuz7H8cPA&s=10" },
    { id: 10, name: "Toyota Fortuner", price: "₹50 Lakhs", offer: "15% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHVADkN7jtbZLmqFv4Cg1v4xwLg7293V2s00NR86aqLSUAPfIdTwMoFEg&s=10" },
    { id: 11, name: "Mahindra Scorpio N", price: "₹25 Lakhs", offer: "18% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAbUeCUwyqIiIs5ArFQE4_wPjj5VFDOl9z4GJKycFqjg&s=10" },
    { id: 12, name: "Hyundai Creta", price: "₹20 Lakhs", offer: "12% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-DcL4fdfLPwsc-0DdqISiQhNq6DSZyhNN-8uT1Zc9aQ&s=10" },
    { id: 13, name: "Thor Rocks", price: "₹22 Lakhs", offer: "10% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRfC_CAcj1riltbU7vFY_Wg3umrBtdLx1V9qG8oRNUd8UZiu2RsE2a7OI&s=10" },
    { id: 14, name: "Honda City", price: "₹18 Lakhs", offer: "14% OFF", image: "https://static-cdn.cars24.com/prod/auto-news24-cms/cars24-blog-images/2026/03/01/139a5263-9208-4853-ab0d-29c8ae78cd27-complete-guide-to-buy-a-honda-city-.webp?w=356&dpr=2.625&optimize=low&format=auto&quality=50" },
    { id: 15, name: "Maruti Brezza", price: "₹14 Lakhs", offer: "20% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf8d0Qck8J0PL1U6jDYfq4Op6OiUjcM02aIiLRFPFZjG1gqsjCKfR7vGg&s=10" },
    { id: 16, name: "Tata Harrier", price: "₹28 Lakhs", offer: "11% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRsHAJdAH5P6vliJeUY4-KuOqzxjh9-sAOi3OQb6aOcQ&s=10" },
    { id: 17, name: "Jeep Compass", price: "₹35 Lakhs", offer: "13% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf8ID2yFSvgY66mf6Z3Nyn8LR_CMBR9cEXfgELExMFMw&s=10" },
    { id: 18, name: "MG Hector", price: "₹26 Lakhs", offer: "17% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2KlqkGZZvgTPMcR650gcyzRR_rq3bg6AJkhBzl5NSy7-EuVFeaalTgJY&s=10" },
    { id: 19, name: "Volvo XC90", price: "₹1.3 Crore", offer: "6% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_nwu3HgJvuaHxE533BlK3Kos0C2K0ZTejb5P0Xa8e0-XaD9pAs2maKvY&s=10" },
    { id: 20, name: "Range Rover Sport", price: "₹2.5 Crore", offer: "8% OFF", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzo9SnX2CxXHtl1ypN193RNVpIOLcXsluRNmVWe0AhLYB5wJYILfi8MLEf&s=10" }
  ]
};

const carSlice = createSlice({
  name: "cars",
  initialState,
  reducers: {},
});

export default carSlice.reducer;