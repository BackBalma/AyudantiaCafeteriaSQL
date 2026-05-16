import { useDatabase } from '@/hooks/useDatabase';
import { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
export default function AgregarProducto() {
    const {
        createProducto
    } = useDatabase();
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [precio, setPrecio] = useState('');
    const [cantidad, setCantidad] = useState('');
    const agregarProductos = async () => {

        if (!nombre || !descripcion || !precio || !cantidad) {
            Alert.alert('Error', 'Completa todos los campos');
            return;
        }

        const precioNum = parseInt(precio);

        if (isNaN(precioNum)) {
            Alert.alert('Error', 'El precio debe ser un numero');
            return;
        }

        const cantidadNum = parseInt(cantidad);

        if (isNaN(cantidadNum)) {
            Alert.alert('Error', 'La cantidad debe ser un numero');
            return;
        }

        const id = await createProducto(
            nombre,
            descripcion,
            cantidadNum,
            precioNum
        );

        if (id) {
            Alert.alert(
                'Felicidades',
                'Se creo el producto de manera exitosa'
            );

            setNombre('');
            setDescripcion('');
            setCantidad('');
            setPrecio('');


        }
    };
    return (
        <View>
            <Text>Ola</Text>
            <TextInput
                placeholder='Nombre'
                value={nombre}
                onChangeText={setNombre}
                placeholderTextColor="#888"
            />
            <TextInput
                placeholder='Descripcion'
                value={descripcion}
                onChangeText={setDescripcion}
                placeholderTextColor="#888"
            />
            <TextInput
                placeholder='Precio'
                value={precio}
                onChangeText={setPrecio}
                placeholderTextColor="#888"
            />
            <TextInput
                placeholder='Cantidad Disponible'
                value={cantidad}
                onChangeText={setCantidad}
                placeholderTextColor="#888"
            />
            <View>
                <Button
                title='Agregar Producto'
                onPress={agregarProductos}/>
            </View>
        </View>
    )
}