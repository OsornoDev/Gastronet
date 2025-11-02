// LoginScreen.tsx
import React, { useState } from 'react';
import { StyleSheet, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Text, Title, HelperText, Provider as PaperProvider, DefaultTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../functions/src/firabaseConfig';

// 🎨 Paleta de colores personalizada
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

    export function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const goToRegister = () => {
        router.push('/');
    };

    const handleLogin = async () => {
        const emailRegex = /\S+@\S+\.\S+/;
        const isEmailValid = emailRegex.test(email);
        const isPasswordValid = password.length >= 6;

        setEmailError(!isEmailValid);
        setPasswordError(!isPasswordValid);

        if (!isEmailValid || !isPasswordValid) {
        Alert.alert('Error', 'Por favor verifica tus credenciales');
        return;
        }

        try {
        await signInWithEmailAndPassword(auth, email, password);
        Alert.alert('Inicio de sesión exitoso', 'Bienvenido a GastroNet 🍽️', [
            { text: 'OK', onPress: () => router.push('/home') },
        ]);
        } catch (error: any) {
        console.error(error);
        Alert.alert('Error', 'Correo o contraseña incorrectos');
        }
    };

    return (
        <PaperProvider theme={theme}>
        <SafeAreaProvider>
            <ScrollView contentContainerStyle={styles.container}>
            <Title style={styles.title}>Iniciar Sesión</Title>

            <TextInput
                label="Correo electrónico"
                value={email}
                onChangeText={text => setEmail(text)}
                keyboardType="email-address"
                autoCapitalize="none"
                mode="outlined"
                style={styles.input}
            />
            {emailError && <HelperText type="error">Ingresa un correo válido</HelperText>}

            <TextInput
                label="Contraseña"
                value={password}
                onChangeText={text => setPassword(text)}
                secureTextEntry
                mode="outlined"
                style={styles.input}
            />
            {passwordError && <HelperText type="error">Contraseña inválida</HelperText>}

            <Button mode="contained" onPress={handleLogin} style={styles.button}>
                Iniciar Sesión
            </Button>

            <Text style={styles.registerText}>
                ¿No tienes cuenta?{' '}
                <Text style={styles.registerLink} onPress={goToRegister}>
                Regístrate
                </Text>
            </Text>
            </ScrollView>
        </SafeAreaProvider>
        </PaperProvider>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: '#F5F5DC' },
    title: { fontSize: 24, marginBottom: 20, textAlign: 'center', color: '#FFA726' },
    input: { marginBottom: 10 },
    button: { marginTop: 20, padding: 5, backgroundColor: '#FFA726' },
    registerText: { marginTop: 20, textAlign: 'center', color: '#333' },
    registerLink: { color: '#FFA726', fontWeight: 'bold' },
});
