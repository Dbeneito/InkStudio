const TattooArtist = require("../models/TattooArtist");


// Obtener todos los tatuadores
const getArtists = async (req, res) => {
    try {
        const artists = await TattooArtist.find();

        res.status(200).json(artists);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Obtener un tatuador por ID
const getArtistById = async (req, res) => {
    try {
        const artist = await TattooArtist.findById(req.params.id);

        if (!artist) {
            return res.status(404).json({
                message: "Tatuador no encontrado"
            });
        }

        res.status(200).json(artist);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Crear tatuador desde API
const createArtist = async (req, res) => {
    try {
        const artist = await TattooArtist.create(req.body);

        res.status(201).json(artist);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Actualizar tatuador
const updateArtist = async (req, res) => {
    try {
        const artist = await TattooArtist.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!artist) {
            return res.status(404).json({
                message: "Tatuador no encontrado"
            });
        }

        res.status(200).json(artist);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// Eliminar tatuador
const deleteArtist = async (req, res) => {
    try {
        const artist = await TattooArtist.findByIdAndDelete(req.params.id);

        if (!artist) {
            return res.status(404).json({
                message: "Tatuador no encontrado"
            });
        }

        res.status(200).json({
            message: "Tatuador eliminado correctamente"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Vista de listado de tatuadores
const artistView = async (req, res) => {
    try {
        const artists = await TattooArtist.find();

        res.render("artists", {
            artists
        });

    } catch (error) {
        res.status(500).send(error.message);
    }
};


// Vista formulario crear tatuador
const createArtistView = (req, res) => {
    res.render("createArtist");
};


// Crear tatuador desde formulario Pug
const createArtistForm = async (req, res) => {
    try {
        await TattooArtist.create(req.body);

        res.redirect("/artists/view");

    } catch (error) {
        res.status(400).send(error.message);
    }
};


module.exports = {
    getArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist,
    artistView,
    createArtistView,
    createArtistForm
};