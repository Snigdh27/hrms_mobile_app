    import { ScrollView, StyleSheet, Text, View } from "react-native";

    export default function EmployeeDetail({ employee }: any) {

        const data = employee;
        const emp = data.employee_rec;

    return (
        <ScrollView style={styles.details}>

            <View style={styles.card}>

                <Text style={styles.sectionTitle}>Employee Information</Text>

                <Detail label="Employee ID" value={emp.employee_id} />
                <Detail label="Gender" value={emp.gender} />
                <Detail label="Date of Birth" value={emp.dob} />
                <Detail label="Joining Date" value={emp.start_date} />

            </View>


            {/* Work Details */}

            <View style={styles.card}>

                <Text style={styles.sectionTitle}>Work Details</Text>

                <Detail label="Designation" value={emp.job_title} />
                <Detail label="Department" value={data.divs[0]?.div_name} />

            </View>


            {/* Government Identification */}

            <View style={styles.card}>

                <Text style={styles.sectionTitle}>Government Identification</Text>

                <Detail label="Passport" value={emp.passport_number} />
                <Detail label="PAN" value={emp.additional_details?.pan} />
                <Detail label="Aadhar" value={emp.additional_details?.aadhar_number} />

            </View>


            {/* Family */}

            <View style={styles.card}>

                <Text style={styles.sectionTitle}>Family Details</Text>

                <Detail
                    label="Father's Name"
                    value={emp.additional_details?.father_name}
                />

            </View>

        </ScrollView>
    )

    };


    function Detail({ label, value }: any) {

        return (
        <View style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value || "-"}</Text>
        </View>
        );
    }

    const styles = StyleSheet.create({

        container:{
        flex:1,
        backgroundColor:"#0B0F19",
        padding:20
        },

        details: {
            marginTop: 10,
            padding: 10
        },
    
        topBar:{
        marginBottom:10
        },
    
        backButton:{
        width:40,
        height:40,
        borderRadius:20,
        backgroundColor:"#111827",
        justifyContent:"center",
        alignItems:"center"
        },
    
        header:{
        alignItems:"center",
        marginBottom:30
        },
    
        avatar:{
        width:90,
        height:90,
        borderRadius:45,
        backgroundColor:"#2563EB",
        justifyContent:"center",
        alignItems:"center",
        marginBottom:10
        },
    
        initials:{
        color:"white",
        fontSize:30,
        fontWeight:"700"
        },
    
        name:{
        fontSize:22,
        color:"white",
        fontWeight:"600"
        },
    
        role:{
        fontSize:14,
        color:"#9CA3AF"
        },
    
        card:{
        backgroundColor:"#111827",
        padding:16,
        borderRadius:14,
        marginBottom:16
        },
    
        sectionTitle:{
        color:"#60A5FA",
        fontSize:16,
        marginBottom:10,
        fontWeight:"600"
        },
    
        row:{
        flexDirection:"row",
        justifyContent:"space-between",
        paddingVertical:8
        },
    
        label:{
        color:"#9CA3AF",
        fontSize:14
        },
    
        value:{
        color:"white",
        fontSize:14,
        fontWeight:"500"
        }
    
    });