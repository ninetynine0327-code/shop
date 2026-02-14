import React, { useState } from 'react';

function ShoppingCart() {
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'เสื้อยืด Oversize', price: 350, quantity: 1 },
    { id: 2, name: 'หมวกแก๊ป', price: 250, quantity: 1 },
  ]);

  // 1. ฟังก์ชันเพิ่ม/ลดจำนวน
  const updateQuantity = (id, amount) => {
    setCartItems(cartItems.map(item =>
      item.id === id 
        ? { ...item, quantity: Math.max(1, item.quantity + amount) } 
        : item
    ));
  };

  // 2. ฟังก์ชันลบสินค้า
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // 3. คำนวณราคารวมทั้งหมด
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>ตะกร้าสินค้าของคุณ</h2>
      
      {/* เช็คเงื่อนไขถ้าตะกร้าว่าง (Conditional Rendering) */}
      {cartItems.length === 0 ? (
        <p>ไม่มีสินค้าในตะกร้า</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} style={{ borderBottom: '1px solid #ddd', padding: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <h4>{item.name}</h4>
                <p>ราคา: {item.price} บาท</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                <br />
                <button 
                  onClick={() => removeItem(item.id)}
                  style={{ color: 'red', marginTop: '10px', cursor: 'pointer' }}
                >
                  ลบรายการ
                </button>
              </div>
            </div>
          ))}

          <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <h3>ราคารวมทั้งหมด: {totalPrice.toLocaleString()} บาท</h3>
            <button style={{ padding: '10px 20px', backgroundColor: 'green', color: 'white', border: 'none', borderRadius: '5px' }}>
              ชำระเงิน
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ShoppingCart;