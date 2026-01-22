import React, { useEffect, useState,useCallback } from "react";
import {useFocusEffect} from "@react-navigation/native"
import {
  View,
  Text,
  Image,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Button,
  Modal,
} from "react-native";
import SQLite from "react-native-sqlite-storage";
import "/Users/aayushsharma/tailwindcss/myapp/global.css"
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";

export default function Doctors() {
  const [arr1, setArr1] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [patientAddress, setPatientAddress] = useState("");
  const [doct,setdoct]=useState("")
  const [doctid,setdoctid]=useState("")
  const [isbooked,setisbooked]=useState(false);
  const [specialist,setspecialist]=useState("");

  const openDatabase = (name) => {
    return new Promise((resolve, reject) => {
      try {
        const db = SQLite.openDatabase(
          { name: name, location: "default" },
          () => console.log("DB opened"),
          (error) => console.log("DB Error:", error)
        );
        resolve(db);
      } catch (error) {
        reject(error);
      }
    });
  };
  let Schedule=async()=>{
    let patientid=await AsyncStorage.getItem("patientid")
    setModalVisible(false);
    let bdy={
        patientid:patientid,
        doctid:doctid,
        doctnm:doct,
        patientName:patientName,
        patientAddress:patientAddress,
        specialist:specialist
    }
       let dt=await fetch("http://10.0.2.2:3000/schedule",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(bdy)
       })
       let data=await dt.json();
       console.log(data)
       if(data!==0){
       setisbooked(true);
       }
       else{
        Toast.show({
          type:"error",
          text1:"already has booking"
        })
       }
  }

    const fetchDoctors = async () => {
      try {
        const db = await openDatabase("doctor");
        db.transaction((tx) => {
          tx.executeSql(
            "SELECT * FROM DOCT",
            [],
            (_, result) => {
              const doctors = [];
              for (let i = 0; i < result.rows.length; i++) {
                doctors.push(result.rows.item(i));
              }
              console.log(doctors);
              setArr1(doctors);
            },
            (_, error) => console.log("SQL Error:", error)
          );
        });
      } catch (error) {
        console.log("DB fetch error:", error);
      }
    };
    useFocusEffect(
      useCallback(()=>{
    fetchDoctors();
      },[])
    )

  return (
    <View className="flex-1 bg-[#e9f6f6] p-4">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <View className="w-10 h-10 rounded-full bg-white items-center justify-center mr-3">
            <Text className="text-teal-600 font-bold">A</Text>
          </View>
          <Text className="text-lg font-semibold text-gray-700">
            General Physician
          </Text>
        </View>
        <View className="w-10 h-10 rounded-full bg-white items-center justify-center">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
            }}
            className="w-8 h-8 rounded-full"
          />
        </View>
      </View>

      {/* Doctors List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {arr1.map((doc) => (
          <View
            key={doc.id}
            className="bg-white rounded-2xl p-4 mb-4 flex-row items-center shadow-md"
            style={{ elevation: 2 }}
          >
            <Image
              source={{ uri: doc.image }}
              className="w-20 h-20 rounded-lg"
            />
            <View className="ml-4 flex-1">
              <Text className="text-base font-semibold text-gray-800">
                {doc.name}
              </Text>
              <Text className="text-sm text-gray-500 mt-1">
                Specialities: {doc.specialist}
              </Text>

              <View className="mt-3 flex-row items-center justify-between">
                <View>
                  <Text className="text-xs text-gray-400">NEXT AVAILABLE</Text>
                  <Text className="text-sm text-teal-600 font-semibold">
                    {doc.nextAvailable}
                  </Text>
                </View>

                <TouchableOpacity
                  className="bg-teal-500 px-4 py-2 rounded-md"
                  onPress={() => 
                    {setModalVisible(true)
                        setdoct(doc.name);
                        setdoctid(doc.doctorid);
                        setspecialist(doc.specialist)
                    } 
                  }
                >
                    <Text className="text-white font-semibold">Schedule</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Patient Form Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black bg-opacity-50 p-4">
          <View className="bg-white p-6 rounded-2xl w-full">
            <Text className="text-lg font-semibold text-gray-700 mb-4">
              Schedule Appointment
            </Text>
            <TextInput
              placeholder="Enter patient name"
              className="border border-gray-300 rounded-md p-3 mb-4"
              value={patientName}
              onChangeText={setPatientName}
            />
            <TextInput
              placeholder="Enter address"
              className="border border-gray-300 rounded-md p-3 mb-4"
              value={patientAddress}
              onChangeText={setPatientAddress}
            />
            <View className="flex-row justify-between">
              <Button
                title="Cancel"
                color="#9CA3AF"
                onPress={() => setModalVisible(false)}
              />
              <Button
                title="Submit"
                color="#14B8A6"
                onPress={() => {
                  console.log("Patient:", patientName, patientAddress);
                  Schedule();
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
      <Toast/>
    </View>
  );
}
