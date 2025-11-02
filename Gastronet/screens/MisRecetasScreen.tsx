import { useRouter } from "expo-router";
import { getAuth } from "firebase/auth";
import { collection, deleteDoc, doc, getDocs, query, where } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet } from "react-native";
import { Card, IconButton, Provider as PaperProvider, Text } from "react-native-paper";
import { db } from "../functions/src/firabaseConfig";
import MenuScreen from "./MenuScreen";

export default function MisRecetasScreen() {
    const [recetas, setRecetas] = useState<any[]>([]);
    const auth = getAuth();
    const router = useRouter();

    // Cargar las recetas creadas por el usuario actual
    const cargarRecetas = async () => {
        const user = auth.currentUser;
        if (!user) {
        console.log("No hay usuario autenticado");
        return;
        }

        try {
        const q = query(collection(db, "recipes"), where("userId", "==", user.uid));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setRecetas(data);
        } catch (error) {
        console.error("Error cargando recetas:", error);
        }
    };

    // Eliminar receta 
    const eliminarReceta = async (id: string) => {
        Alert.alert("Confirmar eliminación", "¿Deseas eliminar esta receta?", [
        { text: "Cancelar", style: "cancel" },
        {
            text: "Eliminar",
            style: "destructive",
            onPress: async () => {
            try {
                await deleteDoc(doc(db, "recipes", id));
                Alert.alert("Éxito", "Receta eliminada correctamente");
                cargarRecetas();
            } catch (error) {
                console.error("Error eliminando receta:", error);
                Alert.alert("Error", "No se pudo eliminar la receta.");
            }
            },
        },
        ]);
    };

    useEffect(() => {
        cargarRecetas();
    }, []);

    return (
        <PaperProvider>
        <MenuScreen title="Mis Recetas" />
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Mis Recetas</Text>

            {recetas.length === 0 && (
            <Text style={styles.noRecipes}>Aún no has creado ninguna receta.</Text>
            )}

            {recetas.map((receta) => (
            <Card key={receta.id} style={styles.card}>
                <Card.Cover source={{ uri: receta.imagen }} />
                <Card.Title
                title={receta.titulo}
                subtitle={receta.descripcion}
                titleStyle={styles.cardTitle}
                subtitleStyle={styles.cardSubtitle}
                />
                <Card.Actions style={styles.actions}>
                <IconButton
                    icon="pencil"
                    iconColor="#FFA726"
                    size={24}
                    onPress={() =>
                    router.push({
                        pathname: "/recipeedit",
                        params: { receta: JSON.stringify(receta) },
                    })
                    }
                />
                <IconButton
                    icon="delete"
                    iconColor="red"
                    size={24}
                    onPress={() => eliminarReceta(receta.id)}
                />
                </Card.Actions>
            </Card>
            ))}
        </ScrollView>
        </PaperProvider>
    );
    }

    const styles = StyleSheet.create({
    container: { padding: 16, backgroundColor: "#FFF8E1" },
    title: { fontSize: 24, color: "#E6891E", textAlign: "center", marginBottom: 16 },
    card: { backgroundColor: "#FFF2CC", marginBottom: 16, borderRadius: 10 },
    cardTitle: { color: "#FFA726", fontWeight: "bold" },
    cardSubtitle: { color: "black" },
    actions: { justifyContent: "flex-end" },
    noRecipes: { textAlign: "center", color: "#777", marginTop: 20 },
});
