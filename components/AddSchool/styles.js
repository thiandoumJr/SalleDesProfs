import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container:{
        backgroundColor:'#D8F0FB',
        flex:1,
    },
    infos:{
        justifyContent:'space-between',
        alignItems:'center',
        flexDirection:'row',
        marginTop :10,
        marginLeft :5,
        
        
    },
    imgDiv:{
        height:200,
        width:170,
        alignItems:'flex-start',
        marginTop:10,
        marginLeft:20
    },
    IdentifiantDiv:{
        height: 200,
        width: 200,  
        alignItems: 'center',
        marginTop : -310,
        justifyContent : 'flex-end',
        marginLeft :220,
       
      },
      
    img:{
        marginTop:20,
        borderWidth:2
    },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // modalContent: {
  //   backgroundColor: 'white',
  //   padding: 22,
  //   borderRadius: 4,
  //   borderColor: 'rgba(0, 0, 0, 0.1)',
  // },
  modalTitle: {
    marginBottom: 15,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    width: '100%',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: '#ff6347',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginHorizontal: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
    },
    modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 5,
    width: '80%'
    },
    modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10
    },
    input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10
    },
    buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around'
    },
    button: {
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 5,
    margin: 5
    },
    buttonText: {
    color: '#fff',
    fontSize: 18
    },
    matieres: {
        fontSize: 14,
        marginTop: 5,
        marginLeft : 5,
        fontStyle: 'italic',
        color : 'black',
        fontWeight : 'bold',
      },
      profile: {
        margin: 10,
        alignItems: 'flex-start',
      },
      profilePicture: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginTop : 20,
      },
      indisponible :{
        marginLeft :10,
      },
      disponible :{
        marginLeft :10,
      },
      schoolItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        backgroundColor: '#ddd',
        borderRadius: 5,
        },
        addSchoolContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 10,
        marginVertical: 5,
        },
        addSchoolInput: {
        flex: 1,
        height: 40,
        borderWidth: 1,
        borderColor: '#ccc',
        paddingHorizontal: 10,
        borderRadius: 5,
        },
        addButton: {
        marginLeft: 10,
        backgroundColor: 'blue',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 5,
        },
        addButtonText: {
        color: 'white',
        fontWeight: 'bold',
        },
          header: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 10,
            justifyContent: 'space-between',
    // paddingHorizontal: 16,
    // height: 60,
    // borderBottomWidth: 1,
    // borderBottomColor: '#ccc',
          },
          headerIcon: {
            marginLeft: 10,
            marginRight: 10,
            fontSize: 20,
            color: 'black',
          },
          headerText: {
            fontSize: 15,
            fontWeight: 'bold',
            fontFamily: 'monospace',
            color: 'black',

          },
          form: {
            flexDirection: 'column',
            alignItems: 'center',
            textAlign : 'center',
            marginBottom: 10,
          },
          input: {
            flex: 1,
            borderWidth: 1,
            borderColor: 'black',
            borderRadius: 5,
            marginRight: 10,
            padding: 10,
          },
          addButton: {
            backgroundColor: 'blue',
            padding: 10,
            borderRadius: 5,
            

            
            },
            addButtonText: {
            color: 'white',
            fontWeight: 'bold',
            textAlign: 'center',
            },
            modalContainer: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0,0,0,0.5)',
            },
            modalContent: {
            backgroundColor: 'white',
            borderRadius: 10,
            padding: 20,
            width: '80%',
            alignItems: 'center',
            },
            modalTitle: {
            fontSize: 20,
            fontWeight: 'bold',
            marginBottom: 20,
            },
            modalInput: {
            borderWidth: 1,
            borderColor: 'black',
            borderRadius: 5,
            padding: 10,
            marginBottom: 20,
            width: '100%',
            },
            modalButton: {
            backgroundColor: 'blue',
            padding: 10,
            borderRadius: 5,
            width: '100%',
            },
            modalButtonText: {
            color: 'white',
            fontWeight: 'bold',
            textAlign: 'center',
            },
            schoolsContainer: {
                padding: 1,
              },
              schoolItem: {
                backgroundColor: '#FFFFFF',
                borderWidth: 1,
                borderColor: '#000000',
                padding: 1,
              },
              schoolName: {
                fontSize: 16,
                fontWeight: 'bold',
              },
              emptyListText: {
                fontSize: 20,
                color: 'red',
                textAlign: 'center',
                
                fontStyle: 'italic',
              },
});

export default styles;
