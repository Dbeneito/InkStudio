const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const app = require("../app");
const TattooDesign = require("../models/TattooDesign");
const User = require("../models/User");

let mongoServer;
let token;


beforeAll(async () => {

    mongoServer = await MongoMemoryServer.create();

    await mongoose.connect(mongoServer.getUri());


    await User.create({
        username: "adminDesign",
        password: "123456",
        role: "admin"
    });


    const loginResponse = await request(app)
        .post("/auth/login")
        .send({
            username: "adminDesign",
            password: "123456"
        });


    token = loginResponse.body.token;
});


afterEach(async () => {

    await TattooDesign.deleteMany();
});


afterAll(async () => {

    await User.deleteMany();

    await mongoose.connection.close();

    await mongoServer.stop();
});


// Crear diseño
test("Debe crear un diseño correctamente", async () => {

    const response = await request(app)
        .post("/designs")
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "Lobo",
            category: "animal"
        });


    expect(response.statusCode).toBe(201);
});


// Obtener diseños con usuario autenticado
test("Debe obtener los diseños", async () => {

    await TattooDesign.create({
        title: "Flor",
        category: "nature"
    });


    const response = await request(app)
        .get("/designs")
        .set("Authorization", `Bearer ${token}`);


    expect(response.statusCode).toBe(200);

    expect(response.body.length).toBe(1);
});


// Categoría incorrecta
test("No debe aceptar una categoría inválida", async () => {

    const response = await request(app)
        .post("/designs")
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "Figura",
            category: "cartoon"
        });


    expect(response.statusCode).toBe(400);
});


// Título demasiado corto
test("No debe aceptar un título corto", async () => {

    const response = await request(app)
        .post("/designs")
        .set("Authorization", `Bearer ${token}`)
        .send({
            title: "A",
            category: "symbol"
        });


    expect(response.statusCode).toBe(400);
});


// Eliminar diseño
test("Debe eliminar un diseño", async () => {

    const design = await TattooDesign.create({
        title: "Dragón",
        category: "animal"
    });


    const response = await request(app)
        .delete(`/designs/${design._id}`)
        .set("Authorization", `Bearer ${token}`);


    expect(response.statusCode).toBe(200);
});