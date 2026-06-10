const User = require("../models/User");
const jwt = require("jsonwebtoken");


// Generar token de acceso
const generateToken = (user) => {

    return jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        }
    );
};


// Generar refresh token
const generateRefreshToken = (user) => {

    return jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );
};


// Registro de usuario
const register = async (req, res) => {

    try {

        const user = await User.create(req.body);

        res.status(201).json({
            message: "Usuario registrado correctamente",
            user
        });

    } catch (error) {

        res.status(400).json({
            message: error.message
        });
    }
};


// Inicio de sesión
const login = async (req, res) => {

    try {

        const { username, password } = req.body;

        const user = await User.findOne({
            username
        });

        if (!user) {
            return res.status(401).json({
                message: "Usuario o contraseña incorrectos"
            });
        }


        const validPassword = await user.comparePassword(password);


        if (!validPassword) {
            return res.status(401).json({
                message: "Usuario o contraseña incorrectos"
            });
        }


        const token = generateToken(user);

        const refreshToken = generateRefreshToken(user);


        res.status(200).json({
            token,
            refreshToken
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


// Renovar token
const refresh = async (req, res) => {

    try {

        const { refreshToken } = req.body;


        if (!refreshToken) {
            return res.status(401).json({
                message: "Refresh token requerido"
            });
        }


        const data = jwt.verify(
            refreshToken,
            process.env.JWT_SECRET
        );


        const user = await User.findById(data.id);


        if (!user) {
            return res.status(404).json({
                message: "Usuario no encontrado"
            });
        }


        const newToken = generateToken(user);


        res.status(200).json({
            token: newToken
        });


    } catch (error) {

        res.status(401).json({
            message: "Refresh token inválido"
        });
    }
};


module.exports = {
    register,
    login,
    refresh
};