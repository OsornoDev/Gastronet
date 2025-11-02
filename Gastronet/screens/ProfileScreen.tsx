// Perfil.tsx
import { useRouter } from 'expo-router';
import { getAuth, signOut } from 'firebase/auth';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
    Avatar,
    Button,
    DefaultTheme,
    Divider,
    Provider as PaperProvider,
    Text
} from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { app } from '../functions/src/firabaseConfig';
import CustomMenu from './MenuScreen';

const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: '#FFA726',
        accent: '#FFA726',
        background: '#F5F5DC',
        surface: '#FFF8E1',
        text: '#333',
        placeholder: '#888',
        error: '#D32F2F',
    },
};

export function ProfileScreen() {
    const router = useRouter();
    const auth = getAuth(app);
    const user = auth.currentUser;

    const handleLogout = async () => {
        try {
            await signOut(auth);
            router.replace('/login'); // Redirige al login al cerrar sesión
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        }
    };

    return (
        <PaperProvider theme={theme}>
            <SafeAreaProvider>
                <CustomMenu title="Perfil" />

                <View style={styles.container}>
                    <Avatar.Image
                        size={120}
                        source={{
                            uri:
                                user?.photoURL ||
                                'https://cdn-icons-png.flaticon.com/512/149/149071.png',
                        }}
                        style={styles.avatar}
                    />
                    <Text style={styles.name}>{user?.displayName || 'Usuario sin nombre'}</Text>
                    <Text style={styles.email}>{user?.email || 'Correo no disponible'}</Text>

                    <Divider style={styles.divider} />

                    {/* Botón actualizado para navegar a la pantalla de editar perfil */}
                    <Button
                        mode="contained"
                        style={styles.button}
                        onPress={() => router.push('/editprofile')} // Navega a /editprofile
                    >
                        Editar Perfil
                    </Button>

                    <Button
                        mode="outlined"
                        style={styles.buttonOutlined}
                        labelStyle={{ color: '#D32F2F' }}
                        onPress={handleLogout}
                    >
                        Cerrar Sesión
                    </Button>
                </View>
            </SafeAreaProvider>
        </PaperProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#F5F5DC',
    },
    avatar: {
        marginBottom: 16,
        backgroundColor: '#FFF8E1',
    },
    name: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    email: {
        fontSize: 14,
        color: '#666',
        marginBottom: 20,
    },
    divider: {
        width: '80%',
        height: 1,
        backgroundColor: '#E0E0E0',
        marginVertical: 20,
    },
    button: {
        width: '80%',
        marginBottom: 12,
        backgroundColor: '#FFA726',
    },
    buttonOutlined: {
        width: '80%',
        borderColor: '#D32F2F',
    },
});
