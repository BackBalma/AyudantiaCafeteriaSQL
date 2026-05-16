import { Button, Pressable, StyleSheet, Text, View } from "react-native";
type Props = {
    id: number;
    nombre: string;
    precio: number;
    onPressUpdate: () => void;
    onPressDelete: () => void;
}

export default function ProductCard({ id, nombre, precio, onPressUpdate, onPressDelete }: Props) {
    return (
        <Pressable
            onPress={onPressUpdate}>
            <View style={styles.card}>
                <View style={styles.infoContainer}>
                    <Text>{id}</Text>
                    <Text>{nombre}</Text>
                    <Text>{precio}</Text>
                </View>
                <Button title="🗑️" onPress={onPressDelete} />
            </View>
        </Pressable>

    );
}
const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 12,
        marginHorizontal: 0,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 5,
        width: 180,
    },

    image: {
        width: 180,
        height: 180,
        borderRadius: 12,
    },

    infoContainer: {
        marginTop: 12,
        alignItems: "center",
    },

    nombre: {
        fontSize: 22,
        fontWeight: "bold",
    },

    precio: {
        marginTop: 6,
        fontSize: 18,
        color: "green",
    },
});