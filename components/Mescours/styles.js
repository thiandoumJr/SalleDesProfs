import {StyleSheet} from 'react-native';

const Styles=StyleSheet.create({
    header:{
        height:100,
        width:'100%',
        borderBottomWidth:1,
        marginTop:10
    },
    searchBar:{
        marginTop:10,
        width:'100%',
        height:50,
        flexDirection:'row'
    },
    searchView:{
        height:37,
        width:300,
        marginLeft:20,
        borderWidth:1,
        borderRadius:10,
        backgroundColor:'#C4C8CC',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        overflow:'visible',
        marginTop:5,
        marginRight:20
    },
    categorie:{
        height:35,
        width:'100%',
        borderBottomWidth:1,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between'
    },
    body:{
        width:'100%',
        backgroundColor:'#D8F0FB',
        flex:1
    },
    headList:{
        width:'100%',
        height:40,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between'
    },
    offre:{
        height:300,
        width:'95%',
        borderWidth:1,
        backgroundColor:'white',
        marginLeft:10
    },
    offres:{
        height:'1',
        width:'95%',
        borderWidth:1,
        backgroundColor:'white',
        marginLeft:10,
        marginBottom:20,
        flex:1
    },
    searchView:{
        height:37,
        width:300,
        marginLeft:20,
        borderWidth:1,
        borderRadius:10,
        backgroundColor:'#C4C8CC',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        overflow:'visible',
        marginTop:5,
        marginRight:20
    },
    img:{
        height:50,
        width:50
    },
    logoOffreDispo:{
        width:15,
        height:15,
        backgroundColor:'#4CF482',
        borderRadius:20
    },
    viewImg:{
        height:50,
        width:100
    },
    viewPriseEnChargeEnfant:{
        width:35,
        height:25,
        backgroundColor:'#D8F0FB',
        borderWidth:1,
        borderRadius:10,
        alignItems:'center',
        marginLeft: 10,
    },
    viewSalaireMensuel:{
        width:80,
        height:26,
        backgroundColor:'#D8F0FB',
        borderWidth:1,
        borderRadius:10,
        alignItems:'center'
    },
    puces:{
        width:10,
        height:10,
        backgroundColor:'black',
        borderRadius:20,
        marginLeft:5
    },
    itemContainer: {
        backgroundColor: 'white',
        padding: 20,
        marginVertical: 8,
        marginHorizontal: 16,
        borderRadius: 10,
        
      },
      itemTitle: {
        fontSize: 25,
        fontWeight: 'bold',
        fontFamily: 'monospace',
        marginBottom: 10,
        textAlign : 'center'
      },
      itemDetailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        
      },
      itemDetail: {
        backgroundColor:'#D8F0FB',
        borderRadius: 5,
        padding: 10,
        marginHorizontal: 5,
        flex: 1,
        alignItems: 'center',
      },
      itemLabel: {
        fontSize: 15,
        fontFamily: 'monospace',
        fontWeight: 'bold',
        marginBottom: 5,
      },
      itemValue: {
        fontSize: 20,
        fontFamily: 'monospace',
        textAlign: 'center',
        fontWeight: 'bold',
      },
      itemValueid: {
        fontSize: 20,
        fontFamily: 'monospace',
        textAlign: 'center',
        fontWeight: 'bold',
        marginLeft : 150
      },
      itemOffre: {
        flexDirection: 'row',
        marginBottom: 10,
        justifyContent: 'space-between'
       
      },
      itemOffreLabel: {
        fontSize: 15,
        fontFamily: 'monospace',
        fontWeight: 'bold', 
        marginLeft : -80
        
      },
      itemOffreIcon: {
        marginRight: 5,
      },
      disponibilite :{
        flexDirection :'row',
        marginLeft :50,
      },
      viewSalaireMensuel:{
        width:80,
        height:26,
        backgroundColor:'#D8F0FB',
        borderWidth:1,
        borderRadius:10,
        alignItems:'center',
        
    },
      
});
export default Styles;