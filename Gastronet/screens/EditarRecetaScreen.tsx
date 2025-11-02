import { useLocalSearchParams, useRouter } from "expo-router";
import { getAuth } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import {
    Appbar,
    Button,
    Card,
    DefaultTheme,
    Provider as PaperProvider,
    Text,
    TextInput,
} from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { db } from "../functions/src/firabaseConfig";

    const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: "#FFA726",
        accent: "#FFB74D",
        background: "#F5F5DC",
        surface: "#FFF8E1",
    },
    };

    export default function EditRecipeScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const recetaData = params.receta ? JSON.parse(params.receta as string) : null;

    const [titulo, setTitulo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [imagen, setImagen] = useState("");
    const [ingredientes, setIngredientes] = useState("");
    const [pasos, setPasos] = useState("");

    useEffect(() => {
        if (recetaData) {
        setTitulo(recetaData.titulo || "");
        setDescripcion(recetaData.descripcion || "");
        setImagen(recetaData.imagen || "");
        setIngredientes(recetaData.ingredientes?.join(", ") || "");
        setPasos(recetaData.pasos?.join(". ") || "");
        }
    }, [recetaData]);

    const actualizarReceta = async () => {
        const auth = getAuth();
        const user = auth.currentUser;

        if (!user) {
        alert("Debes iniciar sesión para editar esta receta.");
        return;
        }

        if (!titulo || !descripcion) {
        alert("Por favor llena todos los campos obligatorios.");
        return;
        }

        if (!recetaData?.id) {
        alert("No se encontró el ID de la receta a editar.");
        return;
        }

        const recetaActualizada = {
        titulo,
        descripcion,
        imagen: imagen || "https://picsum.photos/300/200",
        ingredientes: ingredientes.split(",").map((i) => i.trim()),
        pasos: pasos.split(".").map((p) => p.trim()).filter(Boolean),
        editadoEn: new Date(),
        };

        try {
        const recetaRef = doc(db, "recipes", recetaData.id); // usa el id real
        await updateDoc(recetaRef, recetaActualizada);
        alert("Receta actualizada con éxito");
        router.push("/myrecipes");
        } catch (error) {
        console.error("Error actualizando receta:", error);
        alert("No se pudo actualizar la receta");
        }
    };

    return (
        <PaperProvider theme={theme}>
        <SafeAreaProvider>
            <Appbar.Header style={{ backgroundColor: "#FFA726" }}>
            <Appbar.BackAction color="#fff" onPress={() => router.back()} />
            <Appbar.Content title="Editar Receta" titleStyle={{ color: "#fff" }} />
            </Appbar.Header>

            <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Editar receta</Text>

            <Card style={styles.card}>
                <Card.Content>
                <TextInput
                    label="Título de la receta"
                    value={titulo}
                    onChangeText={setTitulo}
                    mode="outlined"
                    style={styles.input}
                />
                <TextInput
                    label="Descripción"
                    value={descripcion}
                    onChangeText={setDescripcion}
                    mode="outlined"
                    multiline
                    style={styles.input}
                />
                <TextInput
                    label="URL de imagen (opcional)"
                    value={imagen}
                    onChangeText={setImagen}
                    mode="outlined"
                    style={styles.input}
                />
                <TextInput
                    label="Ingredientes (separados por comas)"
                    value={ingredientes}
                    onChangeText={setIngredientes}
                    mode="outlined"
                    multiline
                    style={styles.input}
                />
                <TextInput
                    label="Pasos (separados por punto)"
                    value={pasos}
                    onChangeText={setPasos}
                    mode="outlined"
                    multiline
                    style={styles.input}
                />

                <View style={styles.buttonContainer}>
                    <Button
                    mode="contained"
                    onPress={actualizarReceta}
                    buttonColor={theme.colors.primary}
                    textColor="#fff"
                    >
                    Actualizar receta
                    </Button>
                </View>
                </Card.Content>
            </Card>

            <Text style={styles.note}>
                * Los campos de ingredientes y pasos se separan por comas y puntos respectivamente.
            </Text>
            </ScrollView>
        </SafeAreaProvider>
        </PaperProvider>
    );
    }

    const styles = StyleSheet.create({
    container: { padding: 16, backgroundColor: "#F5F5DC" },
    title: { fontSize: 24, marginBottom: 16, textAlign: "center", color: "#FFA726" },
    card: { backgroundColor: "#FFF8E1", borderRadius: 12, padding: 8, elevation: 3 },
    input: { marginBottom: 12, backgroundColor: "#FFF" },
    buttonContainer: { marginTop: 8, alignItems: "center" },
    note: { marginTop: 16, fontSize: 12, textAlign: "center", color: "#000000ff" },
});
