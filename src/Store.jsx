import React, { useState } from "react";

const Store = () => {
  const products = [
    { id: 1, name: "Wireless Mouse", price: 100 },
    { id: 2, name: "SD Card 128GB", price: 800 },
    { id: 3, name: "Earpod", price: 300 },
    { id: 4, name: "USB-C Cable 1M", price: 150 },
    { id: 5, name: "Universal Charger", price: 600 },
    { id: 6, name: "Wireless Keyboard", price: 550 },
    { id: 7, name: "HDMI Cable", price: 250 },
    { id: 8, name: "Webcam", price: 900 },
    { id: 9, name: "Bluetooth Speaker", price: 1200 },
  ];

  const [selectedProduct, setSelectedProduct] = useState({});
  const [number, setNumber] = useState(1);

  return (
    <div className="p-6 font-sans">
      <h1 className="text-2xl font-bold mb-2 text-teal-700">ร้าน IT</h1>
      <hr className="mb-4 border-teal-400" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                setSelectedProduct(p);
                setNumber(1);
              }}
              className={`p-4 rounded-xl shadow-md cursor-pointer text-white transition ${selectedProduct && selectedProduct.id === p.id
                ? "bg-teal-700 scale-105"
                : "bg-teal-600 hover:bg-teal-700"
                }`}
            >
              <h4 className="font-semibold text-lg">{p.name}</h4>
              <p>{p.price} บาท</p>
            </div>
          ))}
        </div>

        <div className="border-2 border-teal-400 rounded-xl p-4 bg-gray-50">
          <h2 className="font-semibold mb-2 text-lg text-teal-700">
            รายละเอียดสินค้า
          </h2>

          <p>ชื่อสินค้า: {selectedProduct ? selectedProduct.name : "-"}</p>
          <p>ราคา: {selectedProduct ? selectedProduct.price : 0} บาท</p>
          <button onClick={() => setNumber(number - 1)}>-</button>
          {number}
          <button onClick={() => setNumber(number + 1)}>+</button> <br />
          รวม: {selectedProduct.price * number} บาท <br />
          ส่วนลด: {(selectedProduct.price * number) > 1000 ? (selectedProduct.price * number) * 0.1 : 0} บาท <br />
          สุทธิ: {(selectedProduct.price * number) > 1000 ? (selectedProduct.price * number) - ((selectedProduct.price * number) * 0.1) : selectedProduct.price * number} บาท <br />
        </div>
      </div>
    </div>
  );
};

export default Store;
