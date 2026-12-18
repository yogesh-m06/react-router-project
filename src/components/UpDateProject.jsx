import React, { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Grid2 from "@mui/material/Grid";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Product from "./Product";

const UpDateProject = () => {
  let Paperstyle = {
    width: 400,
    margin: "20px auto",
    padding: "20px",
  };

  let [updateProduct, setUpdateproduct] = useState(null);
    
   let {id} = useParams()
   let navigate = useNavigate()
    useEffect(()=>{
         
      axios.get(`http://localhost:5000/products/${id}`)
      .then(res => setUpdateproduct(res.data))
      


    },[])
   
  const handlechange = (e) => {
    let { value, name } = e.target;

    let fdName = name.split(".")[1];

    if (name.includes("rating.")) {
      setUpdateproduct({
        ...updateProduct,
        rating: {
          ...updateProduct.rating,
          [fdName]: Number(value),
        },
      });
    } else {
      setUpdateproduct({
        ...updateProduct,
        [name]: value,
      });
    }
  };
  let handleupdate = (e) => {
    e.preventDefault();

    fetch(`http://localhost:5000/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(updateProduct),
    }).then(() => {
      alert(" Save sussesfully");
        navigate("/Product")
    });
  };
 
  if(updateProduct !==null ){
    return (
      <div>
        <Paper elevation={20} style={Paperstyle}>
          <Typography variant="h5">UpDate Product</Typography>
  
          <Grid
            component="form"
            sx={{
              display: "grid",
              gap: "20px",
              marginTop: 1,
            }}
            onSubmit={handleupdate}
          >
            <TextField
              value={updateProduct.title}
              name="title"
              label="Title"
              variant="outlined"
              fullWidth
              onChange={handlechange}
            />
  
            <TextField
              value={updateProduct.category}
              name="category"
              label="Category"
              variant="outlined"
              fullWidth
              onChange={handlechange}
            />
  
            <Grid2 container spacing={2}>
              <Grid2 size={6}>
                <TextField
                  value={updateProduct.rating.rate}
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
                  value={updateProduct.rating.count}
                  name="rating.count"
                  type="number"
                  label="Count"
                  variant="outlined"
                  fullWidth
                  onChange={handlechange}
                />
              </Grid2>
            </Grid2>
  
            <Button variant="contained" color="sucess" fullWidth type="submit">
              save
            </Button>
          </Grid>
        </Paper>
      </div>
    );
}
else{
  <div>Loding...</div>
}
};

export default UpDateProject;
