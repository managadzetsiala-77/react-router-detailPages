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


import { Link, useParams } from "react-router-dom"


const CadrDetails = () => {

let {id} = useParams()

const card = data.find((prod) => id == prod.id)
// console.log(card);


  return (
    <div>
      <h2>Detali pages</h2>
      <h3>Card id is : {id}</h3>
      <h3>card title: {card.title}</h3>
      <h3>card body: {card.body}</h3>
      <Link
        className="inline-block px-2 py-1 transition-all  bg-amber-300 border border-amber-300 rounded text-white  hover:bg-white hover:text-amber-300 capitalize"
        to={"/"}
      >
        go back
      </Link>
    </div>
  )
}

export default CadrDetails
