import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Appbar, Card, Text } from 'react-native-paper';

export default function RecipeDetail() {
    const router = useRouter();
    const { receta } = useLocalSearchParams();
    const data = receta ? JSON.parse(receta as string) : null;

    if (!data) return <Text>Error al cargar la receta</Text>;

    return (
        <View style={styles.mainContainer}>
        <Appbar.Header style={styles.header}>
            <Appbar.BackAction onPress={() => router.back()} color="#fff" />
            <Appbar.Content title={data.titulo} titleStyle={{ color: '#fff' }} />
        </Appbar.Header>

        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>{data.titulo}</Text>
            <Text style={styles.description}>{data.descripcion}</Text>

            <Card style={styles.card}>
            <Card.Content>
                <Text style={styles.sectionTitle}> Ingredientes</Text>
                <View style={styles.listContainer}>
                {data.ingredientes.map((ing: string, i: number) => (
                    <Text key={i} style={styles.listItem}>• {ing}</Text>
                ))}
                </View>
            </Card.Content>
            </Card>

            <Card style={styles.card}>
            <Card.Content>
                <Text style={styles.sectionTitle}> Pasos</Text>
                <View style={styles.listContainer}>
                {data.pasos.map((paso: string, i: number) => (
                    <Text key={i} style={styles.stepItem}>{i + 1}. {paso}</Text>
                ))}
                </View>
            </Card.Content>
            </Card>
        </ScrollView>
        </View>
    );
    }

    const styles = StyleSheet.create({
    mainContainer: { flex: 1, backgroundColor: '#F9F6E8' },
    header: { backgroundColor: '#FFA726' },
    container: { flexGrow: 1, padding: 20, paddingTop: 10, backgroundColor: '#F9F6E8' },
    title: { color: '#E6891E', fontSize: 26, textAlign: 'center', fontWeight: 'bold', marginBottom: 6 },
    description: { textAlign: 'center', color: '#555', marginBottom: 20, fontSize: 15, lineHeight: 20 },
    sectionTitle: { color: '#E6891E', fontSize: 20, fontWeight: '600', marginBottom: 10 },
    card: { backgroundColor: '#FFF2CC', borderRadius: 12, marginBottom: 15, paddingHorizontal: 8, paddingVertical: 8 },
    listContainer: { gap: 5 },
    listItem: { fontSize: 16, color: '#3B3B3B', lineHeight: 20 },
    stepItem: { fontSize: 16, color: '#2F2F2F', marginBottom: 4, lineHeight: 20 },
});
