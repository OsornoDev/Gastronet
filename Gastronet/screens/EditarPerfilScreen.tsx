import { useRouter } from 'expo-router';
import { getAuth, updateEmail, updateProfile } from 'firebase/auth';
import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Button, DefaultTheme, Provider as PaperProvider, Text, TextInput } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { app } from '../functions/src/firabaseConfig';

const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: '#FFA726',
        background: '#F5F5DC',
        surface: '#FFF8E1',
        text: '#333',
        placeholder: '#888',
    },
    };

    export default function EditarPerfilScreen() {
    const auth = getAuth(app);
    const router = useRouter();
    const user = auth.currentUser;

    const [displayName, setDisplayName] = useState(user?.displayName || '');
    const [email, setEmail] = useState(user?.email || '');
    const [saving, setSaving] = useState(false);

    const handleSaveProfile = async () => {
        if (!user) return;
        setSaving(true);

        try {
        await updateProfile(user, { displayName });
        if (email !== user.email) {
            await updateEmail(user, email);
        }

        Alert.alert('Perfil actualizado', 'Tu información se ha guardado correctamente.');
        router.replace('/profile');
        } catch (error: any) {
        console.error(error);
        Alert.alert('Error', error.message || 'No se pudo actualizar el perfil.');
        } finally {
        setSaving(false);
        }
    };

    return (
        <PaperProvider theme={theme}>
        <SafeAreaProvider>
            <View style={styles.container}>
            <Text style={styles.title}>Editar Perfil</Text>

            <TextInput
                label="Nombre completo"
                value={displayName}
                onChangeText={setDisplayName}
                mode="outlined"
                style={styles.input}
            />

            <TextInput
                label="Correo electrónico"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                mode="outlined"
                style={styles.input}
            />

            <Button
                mode="contained"
                onPress={handleSaveProfile}
                style={styles.button}
                loading={saving}
            >
                Guardar cambios
            </Button>

            <Button
                mode="outlined"
                onPress={() => router.back()}
                style={styles.cancelButton}
            >
                Cancelar
            </Button>
            </View>
        </SafeAreaProvider>
        </PaperProvider>
    );
    }

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F5F5DC',
        alignItems: 'center',
    },
    title: {
        fontSize: 22,
        marginVertical: 20,
        fontWeight: 'bold',
        color: '#FFA726',
    },
    input: {
        width: '100%',
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#FFA726',
        width: '100%',
        padding: 5,
        marginTop: 10,
    },
    cancelButton: {
        width: '100%',
        borderColor: '#D32F2F',
        marginTop: 10,
    },
    });
