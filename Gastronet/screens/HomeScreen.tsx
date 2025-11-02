import { useRouter } from 'expo-router';
import { collection, deleteDoc, doc, getDocs, setDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, DefaultTheme, FAB, IconButton, PaperProvider, Searchbar, Text } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { auth, db } from '../functions/src/firabaseConfig';
import CustomMenu from './MenuScreen';

const theme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, primary: '#FFA726', background: '#F5F5DC', surface: '#FFF8E1' },
};

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [recetas, setRecetas] = useState<any[]>([]);
  const [favoritosIds, setFavoritosIds] = useState<string[]>([]);

  useEffect(() => {
    const cargarRecetas = async () => {
      const snapshot = await getDocs(collection(db, 'recipes'));
      setRecetas(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    cargarRecetas();
  }, []);

  useEffect(() => {
    const cargarFavoritos = async () => {
      if (!auth.currentUser) return;
      const snapshot = await getDocs(collection(db, `users/${auth.currentUser.uid}/favoritos`));
      const favIds = snapshot.docs.map(doc => doc.id);
      setFavoritosIds(favIds);
    };
    cargarFavoritos();
  }, []);

  const toggleFavorito = async (receta: any) => {
    if (!auth.currentUser) return;
    const favRef = doc(db, `users/${auth.currentUser.uid}/favoritos`, receta.id);
    if (favoritosIds.includes(receta.id)) {
      await deleteDoc(favRef);
      setFavoritosIds(favoritosIds.filter(fid => fid !== receta.id));
    } else {
      await setDoc(favRef, { recipeId: receta.id });
      setFavoritosIds([...favoritosIds, receta.id]);
    }
  };

  const abrirReceta = (receta: any) => {
    router.push({ pathname: '/recipe', params: { receta: JSON.stringify(receta) } });
  };

  const recetasFiltradas = recetas.filter(r =>
    (r.titulo + r.descripcion).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PaperProvider theme={theme}>
      <SafeAreaProvider>
        <CustomMenu title="GastroNet" />
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.header}>Bienvenido a GastroNet</Text>
          <Text style={styles.subtitle}>Descubre y comparte tus recetas favoritas</Text>

          <Searchbar
            placeholder="Buscar recetas..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchbar}
          />

          {recetasFiltradas.map((receta) => (
            <TouchableOpacity key={receta.id} onPress={() => abrirReceta(receta)} activeOpacity={0.9}>
              <Card style={styles.card}>
                <Card.Cover source={{ uri: receta.imagen }} style={styles.cardImage} />
                <Card.Content>
                  <Text style={styles.cardTitle}>{receta.titulo}</Text>
                  <Text>{receta.descripcion}</Text>
                </Card.Content>
                <Card.Actions>
                  <IconButton
                    icon={favoritosIds.includes(receta.id) ? 'heart' : 'heart-outline'}
                    iconColor={favoritosIds.includes(receta.id) ? '#D32F2F' : theme.colors.primary}
                    size={24}
                    onPress={(e) => { e.stopPropagation(); toggleFavorito(receta); }}
                  />
                </Card.Actions>
              </Card>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <FAB
          style={[styles.fab, { bottom: 80 }]}
          icon="plus"
          label="Nueva receta"
          onPress={() => router.push('/newrecipe')}
          color="#fff"
        />
      </SafeAreaProvider>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16, backgroundColor: '#F5F5DC' },
  header: { fontSize: 26, color: '#FFA726', textAlign: 'center', marginTop: 20, fontWeight: 'bold' },
  subtitle: { textAlign: 'center', color: '#666', marginBottom: 20 },
  searchbar: { marginBottom: 20, backgroundColor: '#FFF8E1', borderRadius: 12 },
  card: { marginBottom: 16, borderRadius: 16, backgroundColor: '#FFF8E1' },
  cardImage: { height: 160 },
  cardTitle: { color: '#FFA726', fontWeight: 'bold', marginBottom: 4 },
  fab: { position: 'absolute', right: 20, backgroundColor: '#FFA726' },
});
