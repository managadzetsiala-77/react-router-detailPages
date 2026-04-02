const data = [
  {
    id: 1,
    title: "Card title 1",
    body: "Product description 1",
  },
  {
    id: 2,
    title: "Card title 2",
    body: "Product description 2",
  },
  {
    id: 3,
    title: "Card title 3",
    body: "Product description 3",
  },
];

import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <ProductList />
    </div>
  );
}

function ProductList() {
  return (
    <div className="flex flex-wrap gap-4 bg-red-200 justify-center">
      {data.map((item) => {
        return <Product key={item.id} id={item.id} title={item.title} body={item.body} />;
      })}
    </div>
  );
}

function Product({ title, body, id }) {
  return (
    <>
      <div className="bg-gray-200 px-2 py-1 rounded">
        <h2 className="font-bold">{title}</h2>
        <h3 className="text-sm opacity-[0.5]">{body}</h3>
        <Link to={`/details/${id}`} className="text-sm text-blue-400">view detal</Link>
      </div>
    </>
  );
}
