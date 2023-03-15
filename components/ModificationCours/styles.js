import {StyleSheet} from 'react-native';

const Styles=StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
        margin: 10,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: 'black',
      },
      title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
      },
      text: {
        marginBottom: 5,
      },
      indisponible :{
        marginLeft :10,
      },
      disponible :{
        marginLeft :10,
      },
      input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginVertical: 10,
        paddingHorizontal: 10,
        borderRadius: 5,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 5,
    },
});
export default Styles;