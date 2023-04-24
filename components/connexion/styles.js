
import {StyleSheet,Dimensions} from 'react-native';

const styles= StyleSheet.create({

    container:{
        backgroundColor:'#D8F0FB',
        flex:1,
        alignItems : 'center',
        justifyContent : 'center',

    },
    scrollContainer:{
        
    },
    title:{
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 30,
    },
    form:{
        paddingHorizontal: 20,
    },
    inputContainer:{
        marginBottom: 20,
    },
    input:{
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        fontSize: 16,
    },
    button:{
        backgroundColor: '#007AFF',
        paddingVertical: 15,
        borderRadius: 10,
        marginTop: 20,
    },
    buttonText:{
        color: '#fff',
        fontWeight: 'bold',
        textAlign: 'center',
        fontSize: 18,
    },
    signUpLink:{
        marginTop: 20,
        textAlign: 'center',
        fontSize: 16,
        color: '#888',
        textDecorationLine: 'underline',
        alignItems: 'center',
    },
    error: {
        backgroundColor: 'red',
        color: 'white',
        padding: 10,
        textAlign: 'center',
      },
      success :{
        backgroundColor: 'green',
        color: 'white',
        padding: 10,
        textAlign: 'center',
      },
      signupText:{
        textAlign:'center',
        marginTop:10,
        
      }

});

export default styles;