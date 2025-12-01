import express from "express"
const router = express.Router()

router.get('/', (req,res) =>
res.send("homepage"))
router.get('/about', (req,res) =>
res.send("aboutpage") )

export default router