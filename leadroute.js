const express = require("express");
const router = express.Router();

let leads = [
  {
    id: 1,
    name: "Test User",
    email: "test@gmail.com",
    source: "Website",
    status: "New",
    notes: "Demo Lead"
  }
];

// GET all leads
router.get("/", (req, res) => {
  res.json(leads);
});

// GET lead by ID
router.get("/:id", (req, res) => {
  const lead = leads.find(l => l.id == req.params.id);

  if (!lead) {
    return res.status(404).json({ message: "Lead not found" });
  }

  res.json(lead);
});

// ADD lead
router.post("/", (req, res) => {
  const newLead = {
    id: leads.length + 1,
    ...req.body
  };

  leads.push(newLead);

  res.status(201).json({
    message: "Lead Added",
    data: newLead
  });
});

// UPDATE lead
router.put("/:id", (req, res) => {
  const index = leads.findIndex(l => l.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Lead not found" });
  }

  leads[index] = {
    ...leads[index],
    ...req.body
  };

  res.json({
    message: `Lead ${req.params.id} Updated`,
    data: leads[index]
  });
});

// DELETE lead
router.delete("/:id", (req, res) => {
  leads = leads.filter(l => l.id != req.params.id);

  res.json({
    message: `Lead ${req.params.id} Deleted`
  });
});

module.exports = router;