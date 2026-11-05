import { StyleSheet, View, Text, Image} from 'react-native';

export default function App(){
    return (
        <View style={myStyle.container}>
            <Text style={myStyle.title}>Warongroch</Text>
            <Image 
            source={require("@/assets/images/B.jpeg")}
            style={{
                width: 200,
                height: 200,
                borderRadius: 100,
                borderWidth: 10,
                borderColor: "orange"
            }} 
         />
         <Image
             source={{uri:"https://i.kym-cdn.com/entries/icons/newsfeed/000/057/571/catclapcover.jpg"}}
             style={{
                width: 200,
                height: 200,
                borderRadius: 100,
                borderWidth: 10,
                borderColor: "orange"
            }}
         />
         <View style={{flexDirection: "row"}}>
            <Text>cat 🐈‍⬛</Text>
            <Text>dog 🐶</Text>
            <Text>bird 🐦</Text>
            <Text>fish 🐟</Text>
            <Text>duck 🦆</Text>
         </View>

    </View>

    )
}

const myStyle =  StyleSheet.create({
    container:{
        backgroundColor: "blue",
        flex: 1,
        paddingTop: 80,
        alignItems: "center"
    },
    title:{
        color: "red",
        fontSize: 26,
        fontWeight: 700,
        textAlign: "center",
    }
})