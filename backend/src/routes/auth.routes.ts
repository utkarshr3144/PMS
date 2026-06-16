import express from "express";
import { signup } from "../controllers/auth.controllers";
import { prisma } from "../lib/prisma.ts"


const router = express.Router();

router.post("/store", async (req, res) => {
  const store = await prisma.store.create({
    data: {
      name: "Main Store",
      address: "Delhi",
      gstin: "GST123456"
    }
  });

  res.json(store);
});
router.post("/signup", signup);



export default router;