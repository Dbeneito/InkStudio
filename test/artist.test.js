const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const app = require("../app");
const TattooArtist = require("../models/TattooArtist");
const User = require("../models/User");

let mongoServer;
let token;


// Configuración de pruebas
beforeAll(async () => {

    mongoServer = await MongoMemoryServer.create();

    await mongoose.connect(mongoServer.getUri());


    await User.create({
        username: "adminTest",
        password: "123456",
        role: "admin"
    });


    const loginResponse = await request(app)
        .post("/auth/login")
        .send({
            username: "adminTest",
            password: "123456"
        });


    token = loginResponse.body.token;
});


afterEach(async () => {

    await TattooArtist.deleteMany();
});


afterAll(async () => {

    await User.deleteMany();

    await mongoose.connection.close();

    await mongoServer.stop();
});


// Crear tatuador correctamente
test("Debe crear un tatuador correctamente", async () => {

    const response = await request(app)
        .post("/artists")
        .set("Authorization", `Bearer ${token}`)
        .send({
            name: "Carlos",
            style: "realism",
            experience: 8
        });


    expect(response.statusCode).toBe(201);

    expect(response.body.name).toBe("Carlos");
});


// Obtener todos los tatuadores
test("Debe obtener todos los tatuadores", async () => {

    await TattooArtist.create({
        name: "Laura",
        style: "blackwork",
        experience: 6
    });


    const response = await request(app)
        .get("/artists");


    expect(response.statusCode).toBe(200);

    expect(response.body.length).toBe(1);
});


// Error por nombre corto
test("No debe crear un tatuador con nombre corto", async () => {

    const response = await request(app)
        .post("/artists")
        .set("Authorization", `Bearer ${token}`)
        .send({
            name: "A",
            style: "realism",
            experience: 5
        });


    expect(response.statusCode).toBe(400);
});


// Error por estilo inválido
test("No debe aceptar un estilo inválido", async () => {

    const response = await request(app)
        .post("/artists")
        .set("Authorization", `Bearer ${token}`)
        .send({
            name: "Pedro",
            style: "anime",
            experience: 5
        });


    expect(response.statusCode).toBe(400);
});


// Actualizar tatuador
test("Debe actualizar un tatuador", async () => {

    const artist = await TattooArtist.create({
        name: "Ana",
        style: "minimalist",
        experience: 3
    });


    const response = await request(app)
        .put(`/artists/${artist._id}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
            experience: 10
        });


    expect(response.statusCode).toBe(200);

    expect(response.body.experience).toBe(10);
});


// Eliminar tatuador
test("Debe eliminar un tatuador", async () => {

    const artist = await TattooArtist.create({
        name: "Luis",
        style: "traditional",
        experience: 12
    });


    const response = await request(app)
        .delete(`/artists/${artist._id}`)
        .set("Authorization", `Bearer ${token}`);


    expect(response.statusCode).toBe(200);
});