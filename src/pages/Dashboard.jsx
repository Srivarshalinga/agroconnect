import { useState } from "react";
import { Container, Button, Card } from "react-bootstrap";

function Dashboard() {
  // Simulating user role (in real case, get this from backend authentication)
  const [userRole, setUserRole] = useState("farmer"); // Change to "buyer" for testing

  return (
    <Container className="mt-5">
      <h2>Welcome to Your Dashboard</h2>
      
      {userRole === "farmer" ? (
        // 🌱 Farmer's Dashboard
        <div>
          <Card className="mb-3 p-3">
            <h4>Farmer Panel</h4>
            <p>Upload and manage your crops.</p>
            <Button variant="success">Add New Crop</Button>
          </Card>
          <Card className="p-3">
            <h4>View Crop Prices</h4>
            <Button variant="info">Check Market Prices</Button>
          </Card>
        </div>
      ) : (
        // 🛒 Buyer's Dashboard
        <div>
          <Card className="mb-3 p-3">
            <h4>Buyer Panel</h4>
            <p>Browse and purchase crops.</p>
            <Button variant="primary">View Available Crops</Button>
          </Card>
          <Card className="p-3">
            <h4>Price Prediction</h4>
            <Button variant="info">Check Future Prices</Button>
          </Card>
        </div>
      )}
    </Container>
  );
}

export default Dashboard;
