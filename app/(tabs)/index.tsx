import ProductCard from "@/components/productCard";
import { useDatabase } from "@/hooks/useDatabase";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";
export default function Index() {
  const [productos,setProductos]=useState<any[]>([]);
  const router = useRouter();
  const {
    getAllProduct,
    deleteProduct
  } = useDatabase();
  const cargarProductos= async ()=>{
    const resultados=await getAllProduct();
    setProductos(resultados);
  }
  const eliminarProducto= async(id:number)=>{
    const success = await deleteProduct(id);
    if(success){
      cargarProductos();
    }
  }
  useEffect(()=>{
    cargarProductos();
  })
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <FlatList
        data={productos}
        keyExtractor={(item)=>item.id.toString()}
        
        renderItem={({item}) =>(
          <View>
            <ProductCard
            id={item.id}
            nombre={item.nombre}
            precio={item.precio}
            onPressUpdate={()=>{
              console.log("amogus")
            }}
            onPressDelete={()=>eliminarProducto(parseInt(item.id))}
            />
          </View>
        )}
        numColumns={2}
      />
      <Text>Prueba de datos</Text>
    </View>
  );
}
