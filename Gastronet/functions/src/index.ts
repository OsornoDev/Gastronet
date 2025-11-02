// functions/src/index.ts
import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import express, { Request, Response } from "express";
import cors from "cors";

// Inicializar Firebase Admin
admin.initializeApp();
const db = admin.firestore();

// Crear app de Express
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// 🔹 Endpoint de prueba
app.get("/hello", (req: Request, res: Response) => {
    return res.send("¡Hola desde la API!");
    });

    // 🔹 Recetas
    app.get("/recipes", async (req: Request, res: Response) => {
    try {
        const snapshot = await db.collection("recipes").get();
        const recetas = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return res.status(200).json(recetas);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al obtener recetas" });
    }
    });

    app.get("/recipes/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const doc = await db.collection("recipes").doc(id).get();

        if (!doc.exists) return res.status(404).json({ error: "Receta no encontrada" });

        return res.status(200).json({ id: doc.id, ...doc.data() });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al obtener receta" });
    }
    });

    app.post("/recipes", async (req: Request, res: Response) => {
    try {
        const { titulo, descripcion, imagen, ingredientes, pasos } = req.body;

        if (!titulo || !descripcion) return res.status(400).json({ error: "Faltan datos requeridos" });

        const nuevaReceta = { titulo, descripcion, imagen, ingredientes, pasos };
        const docRef = await db.collection("recipes").add(nuevaReceta);

        return res.status(201).json({ id: docRef.id, ...nuevaReceta });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al agregar receta" });
    }
    });

    // 🔹 Usuarios
    app.post("/users/register", async (req: Request, res: Response) => {
    try {
        const { email, password, nombre } = req.body;

        if (!email || !password || !nombre) {
        return res.status(400).json({ error: "Faltan datos requeridos" });
        }

        const userRecord = await admin.auth().createUser({
        email,
        password,
        displayName: nombre,
        });

        await db.collection("users").doc(userRecord.uid).set({
        nombre,
        email,
        favoritos: [],
        });

        return res.status(201).json({ uid: userRecord.uid, email, nombre });
    } catch (error: any) {
        console.error(error);
        return res.status(500).json({ error: error.message });
    }
    });

    // Login (nota: se recomienda usar Firebase Auth en frontend)
    app.post("/users/login", async (req: Request, res: Response) => {
    return res.status(501).json({ error: "Login se maneja mejor desde el cliente con Firebase Auth" });
    });

    app.get("/users/:id", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userDoc = await db.collection("users").doc(id).get();

        if (!userDoc.exists) return res.status(404).json({ error: "Usuario no encontrado" });

        return res.status(200).json({ id: userDoc.id, ...userDoc.data() });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al obtener usuario" });
    }
    });

    // 🔹 Favoritos
    app.get("/users/:id/favorites", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userDoc = await db.collection("users").doc(id).get();

        if (!userDoc.exists) return res.status(404).json({ error: "Usuario no encontrado" });

        const favoritos = userDoc.data()?.favoritos || [];
        return res.status(200).json(favoritos);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al obtener favoritos" });
    }
    });

    app.post("/users/:id/favorites", async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { recipeId } = req.body;

        await db.collection("users").doc(id).update({
        favoritos: admin.firestore.FieldValue.arrayUnion(recipeId),
        });

        return res.status(200).json({ message: "Receta agregada a favoritos" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al agregar favorito" });
    }
    });

    app.delete("/users/:id/favorites/:recipeId", async (req: Request, res: Response) => {
    try {
        const { id, recipeId } = req.params;

        await db.collection("users").doc(id).update({
        favoritos: admin.firestore.FieldValue.arrayRemove(recipeId),
        });

        return res.status(200).json({ message: "Receta eliminada de favoritos" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Error al eliminar favorito" });
    }
});

// Exportar app como función HTTPS
export const api = functions.https.onRequest(app);
