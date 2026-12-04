const express = require("express");
const cors = require("cors");
require("dotenv").config();

const supabase = require("./supabase");

const app = express();

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Pet Adoption Portal Backend Running!");
});

// Test route
app.get("/api/test", (req, res) => {
    res.json({
        message: "Backend is connected successfully!"
    });
});

// Get all pets
app.get("/api/pets", async (req, res) => {

    const { data, error } = await supabase
        .from("pets")
        .select("*");

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.json(data);
});

// Get all adoption requests
app.get("/api/adoptions", async (req, res) => {

    const { data, error } = await supabase
        .from("adoption_requests")
        .select(`
            *,
            pets (
                name,
                breed,
                type
            )
        `);

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.json(data);
});

// Submit adoption request
app.post("/api/adoptions", async (req, res) => {

    const {
        full_name,
        email,
        phone,
        address,
        pet_id,
        reason
    } = req.body;

    if (!full_name || !email || !phone || !pet_id) {
        return res.status(400).json({
            error: "Please fill in all required fields."
        });
    }

    const { data, error } = await supabase
        .from("adoption_requests")
        .insert([
            {
                full_name,
                email,
                phone,
                address,
                pet_id,
                reason
            }
        ])
        .select();

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.status(201).json({
        message: "Adoption request submitted successfully!",
        data: data
    });
});

// Start server
// Update adoption request status
app.put("/api/adoptions/:id", async (req, res) => {

    const { status } = req.body;
    const { id } = req.params;

    if (!["Approved", "Rejected"].includes(status)) {
        return res.status(400).json({
            error: "Invalid status."
        });
    }

    const { data, error } = await supabase
        .from("adoption_requests")
        .update({ status: status })
        .eq("id", id)
        .select();

    if (error) {
        return res.status(500).json({
            error: error.message
        });
    }

    res.json({
        message: "Status updated successfully!",
        data: data
    });

});
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});