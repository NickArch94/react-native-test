import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Dimensions, Button } from 'react-native';
import { useState } from 'react';

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;


export default function App() {

  const [portrait, setPortrait] = useState(windowHeight > windowWidth);
  Dimensions.addEventListener("change", ({window}) => {
    setPortrait(window.height > window.width);
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}/>
      <Image
        style={styles.logo}
        source={require("./assets/kropekk_pl-icon-354414_1920.png")}
      />
      <Text style={{fontSize: 40}}>😅</Text>
      <Button style={{marginTop: 12}} title='Follow Link Here' onPress={() => {alert("This could be the start of something new. It feels so right To be here with you, oh! and now, looking in your eyes I feel in my heart The start of something new!")}} />
        {portrait && (
          <Image style={{alignContent: "flex-end", height: 200, width: 200, bottom: -200, position: "relative"}} source={require("./assets/icon.png")} />
        )}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: windowWidth / 2,
    height: windowHeight / 4,
    position: "absolute",
    top: windowHeight / 12
  },
  header: {
    backgroundColor: "#4DD674",
    width: windowWidth,
    height: windowHeight / 8,
    position: "absolute",
    top: 0,
  }
});
