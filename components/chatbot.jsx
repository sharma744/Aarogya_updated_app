import React, { useEffect, useState,useCallback} from "react";
import { View, Text, Button, ActivityIndicator, Alert,StyleSheet,TextInput,FlatList,TouchableOpacity} from "react-native";
import RNFS from "react-native-fs";
import {useFocusEffect} from "@react-navigation/native"
import { InferenceSession, Tensor } from "onnxruntime-react-native";
import SQLite from "react-native-sqlite-storage"
import { SafeAreaView } from "react-native-safe-area-context";
export default function Chatbot(){
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [data,setdata]=useState([])
  let [vectors,setvct]=useState([]);
  const MODEL_URL = "http://10.0.2.2:3000/prdct";
  const MODEL_PATH = `${RNFS.DocumentDirectoryPath}/model5.onnx`;

  let cosine_similarity=(vec)=>{
      let magA=Math.sqrt(vec.reduce((sum,val)=>sum+(val*val),0))
      let dotprod=vectors.reduce((sum,val,i)=>sum+(val*vec[i]),0)
      let magB=Math.sqrt(vectors.reduce((sum,val)=>sum+(val*val),0))
      // if (normA === 0 || normB === 0) return 0;
      let result=dotprod/(magA*magB)
      return result;
  
    
  }
  const openscheme=async()=>{
    try{
      const db = SQLite.openDatabase(
        {
          name: "my_dataset.db",
          createFromLocation: '~my_dataset.db',
        },
        () => console.log("✅ DB opened successfully"),
        (err) => console.log("❌ DB open error:", err)
      );
  
      return db;
    }catch(err){
      console.log(err);
    }
  }
  const opendatabase = async () => {
    try {

  
      // Now open the DB
      const db = SQLite.openDatabase(
        {
          name: "vectors_new.db",
          createFromLocation: '~vectors_new.db',
        },
        () => console.log("✅ DB opened successfully"),
        (err) => console.log("❌ DB open error:", err)
      );
  
      return db;
    } catch (err) {
      console.log("❌ Unexpected DB error:", err);
      return null;
    }
  };
  
  let compute=async()=>{
    try{
    let arr=[];
    let db=await opendatabase();
    let scheme=await openscheme();
    console.log("db");
    console.log(scheme);
    console.log(db);
    db.transaction(tx => {
      tx.executeSql(
        "SELECT * FROM tfidf_vectors",
        [],
        (tx, resultSet) => {
         let rows=resultSet.rows;
         for(let i=0;i<rows.length;i++){
          let item=rows.item(i);
          let vector=JSON.parse(item.vector);
          let result=cosine_similarity(vector);
          // if(arr.length<5){
          if(result!==0){
             arr.push({res:result,idx:i})
             arr.sort((a,b)=>b.res-a.res)
          }
        }
        console.log("✅ Unique cosine similarities:", [...arr]);
        
        },
        (tx, error) => {
          console.error("❌ SQL error:", error);
        }
      );
    });
    let new_arr=[];
    scheme.transaction(tx => {
      tx.executeSql(
        "SELECT * FROM my_table",
        [],
        (tx, res) => {
          for (let i = 0; i <5; i++) {
            console.log("Table:",res.rows.item(arr[i].idx).level);
            new_arr.push(res.rows.item(arr[i].idx))
          }
          setdata([...new_arr]);
        }
      );
    });

  }catch(err){
    console.log(err);
  }
  }
    
  const runInference = async () => {
    if (!session) {
      Alert.alert("Model not ready!");
      return;
    }

    try {
      setLoading(true);
      console.log("🧠 Running inference...");

      // Example input (depends on your ONNX model)
      const inputTensor = new Tensor(
        "string",
        [searchText],
        [1, 1]
      );
      const output = await session.run({ input:inputTensor});

      console.log("✅ Inference Output:", output.variable.cpuData);
      setvct(output.variable.cpuData)
      compute();
    } catch (err) {
      console.error("❌ Inference failed:", err);
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };
  
 
  let func=async() => {
      try {
        setLoading(true);
        console.log("📦 Checking for model at:", MODEL_PATH);

        const exists1 = await RNFS.exists(MODEL_PATH);
        if (!exists1) {
          console.log("📥 Downloading model from server...");
          
          const result = await RNFS.downloadFile({
            fromUrl: MODEL_URL,
            toFile: MODEL_PATH,
          }).promise;
          
          console.log("✅ Model downloaded:", result.statusCode);
        } else {
          console.log("📦 Cached model found at:", MODEL_PATH);
        }

        console.log("🚀 Loading model...");
        const loadedSession = await InferenceSession.create(MODEL_PATH);
        console.log("✅ Model loaded successfully");
        setSession(loadedSession);
         await runInference();
      } catch (err) {
        console.error("❌ Model load failed:", err);
        Alert.alert("Error", err.message);
      } finally {
        setLoading(false);
      }
    }
useEffect(()=>{
  func();
},[searchText])
const renderScheme = ({ item }) => (
  
  <TouchableOpacity style={styles.card}>
    <Text style={styles.schemeName}>{item.scheme_name}</Text>
    <Text style={styles.state}>{item.level}</Text>
    <Text style={styles.description}>{item.detail}</Text>
  </TouchableOpacity>
);

  

  return (
    <SafeAreaView style={styles.container}>
   <Text style={styles.header}>Government Schemes</Text>
     <TextInput
     style={styles.searchBar}
       placeholder="Search by scheme or state..."
       value={searchText}
       onChangeText={setSearchText}
    />
    <FlatList
      data={data}
      keyExtractor={(item, index) => item?.id?.toString() || index.toString()}
    renderItem={renderScheme}
      contentContainerStyle={{ paddingBottom: 20 }}
      ListEmptyComponent={<Text style={styles.noResult}>No schemes found.</Text>}
      />
  </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 15,
    paddingTop: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  searchBar: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
    fontSize: 16,
    marginBottom: 15,
    borderColor: "#ddd",
    borderWidth: 1,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  schemeName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  state: {
    fontSize: 14,
    color: "#777",
    marginVertical: 5,
  },
  description: {
    fontSize: 15,
    color: "#555",
  },
  noResult: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#999",
  },
});
