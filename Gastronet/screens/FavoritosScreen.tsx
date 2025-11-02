// app/favorites.tsx
import { getAuth } from 'firebase/auth';
import { collection, deleteDoc, doc, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { Card, IconButton, Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { db } from '../functions/src/firabaseConfig'; // 🔹 Asegúrate de que la ruta sea correcta
import MenuScreen from './MenuScreen'; // 🔹 Import correcto

export default function FavoritesScreen() {
  const [favoritos, setFavoritos] = useState<any[]>([]);
  const auth = getAuth();

  // Cargar favoritos desde Firestore
  useEffect(() => {
    const cargarFavoritos = async () => {
      if (!auth.currentUser) return;
      try {
        const favsRef = collection(db, `users/${auth.currentUser.uid}/favoritos`);
        const snapshot = await getDocs(favsRef);
        // Guardamos el ID del documento para poder eliminarlo después
        setFavoritos(snapshot.docs.map(doc => ({ idDoc: doc.id, ...doc.data() })));
      } catch (error) {
        console.error('Error cargando favoritos:', error);
      }
    };
    cargarFavoritos();
  }, []);

  // Función para eliminar un favorito
  const eliminarFavorito = async (idDoc: string) => {
    if (!auth.currentUser) return;
    try {
      await deleteDoc(doc(db, `users/${auth.currentUser.uid}/favoritos`, idDoc));
      setFavoritos(favoritos.filter(fav => fav.idDoc !== idDoc));
    } catch (error) {
      console.error('Error eliminando favorito:', error);
    }
  };

  return (
    <PaperProvider>
      <SafeAreaProvider>
        {/* Menú superior */}
        <MenuScreen title="Favoritos" />

        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Mis Favoritos</Text>

          {favoritos.length === 0 && <Text>No tienes favoritos aún.</Text>}

          {favoritos.map((receta) => (
            <Card key={receta.idDoc} style={styles.card}>
              <Card.Cover source={{ uri: receta.imagen }} />
              <Card.Content>
                <Text style={styles.cardTitle}>{receta.titulo}</Text>
                <Text>{receta.descripcion}</Text>
              </Card.Content>
              <Card.Actions>
                <IconButton
                  icon="heart"
                  iconColor="#FFA726"
                  size={24}
                  onPress={() => eliminarFavorito(receta.idDoc)}
                />
              </Card.Actions>
            </Card>
          ))}
        </ScrollView>
      </SafeAreaProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F5F5DC',
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    color: '#FFA726',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
    marginTop: 8,
  },
});
