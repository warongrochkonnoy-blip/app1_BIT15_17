// นำเข้า วิว , ข้อความ จาก
import { StyleSheet, Text, View, Image } from 'react-native';

//ส่งออก เริ้มต้น  ฟังค์ชั่น ชื่อฟังค์ชั่น
export default function App() {
    return (
        // ใส่สไล์ตกตแ่ง
        <View style={myStyle.container}>
            {/* แสดงข้อความ */}

            {/* แสดงค่าจากไฟล์ */}
            <Image source={require('@/assets/images/nine.jpg')}
                style={{
                    width: 200, // กว้าง
                    height: 200, // สูง
                    borderRadius: 200, // ความโค้งของมุม
                    borderWidth: 10, // ความกว้างขอบ
                    borderColor: "black" // สีของขอบ
                }}
            />
            <Text style={myStyle.title1}>Warongroch Konnoy</Text>

            <Text style={myStyle.title2}>ไนน์บอยสเก๊าท์</Text>

            <View style={myStyle.box}>
                <Text style={myStyle.title3}>ห้อง Bit1/5 เลขที่17</Text>
                <Text style={myStyle.title3}>Email warongroch.konnoy@e-tech.ac.th</Text>
                <Text style={myStyle.title3}>Phone 0628282562</Text>
            </View>

                    

            <Text style={myStyle.title4} >ภาพกิจกรรม</Text>
            <View style={{flexDirection: 'row'}}>

            <Image
                source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Bang_Saen_Beach_at_sunset_2.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original" }}
                style={{
                    width: 100, // กว้าง
                    height: 100, // สูง
                    borderRadius: 20, // ความโค้งของมุม
                    borderColor: "black", // สีของขอบ
                    margin:16
                }}
            />
            <Image
                source={{ uri: "https://cms.dmpcdn.com/travel/2022/03/22/bd220710-a9a3-11ec-87a3-9379ad3fdd36_webp_original.jpg" }}
                style={{
                    width: 100, // กว้าง
                    height: 100, // สูง
                    borderRadius: 20, // ความโค้งของมุม
                    borderColor: "black", // สีของขอบ
                    margin:16
                }}
            />
            <Image
                source={{ uri: "https://c.files.bbci.co.uk/6C25/production/_107758672_flood4.jpg" }}
                style={{
                    width: 100, // กว้าง
                    height: 100, // สูง
                    borderRadius: 20, // ความโค้งของมุม
                    borderColor: "black", // สีของขอบ
                    margin:16
                }}
            />
</View>
            

        </View>
    )
}

const myStyle = StyleSheet.create({
    container: {
        // css บนเว็บ -> background-conlor
        backgroundColor: "purple", // สีพื้นหลัง
        flex: 1, // ขยาย 
        paddingTop: 80, // เพิ่มช่องว่างด้านบนในกล่อง
        alignItems: "center"
    },
    title1: {
        color: "black",// สี Text
        fontSize: 20,// ขนาด Text
        fontWeight: 500,// ความหนา
        textAlign: "center",// จัดแนวการวาง

    },
    title2:{
         color: "gray",// สี Text
        fontSize: 20,// ขนาด Text
        fontWeight: 100,// ความหนา
        textAlign: "center",// จัดแนวการวาง
    },
    box:{
        backgroundColor:"gray",
        padding:50,
        borderRadius:16,
        margin:16
    },
    title3:{
        color: "black",// สี Text
        fontSize: 20,// ขนาด Text
        fontWeight: 500,// ความหนา
        
    },
    title4:{
       marginRight:300,
    }
})