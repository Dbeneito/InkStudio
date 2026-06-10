const express = require("express");

const {
    getDesigns,
    getDesignById,
    createDesign,
    updateDesign,
    deleteDesign
} = require("../controllers/designController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// Usuarios autenticados
router.get("/", authMiddleware, getDesigns);

router.get("/:id", authMiddleware, getDesignById);


// Administradores
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    createDesign
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateDesign
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteDesign
);


module.exports = router;