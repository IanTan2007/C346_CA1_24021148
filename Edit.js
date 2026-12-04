import React, {useState} from 'react';
import {Alert, StatusBar, View, Button, Text, TextInput, StyleSheet, TouchableOpacity} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const Edit = ({navigation, route}) => {
    const [code, setCode] = useState(route.params.code);
    const [name, setName] = useState(route.params.name);
    const [grade, setGrade] = useState(route.params.grade);
    const [credits, setCredits] = useState(String(route.params.credits));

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

            <Text style={styles.title}>Edit Module</Text>

            <Text style={styles.label}>Module Code:</Text>
            <TextInput
                style={styles.input}
                value={code}
                autoCapitalize="characters"
                onChangeText={(text) => setCode(text)}
            />

            <Text style={styles.label}>Module Name:</Text>
            <TextInput
                style={styles.input}
                value={name}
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
            <View style={{flexDirection: "row"}}>
                <View style={{margin: 10, flex: 1}}>
                    <Button title='Save'
                            onPress={() => {

                                if (code == "" || name == "" || credits == "") {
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

                                let indexnum = 0;

                                if (route.params.type == "Year 1 Semester 1") {
                                    indexnum = 0;
                                }
                                else if (route.params.type == "Year 1 Semester 2") {
                                    indexnum = 1;
                                }
                                else if (route.params.type == "Year 2 Semester 1") {
                                    indexnum = 2;
                                }
                                else if (route.params.type == "Year 2 Semester 2") {
                                    indexnum = 3;
                                }
                                else if (route.params.type == "Year 3 Semester 1") {
                                    indexnum = 4;
                                }
                                else if (route.params.type == "Year 3 Semester 2") {
                                    indexnum = 5;
                                }

                                mydata[indexnum].data[route.params.index].code = code;
                                mydata[indexnum].data[route.params.index].name = name;
                                mydata[indexnum].data[route.params.index].grade = grade;
                                mydata[indexnum].data[route.params.index].credits = Number(credits);

                                let stringdata = JSON.stringify(mydata);
                                setData(stringdata);
                            }}
                    />
                </View>
                <View style={{margin: 10, flex: 1}}>
                    <Button title='Delete'
                            onPress={() => {
                                let mydata = JSON.parse(route.params.datastring);

                                let indexnum = 0;

                                if (route.params.type == "Year 1 Semester 1") {
                                    indexnum = 0;
                                } else if (route.params.type == "Year 1 Semester 2") {
                                    indexnum = 1;
                                } else if (route.params.type == "Year 2 Semester 1") {
                                    indexnum = 2;
                                } else if (route.params.type == "Year 2 Semester 2") {
                                    indexnum = 3;
                                } else if (route.params.type == "Year 3 Semester 1") {
                                    indexnum = 4;
                                } else if (route.params.type == "Year 3 Semester 2") {
                                    indexnum = 5;
                                }

                                Alert.alert("Are you sure?", '',
                                    [
                                        {
                                            text: 'Yes', onPress: () => {
                                                mydata[indexnum].data.splice(route.params.index, 1);

                                                let stringdata = JSON.stringify(mydata);
                                                setData(stringdata);
                                            }
                                        },
                                        {text: 'No'}
                                    ]
                                );
                            }}
                    />
                </View>
            </View>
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

export default Edit;