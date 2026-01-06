import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const AddProduct = ({ onAdd }) => {
  const [show, setShow] = useState(false);
  const [product, setProduct] = useState({
    title: "",
    FarmerName: "",
    stock: "",
    category: "",
    // type: "",
    expiry: "",
    image: "",  // ✅ Store image URL instead of file input
    price: "",
    // description: "",
    // keywords: "",
    // delivery: "yes",
  });
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  // const handleImageUpload = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     const imageUrl = URL.createObjectURL(file);
  //     setProduct((prev) => ({ ...prev, image: imageUrl }));
  //   }
  // };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file); // ✅ Convert image to Base64
      reader.onload = () => {
        setProduct((prev) => ({ ...prev, image: reader.result })); // ✅ Store Base64 in state
      };
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    if (!product.title || !product.price || !product.image) {
      alert("Please fill all required fields!"); // Prevent empty submissions
      return;
    }

    // ✅ Add product and update state
    onAdd(product);

    // ✅ Clear form fields
    setProduct({
      title: "",
      FarmerName: "",
      stock: "",
      category: "",
      // type: "",
      expiry: "",
      image: "",
      price: "",
      // description: "",
      // keywords: "",
      // delivery: "yes",
    });

    handleClose();
  };

  return (
    <>
      <Button variant="warning" onClick={handleShow}>
        Add New Product +
      </Button>
      
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Insert Your New Product 🌱</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Product Title:</Form.Label>
              <Form.Control type="text" name="title" value={product.title} onChange={handleChange} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Farmer Name:</Form.Label>
              <Form.Control type="text" name="FarmerName" value={product.FarmerName} onChange={handleChange} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Stock (in Quintal):</Form.Label>
              <Form.Control type="number" name="stock" value={product.stock} onChange={handleChange} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Category:</Form.Label>
              <Form.Control as="select" name="category" value={product.category} onChange={handleChange} required>
                <option value="">Select a Category</option>
                <option value="Fruits">Fruits</option>
                <option value="Vegetables">Vegetables</option>
                <option value="commodities">commodities</option>
                {/* <option value="Grains">others</option> */}
              </Form.Control>
            </Form.Group>
            {/* <Form.Group>
              <Form.Label>Type:</Form.Label>
              <Form.Control type="text" name="type" value={product.type} onChange={handleChange} required />
            </Form.Group> */}
            <Form.Group>
              <Form.Label>Expiry:</Form.Label>
              <Form.Control type="date" name="expiry" value={product.expiry} onChange={handleChange} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Image:</Form.Label>
              <Form.Control type="file" name="image" accept="image/*" onChange={handleImageUpload} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>MRP (Per kg):</Form.Label>
              <Form.Control type="number" name="price" value={product.price} onChange={handleChange} required />
            </Form.Group>
            {/* <Form.Group>
              <Form.Label>Description:</Form.Label>
              <Form.Control as="textarea" name="description" value={product.description} onChange={handleChange} required />
            </Form.Group> */}
            {/* <Form.Group>
              <Form.Label>Keywords:</Form.Label>
              <Form.Control type="text" name="keywords" value={product.keywords} onChange={handleChange} required />
            </Form.Group>
            <Form.Group>
              <Form.Label>Delivery:</Form.Label>
              <Form.Check type="radio" label="Yes" name="delivery" value="yes" checked={product.delivery === "yes"} onChange={handleChange} />
              <Form.Check type="radio" label="No" name="delivery" value="no" checked={product.delivery === "no"} onChange={handleChange} />
            </Form.Group> */}
            <Button variant="primary" type="submit">Insert</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AddProduct;
