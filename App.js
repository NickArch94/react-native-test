import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  Image, 
  Dimensions, 
  Button, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView,
  Platform,
  Alert 
} from 'react-native';
import { useState, useEffect } from 'react';

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;


export default function App() {

  const [portrait, setPortrait] = useState(windowHeight > windowWidth);
  Dimensions.addEventListener("change", ({window}) => {
    setPortrait(window.height > window.width);
  });

  useEffect(() => {
    if (Platform.OS === 'android') {
      Alert.alert('Platform', 'YOU IZ ON ANDROID!');
    } if (Platform.OS === 'ios') {
      Alert.alert('Platform', '🖕');
    } else if (Platform.OS === 'web') {
      Alert.alert('Platform', 'It looks like you are on Desktop... Closing down and starting system wipe...');
    }
  }, []);

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.container}>
      <View style={styles.header}/>
      <Image
        style={styles.logo}
        source={require("./assets/kropekk_pl-icon-354414_1920.png")}
      />
      <View style={styles.coreContent}>
        <Text style={{fontSize: 40}}>😅</Text>
        <Button style={{marginTop: 12}} title='Follow Link Here' onPress={() => {alert("This could be the start of something new. It feels so right To be here with you, oh! and now, looking in your eyes I feel in my heart The start of something new!")}} />
          {portrait && (
            <Image style={{alignContent: "flex-end", height: 200, width: 200, bottom: -20, position: "relative"}} source={require("./assets/icon.png")} />
          )}
        <TextInput
          style={styles.textInput}
          placeholder='Shitty Name...'>
        </TextInput>
        <TouchableOpacity style={{bottom: -30}} onPress={() => {alert("*Greg Universe noises*")}}>
          <Text style={styles.btn}>Check this out!</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coreContent: {
    display: "flex",
    marginTop: 80,
    alignItems: "center",
  },
  logo: {
    width: windowWidth / 2,
    height: windowHeight / 4,
    position: "absolute",
    top: windowHeight / 12,
    zIndex: 1,
  },
  textInput: {
    borderWidth: 2,
    borderRadius: 5,
    padding: 15,
    marginVertical: 10,
    bottom: -25,
  },
  btn: {
    backgroundColor: "#4DD674",
    fontSize: 24,
    padding: 10,
    color: "#ffffff",
    borderRadius: 35,
    textAlign: "center", 
  },
  header: {
    backgroundColor: "#4DD674",
    width: windowWidth,
    height: windowHeight / 8,
    position: "absolute",
    top: 0,
    zIndex: 1,
  }
});
