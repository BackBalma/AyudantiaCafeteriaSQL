import * as SQLite from 'expo-sqlite';
import { useEffect, useState } from 'react';

interface Producto{
    id:number,
    nombre:string,
    descripcion:string,
    cantidadDisponible:number,
    precio:number
}
const conectarDB = async():Promise<SQLite.SQLiteDatabase | null>=>{
    const db = await SQLite.openDatabaseAsync('databaseName');
    await db.execAsync(
        `CREATE TABLE IF NOT EXISTS producto(
        id INTEGER PRIMARY KEY NOT NULL,
        nombre TEXT NOT NULL,
        descripcion TEXT NOT NULL,
        cantidadDisponible INTEGER NOT NULL,
        precio INTEGER NOT NULL
        )`
    );
    return db;
}
export function useDatabase(){
    const [db,setDb]=useState<SQLite.SQLiteDatabase|null>(null);
    const [error,setError]=useState<Error|null>(null);
    useEffect(()=>{
        const initializeDB = async ()=>{
            try
            {
                const database = await conectarDB();
                setDb(database);
                setError(null);
            } 
            catch (err)
            {
                setError(err as Error);
                console.error("Fallo la conexion: ", err)
            }
        };
        initializeDB();
    },[]);
    const createProducto = async(
        nombre:string,
        descripcion:string,
        cantidadDisponible:number,
        precio:number
    ):Promise<number|null>=>
    {
        if(!db) return null;
        try 
        {
            const result = await db.runAsync(
                'INSERT INTO producto(nombre,descripcion,cantidadDisponible,precio) VALUES (?,?,?,?)',
                nombre,
                descripcion,
                cantidadDisponible,
                precio
            )
            return result.lastInsertRowId;
        } 
        catch (err) 
        {
            console.error("Ocurrio un error en el ingreso de datos: ", err)
            return null;
        }
    }
    const getAllProduct = async() :Promise<Producto[]>=>{
        if(!db) return [];
        try{
            const result = await db.getAllAsync<Producto>('SELECT * FROM producto;');
            return result;
        }
        catch(err){
            console.error("Ocurrio un error: ", err)
            return [];
        }
    }
    const getProductById= async (id:number):Promise<Producto|null>=>{
        if(!db) return null;
        try{
            const result= await db.getFirstAsync<Producto>(
                'SELECT * FROM producto WHERE id=?',id
            );
            return result || null;
        }
        catch(err){
            console.error("Ocurrio un error: ", err)
            return null;
        }
    }
    const updateProduct = async (id:number,nombre:string,descripcion:string,cantidadDisponible:number,precio:number):Promise<boolean> =>{
        if(!db) return false;
        try{
            await db.runAsync(
                'UPDATE producto SET nombre=?, descripcion=?, cantidadDisponible=?, precio=? WHERE id=?',
                nombre,
                descripcion,
                cantidadDisponible,
                precio,
                id
            );
            return true;
        }
        catch(err){
            console.error("Ocurrio un error: ", err)
            return false;
        }
    }
    const deleteProduct = async (id:number):Promise<boolean>=>{
        if(!db) return false;
        try{
            await db.runAsync(
                'DELETE FROM producto WHERE id=?',
                id
            );
            return true;
        }
        catch(err){
            console.error("Ocurrio un error eliminando: ", err)
            return false;
        }
    }
    return {
        db,
        error,
        createProducto,
        getAllProduct,
        getProductById,
        updateProduct,
        deleteProduct
    };
}