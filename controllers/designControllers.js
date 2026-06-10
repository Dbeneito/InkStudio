const TattooDesign = require("../models/TattooDesign");


// Obtener todos los diseños
const getDesigns = async (req, res) => {
    try {
        const designs = await TattooDesign.find();

        res.status(200).json(designs);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Obtener un diseño por ID
const getDesignById = async (req, res) => {
    try {
        const design = await TattooDesign.findById(req.params.id);

        if (!design) {
            return res.status(404).json({
                message: "Diseño no encontrado"
            });
        }

        res.status(200).json(design);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Crear diseño
const createDesign = async (req, res) => {
    try {
        const design = await TattooDesign.create(req.body);

        res.status(201).json(design);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Actualizar diseño
const updateDesign = async (req, res) => {
    try {
        const design = await TattooDesign.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!design) {
            return res.status(404).json({
                message: "Diseño no encontrado"
            });
        }

        res.status(200).json(design);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Eliminar diseño
const deleteDesign = async (req, res) => {
    try {
        const design = await TattooDesign.findByIdAndDelete(req.params.id);

        if (!design) {
            return res.status(404).json({
                message: "Diseño no encontrado"
            });
        }

        res.status(200).json({
            message: "Diseño eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    getDesigns,
    getDesignById,
    createDesign,
    updateDesign,
    deleteDesign
};