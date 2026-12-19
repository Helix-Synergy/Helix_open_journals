const express=require("express");
const router=express.Router();
const {GetJournalsForm,JournalsForm}=require("../controller/journalscontroller");
const requireAdmin = require("../middleware/requireAdmin");
router.post("/journalsform",JournalsForm);
router.get("/getjournalsform", requireAdmin, GetJournalsForm)
module.exports=router;