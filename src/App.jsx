import React, { useState } from 'react';

// --- MOCK DATA ---
const MENU_ITEMS = [
  { id: 1, name: "Margherita Pizza", price: 18.99, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Double Smash Burger", price: 14.50, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Spicy Tuna Roll", price: 12.00, image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80" }
];

export default function BiteStreamMasterApp() {
  // --- MASTER STATE ---
  // This controls which screen we are looking at
  const [activeRole, setActiveRole] = useState('Customer'); 
  
  // This holds all live orders in the system
  const [globalOrders, setGlobalOrders] = useState([]);
  
  // Customer Cart State
  const [cart, setCart] = useState([]);

  // --- ACTIONS ---
  const handlePlaceOrder = () => {
    if (cart.length === 0) return alert("Cart is empty!");
    const newOrder = {
      id: Math.floor(Math.random() * 10000),
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price, 0),
      status: 'Placed', // Lifecycle: Placed -> Preparing -> Ready -> Picked Up -> Delivered
      time: new Date().toLocaleTimeString()
    };
    setGlobalOrders([newOrder, ...globalOrders]);
    setCart([]);
    alert("Order Placed Successfully! Switch to the Restaurant tab to see it.");
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setGlobalOrders(globalOrders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  // --- VIEWS ---
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      
      {/* ROLE SWITCHER NAVIGATION (For Prototype Demo Purposes) */}
      <div className="bg-slate-900 text-white p-3 sticky top-0 z-[100] flex justify-center gap-4 shadow-xl">
        {['Customer', 'Restaurant', 'Delivery'].map(role => (
          <button 
            key={role}
            onClick={() => setActiveRole(role)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${
              activeRole === role ? 'bg-orange-500 shadow-lg scale-105' : 'bg-slate-800 hover:bg-slate-700 text-gray-400'
            }`}
          >
            {role} View
          </button>
        ))}
      </div>

      <div className="max-w-5xl mx-auto p-6">
        
        {/* ============================== */}
        {/*        CUSTOMER VIEW           */}
        {/* ============================== */}
        {activeRole === 'Customer' && (
          <div className="animate-fade-in">
            <header className="flex justify-between items-center mb-8 border-b pb-4">
              <h1 className="text-3xl font-bold text-orange-600 flex items-center gap-2">
                <span className="material-symbols-outlined text-4xl">restaurant</span> BiteStream
              </h1>
              <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-xl font-bold flex items-center gap-2">
                <span className="material-symbols-outlined">shopping_cart</span> 
                Cart: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
              </div>
            </header>

            <h2 className="text-xl font-bold mb-4">Top Rated Near You</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {MENU_ITEMS.map(item => (
                <div key={item.id} className="bg-white rounded-2xl shadow-sm border p-4 flex flex-col">
                  <img src={item.image} className="w-full h-40 object-cover rounded-xl mb-4" alt={item.name} />
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <div className="mt-auto pt-4 flex justify-between items-center">
                    <span className="font-bold text-gray-700">${item.price}</span>
                    <button 
                      onClick={() => setCart([...cart, item])}
                      className="bg-orange-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-700"
                    >
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={handlePlaceOrder}
              className={`w-full py-4 rounded-2xl font-bold text-xl transition-all ${
                cart.length > 0 ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Checkout & Place Order
            </button>
          </div>
        )}

        {/* ============================== */}
        {/*       RESTAURANT VIEW          */}
        {/* ============================== */}
        {activeRole === 'Restaurant' && (
          <div className="animate-fade-in">
             <header className="mb-8 border-b pb-4">
              <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
                <span className="material-symbols-outlined text-4xl">storefront</span> Kitchen Dashboard
              </h1>
            </header>
            
            {globalOrders.filter(o => ['Placed', 'Preparing'].includes(o.status)).length === 0 ? (
              <p className="text-gray-500 text-center py-20 text-xl">No active orders right now.</p>
            ) : (
              <div className="grid gap-4">
                {globalOrders.filter(o => ['Placed', 'Preparing'].includes(o.status)).map(order => (
                  <div key={order.id} className="bg-white p-6 rounded-2xl shadow-md border-l-8 border-orange-500 flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Order #{order.id} • {order.time}</p>
                      <h3 className="font-bold text-xl mb-2">{order.items.length} Items (${order.total.toFixed(2)})</h3>
                      <ul className="text-gray-600 list-disc ml-5">
                        {order.items.map((item, i) => <li key={i}>{item.name}</li>)}
                      </ul>
                      <span className="inline-block mt-3 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-bold">
                        Status: {order.status}
                      </span>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      {order.status === 'Placed' && (
                        <button onClick={() => updateOrderStatus(order.id, 'Preparing')} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700">Accept & Prep</button>
                      )}
                      {order.status === 'Preparing' && (
                        <button onClick={() => updateOrderStatus(order.id, 'Ready')} className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700">Mark Ready for Pickup</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ============================== */}
        {/*     DELIVERY PARTNER VIEW      */}
        {/* ============================== */}
        {activeRole === 'Delivery' && (
          <div className="animate-fade-in">
            <header className="mb-8 border-b pb-4 flex justify-between items-center">
              <h1 className="text-3xl font-bold text-blue-800 flex items-center gap-2">
                <span className="material-symbols-outlined text-4xl">two_wheeler</span> Rider App
              </h1>
              <div className="flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-bold">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div> Online
              </div>
            </header>

            <h2 className="text-xl font-bold mb-4">Available Deliveries</h2>
            {globalOrders.filter(o => ['Ready', 'Picked Up'].includes(o.status)).length === 0 ? (
               <p className="text-gray-500 text-center py-20 text-xl">Searching for nearby orders...</p>
            ) : (
              <div className="grid gap-4">
                {globalOrders.filter(o => ['Ready', 'Picked Up'].includes(o.status)).map(order => (
                  <div key={order.id} className="bg-white p-6 rounded-2xl shadow-md border-l-8 border-blue-500 flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Order #{order.id}</p>
                      <h3 className="font-bold text-xl mb-1">Pickup from BiteStream Kitchen</h3>
                      <p className="text-gray-600">Earnings: ${(order.total * 0.15 + 2).toFixed(2)}</p>
                      <span className="inline-block mt-3 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-bold">
                        Status: {order.status}
                      </span>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      {order.status === 'Ready' && (
                        <button onClick={() => updateOrderStatus(order.id, 'Picked Up')} className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600">Confirm Pickup</button>
                      )}
                      {order.status === 'Picked Up' && (
                        <button onClick={() => updateOrderStatus(order.id, 'Delivered')} className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700">Mark Delivered</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}