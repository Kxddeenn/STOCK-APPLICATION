import React, { useState } from 'react';
import { View, Text,TouchableOpacity,TextInput, Image, StyleSheet, Dimensions, ImageBackground, Pressable} from 'react-native';
import { auth } from "../../firebaseConfig";
import { router } from 'expo-router';
import { Video, ResizeMode } from 'expo-av';
import { sendPasswordResetEmail } from 'firebase/auth';
import validator from "validator";


const { width, height } = Dimensions.get('window');

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [statuserror, setStatuserror] = useState('');

  const submitForgotPassword = async () => {

    if (validator.isEmail(email)){
    await sendPasswordResetEmail(auth, email);
    setStatus("Forgot password sent! Please check your inbox/spam.")
    setStatuserror("")

    setTimeout(() => {
      router.push("/public/loginScreen")
    }, 4000)

    }

    else{
      setStatus("")
      setStatuserror("❗Please enter a valid email address")
    }

  }

  return (
  <ImageBackground source={require('../../assets/images/Background1.avif')}
        style={style.background}
        resizeMode="cover"
  >
    <View style={style.outerContainer}>
        <View style={style.innerContainer}>
            <View style={style.logo}>
                <Image source={require('../../assets/images/StonkXLogo.png')} style={{width: 200, height: 200 }} />
            </View>
            <View>
                <Text style={style.ConsistantTitle}>Reset Password</Text>
            </View>
            <View style={style.Email}>
              <Text style={style.ConsistantFont}>Email:</Text>
              <TextInput style={style.TextBox}
              value={email}
              onChangeText={setEmail}
              />
            </View>
            <View style={style.ButtonReset}>
                <Pressable onPress={submitForgotPassword}>   
                  <Text style={style.ButtonText}>Send Reset Email</Text>
                </Pressable>  
             </View>
             <View>
              {status !== '' && (
              <Text style={style.greenText}>{status}</Text>
              )}  
              {statuserror !== '' && (
              <Text style={style.ErrorText}>{statuserror}</Text>
              )}  
             </View>
             <View style={style.LogInOuter}>
                <Text style={style.ConsistantFont}>Already have an account?</Text>
                <TouchableOpacity onPress={() => router.push('./loginScreen')}>
                  <Text style={style.hyperLink}>Log in</Text>
                </TouchableOpacity>

              </View>
        </View>
    </View>
  </ImageBackground>
  );
}

const style = StyleSheet.create({
  background: {
  flex: 1,
  resizeMode: 'cover', 
  justifyContent: 'center',
  alignItems: 'center',
  backgroundRepeat: "no-repeat",
},  
  outerContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
}, 
    innerContainer: {
      backgroundColor: 'white',
      borderRadius: '10px',
      justifyContent: "center",
      padding: 50,
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      width: '100%',
      height: "60%",
    },
    Email:{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        paddingTop: 20,
        paddingBottom: 5,
        justifyContent: "flex-start",
      
      },
    ConsistantTitle: {
    fontFamily: 'Arial',
    color: "#303030",
    fontWeight: 'bold',
    fontSize: 25,
    marginBottom: 10,
  },
    TextBox:{
        borderWidth: 1,
        borderRadius: 5,
        width: "100%",
     },
     ButtonReset:{
      marginBottom: 10,
      backgroundColor: '#3F3F3F',
      borderColor: '#3F3F3F',
      borderWidth: 2,
      borderRadius: 5,
      alignItems: "center",
      paddingTop: 6,
      paddingBottom: 6,
      marginTop: 7,
      },
      ButtonText:{
        color: "white",
        fontFamily:"Arial, sans-serif",
        alignItems: 'center',
      },
      logo: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
      },
      video:{
        flex: 1,
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
      },  
      ConsistantFont:{
    fontFamily: 'Arial',
    color: '#3F3F3F',
    fontWeight: '500',
    fontSize: 18,

  },
      LogInOuter:{
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 10,
  },
  hyperLink: {
    color: '#1762CF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10
  },

  greenText: {
    color: 'green',
    marginLeft: 10,
  },
    ErrorText:{
    color: "red",
    marginLeft: 10,
  },
});