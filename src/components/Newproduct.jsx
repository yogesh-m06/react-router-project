import React, { useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Grid2 from "@mui/material/Grid";

const Newproduct = () => {
  let Paperstyle = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };

  let [NewProduct, setNewproduct] = useState({
    title: "",
    price: 500,
    description:
     "",
    category: "",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    rating: {
      rate: 0,
      count: 0,
    },
  });
  const handlechange = (e) => {
    let { value, name } = e.target;

    let fdName = name.split(".")[1];

    if (name.includes("rating.")) {
      setNewproduct({
        ...NewProduct,
        rating: {
          ...NewProduct.rating,
          [fdName]: Number(value),
        },
      });
    } else {
      setNewproduct({
        ...NewProduct,
        [name]: value,
      });
    }
  };
  let handleadd = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/products", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(NewProduct),
    }).then(() => {
      alert("Data Added sussesfully");
      setNewproduct({
        title: "",
        price: 500,
        description:
          "",
        category: "",
        image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
        rating: {
          rate: 0,
          count: 0,
        },
      });
    });
  };

  return (
    <div>
      <Paper elevation={20} style={Paperstyle}>
        <Typography variant="h5">Create The New Product</Typography>

        <Grid
          component="form"
          sx={{
            display: "grid",
            gap: "20px",
            marginTop: 1,
          }}
          onSubmit={handleadd}
        >
          <TextField
            value={NewProduct.title}
            name="title"
            label="Title"
            variant="outlined"
            fullWidth
            onChange={handlechange}
          />

          <TextField
            value={NewProduct.category}
            name="category"
            label="Category"
            variant="outlined"
            fullWidth
            onChange={handlechange}
          />
          <TextField
            value={NewProduct.description}
            name="description"
            label="Description"
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            onChange={handlechange}
          />

          <Grid2 container spacing={2}>
            <Grid2 size={6}>
              <TextField
                value={NewProduct.rating.rate}
                name="rating.rate"
                type="number"
                label="Rate"
                variant="outlined"
                fullWidth
                onChange={handlechange}
              />
            </Grid2>

            <Grid2 size={6}>
              <TextField
                value={NewProduct.rating.count}
                name="rating.count"
                type="number"
                label="Count"
                variant="outlined"
                fullWidth
                onChange={handlechange}
              />
            </Grid2>
          </Grid2>

          <Button variant="contained" fullWidth type="submit">
            Add
          </Button>
        </Grid>
      </Paper>
    </div>
  );
};

export default Newproduct;
