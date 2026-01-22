import React from 'react'
import {View,ActivityIndicator,PermissionsAndroid} from "react-native"
import { useEffect } from 'react'
import AsyncStorage  from '@react-native-async-storage/async-storage'
import SQLite from "react-native-sqlite-storage"
import Geolocation from "react-native-geolocation-service"
export default function Loading({navigation}) {
    let getpermission=async()=>{
        try{
        let per=await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        )
        if(per!=PermissionsAndroid.RESULTS.GRANTED){
              console.log("permission denied")
              return false
        }
        return true
    }catch(err){
       console.log(err)
    }
}
    let getloc=async ()=>{
        return new Promise((resolve,reject)=>{
         try{
         Geolocation.getCurrentPosition(pos=>{
         let {latitude,longitude}=pos.coords;
         resolve({latitude,longitude})
     
         })
     }catch(err){
         reject(err);
     }
        }) 
         }
    let syncdoctor=async(db1,latitude,longitude)=>{
        let url="http://10.0.2.2:3000/doctorinfo"
        let dt=await fetch(url,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                lat:latitude,lon:longitude
            })
        })
let data=await dt.json();
db1.transaction(tx=>{
tx.executeSql("CREATE TABLE IF NOT EXISTS DOCT (id INTEGER PRIMARY KEY AUTOINCREMENT,doctorid TEXT,name TEXT,number REAL,specialist TEXT,isActive INTEGER)")
for(const value of data){
        let isActive=value.isActive?1:0
        tx.executeSql("SELECT * FROM DOCT WHERE doctorid=?"
        ,[value.doctorid],(_,selectResult)=>{
            if(isActive==1){
        if(selectResult.rows.length>0){
            tx.executeSql("UPDATE DOCT SET name=?,number=?,isActive=? WHERE doctorid=?",[value.name,value.number,isActive,value.doctorid],(_,updateResult)=>{
                console.log("updated sucesfully",updateResult.rowsAffected)
            },(_,error)=>{
                console.log(error);
            })
        }
        else{
            tx.executeSql("INSERT INTO DOCT (doctorid,name,number,specialist,isActive) VALUES (?,?,?,?,?)",[value.doctorid,value.name,value.number,value.specialist,isActive],(_,result)=>{
                console.log("inserted succesfully",result.insertId)
            },(_,error)=>{
                console.log(error)
            })
        }
    }
    },(_,error)=>{
        console.log(error);

    })
}})
        }
let opendatabase=(name)=>{
    return new Promise((resolve,reject)=>{
        try{
    db1=SQLite.openDatabase({name:name,location:"default"},()=>{
        console.log("opened succesfully")
    },(error)=>{
        console.log(error)
    })
    resolve(db1)
}catch(error){
    reject(error);
}
})
}
    useEffect(()=>{
    let sync=async()=>{
        let per=await getpermission();
        if(!per) return;
        let {latitude,longitude}=await getloc();
        console.log(latitude);
        console.log(longitude);
        let db=await opendatabase("doctor"); 
        await syncdoctor(db,latitude,longitude);
        
    }
    let get=async()=>{
        let dt=await AsyncStorage.getItem("patientid")
        setInterval(async ()=>{
            await sync();
           },100000)
      if(dt){
            navigation.reset({
                index:0,
                routes:[{name:"home"}]
            })
        }
        else{
            navigation.reset({
                index:0,
                routes:[{name:"secndintro"}]
            }) 
        }
       }
       get();
    },[])
  return (
    <View className='flex justify-center'>
        <ActivityIndicator  className="mx-11" size={'large'} color="blue"/>
    </View>
  )
}
