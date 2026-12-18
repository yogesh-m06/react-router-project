import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { CardFooter } from "react-bootstrap";
import Usefetch from "./Usefetch";
import { FaShoppingCart } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBack2Fill } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2'
import axios from "axios";

const Produatlist = () => {
  // const [product, setProduct] = useState([]);
  // const [error, setError] = useState("");
  // const [isloading, setIsloading] = useState(true);

  // useEffect(() => {
  //   fetch("http://localhost:5000/products", {
  //     method: "GET",
  //   })
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error("Failed to fetch products");
  //       }
  //       return response.json();
  //     })
  //     .then((data) => {
  //       setProduct(data);
  //     })
  //     .catch((error) => {
  //       setError(error.message);
  //     })
  //     .finally(() => {
  //       setIsloading(false);
  //     });
  // }, []);

  let navigate = useNavigate();

  let { product, error, isloading,setProduct} = Usefetch(
    "http://localhost:5000/products",
  );


  let Handledalete = (id)=>{
     
      axios.delete(`http://localhost:5000/products/${id}`)
    .then(()=>{
      Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success"
  });
});
    });
    let Newproductlist = product.filter((item) =>item.id !== id)
         setProduct(Newproductlist)
  }

  if (isloading) {
    return (
      <div>
        {" "}
        <h1>Loading...</h1>;
      </div>
    );
  } else {
    return (
      <div>
          <article>
           <h4>To Create new Product</h4>
              <Button variant="primary" onClick={()=>navigate("/Newproduct")}>Click Me!</Button>
          </article>

        <h1>Product List</h1>
        {product.length !== 0 && (
          <section className="products">
            {product.map((item) => (
              <Card
                key={item.id}
                style={{ width: "21rem" , marginTop:"20px" , paddingTop:"15px"}}
                className="product1"
              >
                <center>
                  <Card.Img
                    variant="top"
                    src={item.image}
                    style={{ width: "9rem", height: "12rem" }}
                  />
                </center>

                <Card.Body>
                  <Card.Title>{item.title}</Card.Title> 
                 <Card.Text>{item.description}</Card.Text>
                   <Card.Text>${item.price}</Card.Text>
                </Card.Body>

                <CardFooter
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Button variant="primary">
                    <FaShoppingCart />
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      navigate(`/UpDateProject/${item.id}`);
                    }}
                  >
                    <FaEdit />
                  </Button>
                  <Button variant="danger"  onClick={()=>{Handledalete(item.id)}}>
                    <RiDeleteBack2Fill />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </section>
        )}
        {error && <p>{error}</p>}
      </div>
    );
  }
};
export default Produatlist;
