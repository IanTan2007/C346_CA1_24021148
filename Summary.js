import React from 'react';
import {View, Text, StatusBar, StyleSheet, FlatList, TouchableOpacity} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';


const Summary = ({navigation, route}) => {
    let mydata = JSON.parse(route.params.datastring);


    const getGradePoint = (grade) => {
        if (grade == "DIST" || grade == "A") {
            return 4.0;
        } else if (grade == "B+") {
            return 3.5;
        } else if (grade == "B") {
            return 3.0;
        } else if (grade == "C+") {
            return 2.5;
        } else if (grade == "C") {
            return 2.0;
        } else if (grade == "D+") {
            return 1.5;
        } else if (grade == "D") {
            return 1.0;
        } else if (grade == "F") {
            return 0.0;
        }
    };


    let totalWeightedPoints = 0;
    let totalCredits = 0;
    let semesterResults = [];

    for (let i = 0; i < mydata.length; i++) {

        let semesterWeightedPoints = 0;
        let semesterCredits = 0;

        for (let j = 0; j < mydata[i].data.length; j++) {

            let module = mydata[i].data[j];

            let gradePoint = getGradePoint(module.grade);
            let weightedPoints = gradePoint * module.credits;

            totalWeightedPoints += weightedPoints;
            totalCredits += module.credits;

            semesterWeightedPoints += weightedPoints;
            semesterCredits += module.credits;
        }

        let semesterGPA = "N/A";

        if (semesterCredits > 0) {
            semesterGPA = (semesterWeightedPoints / semesterCredits).toFixed(2);
        }

        semesterResults.push({
            title: mydata[i].title,
            gpa: semesterGPA,
            credits: semesterCredits,
            bgcolor: mydata[i].bgcolor
        });
    }


    let overallGPA = "N/A";

    if (totalCredits > 0) {
        overallGPA = (totalWeightedPoints / totalCredits).toFixed(2);
    }

    const renderItem = ({item}) => {
        return (
            <View style={styles.semesterCard}>
                <View style={styles.semesterDetails}>
                    <Text style={styles.semesterTitle}>
                        {item.title}
                    </Text>
                    <Text style={styles.creditText}>
                        {item.credits} Credits
                    </Text>
                </View>

                <View style={[styles.gpaBox, {backgroundColor: item.bgcolor}]}>
                    <Text style={styles.gpaText}>{item.gpa}</Text>
                </View>
            </View>
        );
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
            <Text style={styles.title}>GPA Summary</Text>

            <View style={styles.overallCard}>
                <Text style={styles.overallLabel}>Cumulative GPA</Text>
                <Text style={styles.overallValue}>{overallGPA}</Text>
                <Text style={styles.overallLabel}>
                    Total Credits: {totalCredits}
                </Text>
                <Text style={styles.overallLabel}>
                    Weighted Points: {totalWeightedPoints}
                </Text>
            </View>

            <Text style={styles.breakdownTitle}>Semester Breakdown</Text>

            <FlatList
                data={semesterResults}
                renderItem={renderItem}
                keyExtractor={(item) => item.title}
            />
        </View>
    );
};
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            marginTop: 40,
            padding: 15,
            backgroundColor: '#F1F5F9',
        },
        title: {
            fontSize: 28,
            fontWeight: 'bold',
            color: '#1E293B',
            textAlign: 'center',
            marginBottom: 20,
        },
        overallCard: {
            backgroundColor: '#1E293B',
            borderRadius: 15,
            padding: 20,
            alignItems: 'center',
            marginBottom: 20,
        },
        overallLabel: {
            color: '#CBD5E1',
            fontSize: 15,
        },
        overallValue: {
            fontSize: 48,
            fontWeight: 'bold',
            color: '#FFFFFF',
            marginVertical: 8,
        },
        breakdownTitle: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#1E293B',
            marginBottom: 10,
        },
        semesterCard: {
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            padding: 12,
            marginBottom: 10,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderColor: '#E2E8F0',
        },
        semesterDetails: {
            flex: 1,
        },
        semesterTitle: {
            fontSize: 16,
            fontWeight: 'bold',
            color: '#1E293B',
        },
        creditText: {
            fontSize: 13,
            color: '#64748B',
            marginTop: 4,
        },
        gpaBox: {
            width: 70,
            padding: 12,
            borderRadius: 8,
            alignItems: 'center',
        },
        gpaText: {
            fontSize: 20,
            fontWeight: 'bold',
            color: '#FFFFFF',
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

export default Summary;