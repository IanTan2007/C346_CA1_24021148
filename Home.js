import React, {useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {datasource} from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFocusEffect} from '@react-navigation/native';

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 15,
        marginBottom: 5,
        color: '#334155',
    },
    opacityStyle: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 15,
        marginHorizontal: 10,
        marginVertical: 5,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerText: {
        fontSize: 18,
        margin: 10,
        padding: 10,
        textAlign: 'center',
        fontWeight: 'bold',
        borderRadius: 8,
        color: '#FFFFFF',
    },
    moduleDetails: {
        flex: 1,
        marginRight: 15,
    },
    moduleCode: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 5,
    },
    creditText: {
        fontSize: 13,
        color: '#64748B',
    },
    gradeBox: {
        width: 55,
        height: 55,
        backgroundColor: '#1E293B',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gradeText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
});

const Home = ({navigation}) => {

    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem("gpadata");

        if (datastr != null) {
            let jsondata = JSON.parse(datastr);
            setMydata(jsondata);
        } else {
            setMydata(datasource);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            getData();
        }, [])
    );


    const getGradeColor = (grade) => {
        if (grade == "A" || grade == "DIST") {
            return "#15803D";
        } else if (grade == "B+" || grade == "B") {
            return "#1D4ED8";
        } else if (grade == "C+" || grade == "C") {
            return "#B45309";
        } else if (grade == "D+" || grade == "D") {
            return "#C2410C";
        } else if (grade == "F") {
            return "#B91C1C";
        } else {
            return "#1E293B";
        }
    };
    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity style={styles.opacityStyle}
                              onPress={() => {
                                  let datastr = JSON.stringify(mydata);

                                  navigation.navigate("Edit", {
                                      index: index,
                                      type: section.title,
                                      code: item.code,
                                      name: item.name,
                                      grade: item.grade,
                                      credits: item.credits,
                                      datastring: datastr
                                  })
                              }
                              }
            >
                <View style={styles.moduleDetails}>
                    <Text style={styles.moduleCode}>{item.code}</Text>
                    <Text style={styles.textStyle}>{item.name}</Text>
                    <Text style={styles.creditText}>
                        Module Credits: {item.credits}
                    </Text>
                </View>

                <View style={[styles.gradeBox,
                    {backgroundColor: getGradeColor(item.grade)}]}>
                    <Text style={styles.gradeText}>{item.grade}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{flex: 1, marginTop: 40}}>
            <StatusBar/>
            <Button title='Add Module'
                    color="#1E293B"
                    onPress={() => {
                        let datastr = JSON.stringify(mydata);
                        navigation.navigate("Add", {datastring: datastr});
                    }}
            />
            <Button title="Calculate GPA"
                    color="#047857"
                    onPress={() => {
                        let datastr = JSON.stringify(mydata);
                        navigation.navigate("Summary", {
                            datastring: datastr
                        });
                    }}
            />
            <SectionList sections={mydata} renderItem={renderItem}
                         renderSectionHeader={({section: {title, bgcolor}}) => (
                             <Text style={[styles.headerText, {backgroundColor: bgcolor}]}>
                                 {title}
                             </Text>
                         )}/>
        </View>
    );
};

export default Home;