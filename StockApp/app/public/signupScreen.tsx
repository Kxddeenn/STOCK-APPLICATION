import React, { useState, useEffect } from 'react';
import { View, Text,TouchableOpacity, Button, Image, StyleSheet, Dimensions, ImageBackground } from 'react-native';
import { TextInput } from 'react-native-gesture-handler';
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth"; 
import { collection, query, where, getDocs, addDoc, getDoc, QuerySnapshot, doc, setDoc } from 'firebase/firestore';
import { auth, dataBase, user } from "../../firebaseConfig";
import validator from "validator";
import { Video, ResizeMode } from 'expo-av';
import { push } from 'expo-router/build/global-state/routing';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function SignupScreen() {
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));
  const [email, SetEmail] = useState('');
  const [password, SetPassword] = useState('');
  const [confirmPass, SetConfirmPass] = useState('');
  const [firstName, SetFName] = useState('');
  const [lastName, SetLName] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [matchPasswordError, setMatchError] = useState('');
  const [firstNameError, setFNameError] = useState('');
  const [lastNameError, setLNameError] = useState('');

  const [isEmailInvalid, setIsEmailInvalid] = useState(false);
  const [isPasswordInvalid, setIsPasswordInvalid] = useState(false);
  const [isConfirmPassInvalid, setIsConfirmPassInvalid] = useState(false);
  const [isFirstNameInvalid, setIsFirstNameInvalid] = useState(false);
  const [isLastNameInvalid, setIsLastNameInvalid] = useState(false);

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({window}) => {
      setDimensions(window);
    });

    return () => subscription.remove();
  
  }, []);


  const handleSignUp = async () => {

    // Email check
    if (!checkValidEmail(email)){
      setEmailError("❗Please enter a valid email address");
      setIsEmailInvalid(true);
      return;
    }
    else{
      setEmailError('');
      setIsEmailInvalid(false);
    }

    // first & last names check
    const checkname = checkValidNames(firstName, lastName);

    if (checkname == 1){
      setFNameError("❗First name must only contain letters.")
      setIsFirstNameInvalid(true);
      return;
    }
    else{
      setFNameError("");
      setIsFirstNameInvalid(false);
    }

    if (checkname == 2){
      setLNameError("❗Last name must only contain letters.")
      setIsLastNameInvalid(true);
      return;
    }
    else {
      setLNameError("");
      setIsLastNameInvalid(false);
    }

    // check password 
    const checkpassword = checkValidPassword(password, confirmPass);

    if (checkpassword == 1){
      setMatchError("❗Passwords do not match.");
      setIsPasswordInvalid(true);
      setIsConfirmPassInvalid(true);
      return;
    }
    else{
      setMatchError("");
      setIsPasswordInvalid(false);
      setIsConfirmPassInvalid(false);
    }

    if (checkpassword == 2){
      setPasswordError("❗Please ensure that password has 1 uppercase character, 1 number and 1 symbol.");
      setIsPasswordInvalid(true);
      setIsConfirmPassInvalid(true);
      return;
    }
    else {
      setPasswordError("");
      setIsPasswordInvalid(false);
      setIsConfirmPassInvalid(false);
    }

    try {
    // Everything runs well, create the user to firebase
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await sendEmailVerification(user);

    // // Add user data to database
    // const userRef = collection(dataBase, "users");
    // const userDocRef = await addDoc(userRef, {
    //   uid: user.uid,
    //   email: user.email,
    //   firstname: firstName,
    //   lastname: lastName,
    //   createdAt: new Date()
    // });

    // // adding options data for later use 
    // const optionsRef = collection(dataBase, "users", userDocRef.id, "options");
    // await addDoc(optionsRef, {
    //   placeholder: "",
    //   createdAt : new Date()
    // });

    const userDocRef = doc(dataBase, "users", user.uid)

    await setDoc(userDocRef, {
      uid: user.uid,
      email: user.email,
      firstname: firstName,
      lastname: lastName,
      createdAt: new Date()
    })

    const optionsRef = collection(dataBase, "users", user.uid, "options")
    router.push('../public/validateEmail');

    }
    catch (error : any){
      console.error("Error during sign-up", error.message);
      if (error.code === "auth/email-already-in-use"){
        setEmailError("❗That email is already taken. Please use another one.")
        setIsEmailInvalid(true);
      }
      if (error.code === "auth/weak-password"){
        setPasswordError("❗Password must be greater than 6 characters.")
        setIsPasswordInvalid(true);
        setIsConfirmPassInvalid(true);
      }
      else{
        console.error ("Something interesting happened.")
      }
    } 
  };

  // using validator to confirm email address
  const checkValidEmail = (emailInput : string): boolean => {
    return validator.isEmail(emailInput);
  }


  const checkValidPassword = (passwordInput : string, confirmPass : string): number => {

    const options = {
      minLength: 6,
      minUppercase: 1,
      minNumbers: 1, 
      minSymbols: 1
    }

    if (confirmPass != passwordInput){
      return 1;
    }
    else if (!validator.isStrongPassword(password, options)){
      return 2;
    }
    return 3;
  }

  // confirm that first and last names aren't blank
  const checkValidNames = (firstName : string, lastName : string): number => {
    if (!validator.isAlpha(firstName)){
      return 1;
    }
    else if (!validator.isAlpha(lastName)){
      return 2;
    }
    else {
      return 3; 
    }
  }

  // function to check if all inputs have been filled out
  const readyToCreate = () => {
    return !(email && firstName && lastName && password && confirmPass)
  }

  return (
   <ImageBackground source={require('../../assets/images/Background1.avif')}
        style={style.background}
        resizeMode="cover"
    >
    <View style={[style.outerContainer]}>
      <View style={style.innerContainer}>
        <View style={style.logo}>
          <Image source={require('../../assets/images/StonkXLogo.png')} style={{ width: 100, height: 100 }} />
        </View>
        <Text style={style.ConsistantTitle}> Create an account </Text>
        
        <Text style={style.ConsistantFont}> Email: </Text>
        <TextInput 
          style={[style.TextBox, isEmailInvalid && style.errorBox]} 
          value={email} 
          onChangeText={SetEmail}
          autoComplete='off'
          textContentType='none'
        />
        {emailError !== '' && (
          <Text style={style.ErrorText}>{emailError}</Text>
        )}
        <View style={style.FLbox}> 
          <View style={style.InnerFL}>
            <Text style={style.ConsistantFont}>First Name: </Text>
            <TextInput 
            style={[style.TextBox2, isFirstNameInvalid && style.errorBox]}
              value={firstName} 
              onChangeText={SetFName}
              autoComplete='off'
              textContentType='none'
              />
            {firstNameError !== '' && (
              <Text style={style.ErrorText}>{firstNameError}</Text>
            )}
          </View>
          <View style={style.InnerFL}>
            <Text style={style.ConsistantFont}>Last Name:</Text>
            <TextInput
            style={[style.TextBox2, isLastNameInvalid && style.errorBox]} 
            value={lastName} 
            onChangeText={SetLName}
            autoComplete='off'
            textContentType='none'
            />
            {lastNameError !== '' && (
              <Text style={style.ErrorText}>{lastNameError}</Text>
            )}
          </View>
        </View>
        <View style={style.GovernmentID}>
          <Text style={style.MiniText}>Enter your first and last name as they appear on your government-issued ID.</Text>
        </View>
        <Text style={style.ConsistantFont}> Password: </Text>
        <TextInput
         style={[style.TextBox, isPasswordInvalid && style.errorBox]}
          value={password}
           onChangeText={SetPassword}
           secureTextEntry={true}
           autoComplete='off'
            textContentType='none'
           />
        {passwordError !== '' && (
          <Text style={style.ErrorText}>{passwordError}</Text>
        )}

        <Text style={style.MiniText}>Your password must be at least 6 characters, include 1 capital and special character.</Text>

        <Text style={style.ConsistantFont}> Confirm Password: </Text>
        <TextInput
         style={[style.TextBox, isConfirmPassInvalid && style.errorBox]} 
         value={confirmPass}
          onChangeText={SetConfirmPass}
          secureTextEntry={true}
          autoComplete='off'
          textContentType='none'
          />  
        {matchPasswordError !== '' && (
          <Text style={style.ErrorText}>{matchPasswordError}</Text>
        )}


        <TouchableOpacity style={style.Button} onPress={handleSignUp} disabled={readyToCreate()} >   
          <Text style={style.ButtonText}>Sign Up</Text>
        </TouchableOpacity>

        <View style={style.LogInOuter}>
          <Text style={style.logIn}>Already have an account?</Text>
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
 outerContainer: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
}, 
  background: {
  flex: 1,
  resizeMode: 'cover', 
  justifyContent: 'center',
  alignItems: 'center',
  backgroundRepeat: "no-repeat",
},
  innerContainer: {
    backgroundColor: 'white',
    borderRadius: '10px',
    paddingTop: 50,
    paddingBottom: 20,
    paddingLeft: 20,
    paddingRight: 20,
    boxShadow: '0 4 6 rgba(0, 0, 0, 0.1)',
},
  FLbox:{
    flex:1,
    flexDirection:"row",
    justifyContent:"space-between",
    alignContent: "flex-start",
  },
  InnerFL:{
    flex:1,
    flexDirection:"column",
    justifyContent:"center",
  },
  TextBox2:{
    borderWidth: 1,
    borderRadius: 5,
    width: "85%",
    height: 35,
    textAlignVertical: "center",
    color: "#303030",
    fontWeight: 'medium',
    fontFamily: 'Arial, sans-serif',
    fontSize: 15,
    marginLeft: 10,
    paddingLeft: 20,
    paddingRight: 20,
  },
  GovernmentID:{
    padding: 10,
    justifyContent: "flex-start",
    alignContent: "flex-start",
  },
  TextBox:{
    borderWidth: 1,
    borderRadius: 5,
    width: "100%",
    height: 35,
    color: "#303030",
    fontWeight: 'medium',
    fontFamily: 'sans-serif',
    fontSize: 15,
    paddingLeft: 20,
    paddingRight: 20,
    
  },
  errorBox:{
    borderColor:"red",
    backgroundColor:"#FEE9E8",
  },
  logo: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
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
    color: "#303030",
    fontWeight: 'bold',
    fontSize: 25,
    marginBottom: 10,
  },
  ButtonText:{
        color: "white",
        fontFamily:"Arial, sans-serif",
        alignItems: 'center',
      },
  
  Button:{
      marginBottom: 10,
      backgroundColor: '#3F3F3F',
      borderColor: '#3F3F3F',
      borderWidth: 2,
      borderRadius: 5,
      alignItems: "center",
      paddingTop: 6,
      paddingBottom: 6,
      marginTop: 15,
      },
  ErrorText:{
    color: "red",
    marginLeft: 10,
  },
  logIn: {
    marginTop: 10,
    marginBottom: 10,
    fontFamily: 'Arial',
    color: '#3F3F3F',
    fontWeight: '500',
    fontSize: 18,
  },
  hyperLink: {
    color: '#1762CF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10
  },
  TextBoxFocused:{
    backgroundColor: "#F3F3F3"
  },
  LogInOuter:{
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 10,
  },
  MiniText:{
    fontFamily: 'Arial',
    color: '#3F3F3F',
    fontWeight: '500',
    fontSize: 12,
    padding: 10,
    textAlign: "left",
  },
});

