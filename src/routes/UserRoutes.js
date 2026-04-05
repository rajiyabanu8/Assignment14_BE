const express = require('express');
const router = express.Router();
const{ getAllUsers,updateUser,deleteUser } = require('../controllers/UserController');
const { protect } = require('../middleware/Auth');

// router.post("/register",register);
// router.post("/login",login);
router.get("/getusers", protect, getAllUsers);
router.put("/updateuser/:id", protect, updateUser);
router.delete("/deleteuser/:id", protect, deleteUser);

module.exports = router;