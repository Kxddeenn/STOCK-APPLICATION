
import React, { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet, Dimensions, TouchableOpacity, ImageBackground} from 'react-native';
import { router } from 'expo-router';
import { Video, ResizeMode } from 'expo-av';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, dataBase, user } from '../../firebaseConfig'
export default function LoginScreen() {
  
  const { width, height } = Dimensions.get('window');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [emailFocus, setEmailFocus] = useState(false);
  const [passwordFocus, setPasswordFocus] = useState(false);
  const [isEmailInvalid, setIsEmailInvalid] = useState(false);
  const [isPasswordInvalid, setIsPasswordInvalid] = useState(false);
  const [loginError, setLoginError] = useState('');
  

  const handleLogin = () => {
   
    if (!email || !password){
      setPasswordError("❗Email or password cannot be empty.")
      setIsEmailInvalid(!email);
      setIsPasswordInvalid(!password);
      return
    }

    signInWithEmailAndPassword(auth, email.trim(), password)
    .then(() => {
      console.log('Logged in as: ', email);
      setPasswordError("")
      router.push('../private/homeScreen')
    })
    .catch((error) => {
      const errorCode = error.code;
      if (errorCode == 'auth/wrong-password'){
        setPasswordError("❗Email and password do not match.")
        setIsPasswordInvalid(true);
      }
      else if (errorCode == 'auth/invalid-email'){
        setPasswordError("❗Email does not exist.")
        setIsEmailInvalid(true);
      }
      else if (errorCode == 'auth/invalid-email'){
        setPasswordError("❗Please type a valid email address.")
        setIsEmailInvalid(true);
      }
      else {
        setPasswordError("❗Email or password do not match.")
        setIsEmailInvalid(true);
          setIsPasswordInvalid(true);
      }
    })

  };
  
  return (
  <ImageBackground  source={require('../../assets/images/Background1.avif')}
      style={style.background}
      resizeMode="cover"
  >
    <View style={[style.outerContainer, { height, width }]}>
      <View style={style.innerContainer}> 
         <View style={style.logo}>
           <Image source={require('../../assets/images/StonkXLogo.png')} style={{ width: 200, height: 200 }} />
         </View>
         <View>
            <Text style={style.ConsistantTitle}>Log in</Text>
         </View>
         <View style={style.Email}>
            <Text style={style.ConsistantFont}>Email: </Text>
            <TextInput 
            style={[style.TextBox, emailFocus && style.TextBoxFocused,  isEmailInvalid && style.errorBox]}
            value={email} 
            onChangeText={(text) => {
              setEmail(text);
              setIsEmailInvalid(false);
            }}
            onFocus = {() => setEmailFocus(true)}
            onBlur={() => setEmailFocus(false)}
            />
          </View>

          <View style={style.Password}>
            <Text style={style.ConsistantFont}>Password: </Text>
            <TextInput 
            style={[style.TextBox, passwordFocus && style.TextBoxFocused, isPasswordInvalid && style.errorBox]} 
            value={password} 
            onChangeText={(text) => {
              setPassword(text);
              setIsPasswordInvalid(false);
              }} 
            onFocus={() => setPasswordFocus(true)}
            onBlur={() => setPasswordFocus(false)}
            secureTextEntry={true}
            returnKeyType='done'
            onSubmitEditing={handleLogin}
            />
          </View>

          {passwordError !== '' && (
            <Text style={style.errorText}>{passwordError}</Text>
            )}

          <TouchableOpacity style={style.LoginButton} onPress={handleLogin}>
            <Text style={style.ButtonText}>Login</Text>
          </TouchableOpacity> 

          {loginError !== '' && (
            <Text style={style.errorText}>{loginError}</Text>
            )}

          <View style={style.ButtonContainer}>
            <Text style={style.ConsistantFont}>Don't have an account yet?</Text>
            <TouchableOpacity onPress={() => router.push('../public/signupScreen')}>
              <Text style={style.hyperlink}>Sign-up here</Text>
            </TouchableOpacity>
          </View>
          
          <View style={style.ButtonPassword}>

            <Text style={style.ConsistantFont}>Forgot Password?</Text>
            <TouchableOpacity onPress={() => router.push('../public/forgotPassword')}>
              <Text style={style.hyperlink}>Click here</Text>
            </TouchableOpacity>
          </View>
      </View>
    </View>
    </ImageBackground>
  );
}
//for background see https://www.youtube.com/watch?v=_oFWg_NlKdo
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
  errorBox:{
    borderColor:"black",
    backgroundColor:"#FEE9E8",
  },
 innerContainer: {
    backgroundColor: 'white',
    borderRadius: '10px',
    paddingTop: 50,
    paddingBottom: 20,
    paddingLeft: 20,
    paddingRight: 20,
    boxShadow: '0 4 6 rgba(0, 0, 0, 0.1)',
    width: '40%',
    height: "80%",
},
  logo: {
    display: 'flex',
        alignItems: 'center',
        gap: '10',
  },
  Email:{
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    marginBottom: 0,
    paddingBottom: 0,
  },
  LoginButton:{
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
  Password:{
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingBottom: 10,
  },
  TextBox:{
    borderWidth: 1,
    borderRadius: 5,
    width: "100%",
    height: 35,
    marginBottom: 2,
    fontFamily: 'sans-serif',
    fontSize: 15,
    color: "#303030",
    paddingLeft: 20,
    paddingRight: 20,
  },

  TextBoxFocused:{
    backgroundColor: "#F3F3F3",
  },

  ButtonContainer:{
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 10,
  },
  ButtonPassword:{
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 10,
  },
  ConsistantFont:{
    fontFamily: 'Arial',
    color: '#3F3F3F',
    fontWeight: '500',
    fontSize: 18,
    padding: 10,
  },
  ConsistantTitle: {
    fontFamily: 'Arial',
    color: '#303030',
    fontWeight: 'bold',
    fontSize: 27,
    padding: 10,
  },
  hyperlink: {
    color: '#1762CF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginBottom: 5,
  },
  ButtonText: {
    color: 'white',
    fontFamily: 'Arial, sans-serif',
  },
});


