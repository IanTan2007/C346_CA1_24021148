import React, {useState} from 'react';
import {StatusBar, View, Button, Text, TextInput, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const Add = ({navigation, route}) => {
    const [code, setCode] = useState("");
    const [name, setName] = useState("");
    const [grade, setGrade] = useState("A");
    const [credits, setCredits] = useState("4");
    const [type, setType] = useState(0);

    const setData = async (value) => {
        await AsyncStorage.setItem("gpadata", value);
        navigation.navigate("Home");
    };

    return (
        <View style={styles.container}>
            <StatusBar/>
            <TouchableOpacity
                style={styles.backButton}
                onPress={() => {
                    navigation.goBack();
                }}>
                <MaterialIcons name="arrow-back" size={24} color="#1E293B"/>
                <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Add Module</Text>
            <Text style={styles.label}>Module Code:</Text>
            <TextInput
                style={styles.input}
                autoCapitalize="characters"
                onChangeText={(text) => setCode(text)}
            />

            <Text style={styles.label}>Module Name:</Text>
            <TextInput
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />

            <Text style={styles.label}>Grade:</Text>
            <View style={styles.pickerContainer}>
                <Picker selectedValue={grade}
                        onValueChange={(value) => setGrade(value)}>
                    <Picker.Item label="DIST" value="DIST"/>
                    <Picker.Item label="A" value="A"/>
                    <Picker.Item label="B+" value="B+"/>
                    <Picker.Item label="B" value="B"/>
                    <Picker.Item label="C+" value="C+"/>
                    <Picker.Item label="C" value="C"/>
                    <Picker.Item label="D+" value="D+"/>
                    <Picker.Item label="D" value="D"/>
                    <Picker.Item label="F" value="F"/>
                </Picker>
            </View>

            <Text style={styles.label}>Module Credits:</Text>
            <TextInput
                style={styles.input}
                value={credits}
                keyboardType="numeric"
                onChangeText={(text) => setCredits(text)}
            />

            <Text style={styles.label}>Semester:</Text>
            <View style={styles.pickerContainer}>
                <Picker selectedValue={type}
                        onValueChange={(value) => setType(value)}>
                    <Picker.Item label="Year 1 Semester 1" value={0}/>
                    <Picker.Item label="Year 1 Semester 2" value={1}/>
                    <Picker.Item label="Year 2 Semester 1" value={2}/>
                    <Picker.Item label="Year 2 Semester 2" value={3}/>
                    <Picker.Item label="Year 3 Semester 1" value={4}/>
                    <Picker.Item label="Year 3 Semester 2" value={5}/>
                </Picker>
            </View>
            <Button title="Add Module"
                    color="#1E293B"
                    onPress={() => {
                        if (code.trim() == "" || name.trim() == "" || credits.trim() == "") {
                            Alert.alert("Missing Information",
                                "Please fill in all fields.");
                            return;
                        }

                        if (Number(credits) <= 0 || isNaN(Number(credits))) {
                            Alert.alert("Invalid Credits",
                                "Please enter a positive number of credits.");
                            return;
                        }

                        let mydata = JSON.parse(route.params.datastring);

                        let item = {
                            code: code,
                            name: name,
                            grade: grade,
                            credits: Number(credits)
                        };

                        let indexnum = type;

                        mydata[indexnum].data.push(item);

                        let stringdata = JSON.stringify(mydata);
                        setData(stringdata);
                    }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40,
        padding: 20,
        backgroundColor: '#F1F5F9',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#1E293B',
        textAlign: 'center',
        marginBottom: 25,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: '#94A3B8',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        marginBottom: 15,
    },

    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 15,
    },
    backText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E293B',
    },
});

export default Add;