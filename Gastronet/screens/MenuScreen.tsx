// app/MenuScreen.tsx
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Appbar, IconButton, Modal, Portal } from 'react-native-paper';

const DrawerItem = ({
    label,
    icon,
    onPress,
    }: {
    label: string;
    icon: string;
    onPress: () => void;
    }) => (
    <TouchableOpacity onPress={onPress} style={styles.drawerItem}>
        <IconButton icon={icon} size={24} iconColor="#FFA726" />
        <Text style={styles.drawerLabel}>{label}</Text>
    </TouchableOpacity>
    );

    export default function MenuScreen({ title }: { title?: string }) {
    const router = useRouter();
    const [menuVisible, setMenuVisible] = useState(false);

    const navigateTo = (path: string) => {
        setMenuVisible(false);
        router.push(path as any);
    };

    return (
        <>
        <Appbar.Header style={styles.appbar}>
            <Appbar.Action icon="menu" color="#fff" onPress={() => setMenuVisible(true)} />
            <Appbar.Content title={title || 'GastroNet'} titleStyle={styles.appbarTitle} />
        </Appbar.Header>

        <Portal>
            <Modal
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            contentContainerStyle={styles.drawerContainer}
            >
            <View style={styles.drawerHeader}>
                <Text style={styles.drawerTitle}>Menú</Text>
            </View>

            <View style={styles.drawerSection}>
                <DrawerItem label="Inicio" icon="home" onPress={() => navigateTo('/home')} />
                <DrawerItem label="Favoritos" icon="heart" onPress={() => navigateTo('/favorites')} />
                <DrawerItem label="Perfil" icon="account" onPress={() => navigateTo('/profile')} />
                <DrawerItem label="Mis recetas" icon="chef-hat" onPress={() => navigateTo('/myrecipes')} />
            </View>
            </Modal>
        </Portal>
        </>
    );
}

const styles = StyleSheet.create({
    appbar: { backgroundColor: '#FFA726' },
    appbarTitle: { color: '#fff', fontWeight: 'bold', fontSize: 20 },
    drawerContainer: {
    backgroundColor: '#FFF8E1',
    marginTop: 60,
    marginLeft: 0,
    width: '75%',
    height: '100%',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    },
    drawerHeader: { backgroundColor: '#FFA726', padding: 20, borderTopRightRadius: 20 },
    drawerTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
    drawerSection: { marginTop: 16 },
    drawerItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 16 },
    drawerLabel: { fontSize: 16, color: '#333' },
});
