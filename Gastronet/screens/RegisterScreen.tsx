import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import { Button, DefaultTheme, HelperText, Provider as PaperProvider, Text, TextInput, Title } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { auth } from '../functions/src/firabaseConfig';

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

    export function RegisterScreen() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);

    const goToLogin = () => router.push('/login');

    const handleRegister = async () => {
        const emailRegex = /\S+@\S+\.\S+/;
        setEmailError(!emailRegex.test(email));
        setPasswordError(password !== confirmPassword || password.length < 6);

        if (emailError || passwordError || !name) {
        Alert.alert('Error', 'Por favor completa correctamente todos los campos');
        return;
        }

        try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCredential.user, { displayName: name });
        Alert.alert('Registro exitoso', `¡Bienvenido a GastroNet, ${name}! 🍽️`, [
            { text: 'OK', onPress: () => router.push('/login') },
        ]);
        } catch (error: any) {
        console.error(error);
        Alert.alert('Error', 'No se pudo registrar. Inténtalo más tarde.');
        }
    };

    return (
        <PaperProvider theme={theme}>
        <SafeAreaProvider>
            <ScrollView contentContainerStyle={styles.container}>
            <Title style={styles.title}>Registro en GastroNet</Title>

            <TextInput
                label="Nombre completo"
                value={name}
                onChangeText={setName}
                mode="outlined"
                style={styles.input}
            />

            <TextInput
                label="Correo electrónico"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                mode="outlined"
                style={styles.input}
            />
            {emailError && <HelperText type="error">Ingresa un correo válido</HelperText>}

            <TextInput
                label="Contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                mode="outlined"
                style={styles.input}
            />

            <TextInput
                label="Confirmar contraseña"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                mode="outlined"
                style={styles.input}
            />
            {passwordError && (
                <HelperText type="error">Las contraseñas no coinciden o son muy cortas</HelperText>
            )}

            <Button mode="contained" onPress={handleRegister} style={styles.button}>
                Registrarse
            </Button>

            <Text style={styles.loginText}>
                ¿Ya tienes una cuenta?{' '}
                <Text style={styles.loginLink} onPress={goToLogin}>
                Inicia sesión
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
    loginText: { marginTop: 20, textAlign: 'center', color: '#333' },
    loginLink: { color: '#FFA726', fontWeight: 'bold' },
});
