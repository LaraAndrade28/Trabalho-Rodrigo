
import {
  StyleSheet,
  ScrollView,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  Text
} from "react-native";

const { width } = Dimensions.get("window");

const DATA = [
  {
    id: "1",
    image: require("../../assets/images/imagem1.jpg"),
  },

  {
    id: "2",
    image: require("../../assets/images/imagem2.png"),
  },

  {
    id: "3",
    image: require("../../assets/images/imagem3.jpg"),
  }
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.PaiDeTodos}>
      <View style={styles.header}>
        <View style={styles.topo}>
            <TouchableOpacity style={styles.heart}> 👤</TouchableOpacity>
         <Image
          source={require("../../assets/images/imagem11.png")}
          style={styles.logo}
         />
            <TouchableOpacity style={styles.heart}> ♡</TouchableOpacity>
        </View>
        <View style={styles.pesquisa}>
          <TextInput
             style={styles.input}
             placeholder="O que você precisa?..."
             placeholderTextColor="#afafaf"
         />

          <TouchableOpacity style={styles.btnBusca}>
             🔎︎
             </TouchableOpacity>
        </View>
      </View>

      <View style={styles.container}>
        <View style={styles.box1}>
           <TouchableOpacity style={styles.cardCategoria}>
              <Image
               source={require("../../assets/images/imagem9.png")}
               style={styles.icon}
            />
            <Text style={styles.textCategoria}>Pássaros</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cardCategoria}>
              <Image
               source={require("../../assets/images/imagem8.png")}
               style={styles.icon}
            />
            <Text style={styles.textCategoria}>Peixes</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cardCategoria}>
              <Image
               source={require("../../assets/images/imagem10.png")}
               style={styles.icon}
          />
          <Text style={styles.textCategoria}>Outros Pets</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.box1dois}>

        <TouchableOpacity style={styles.cardCategoriaGrande}>
           <Image
            source={require("../../assets/images/imagem6.png")}
            style={styles.icon}
          />
          <Text style={styles.textCategoria}>Gato</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cardCategoriaGrande}>
           <Image
            source={require("../../assets/images/imagem7.png")}
            style={styles.icon}
          />
          <Text style={styles.textCategoria}>Cachorro</Text>
        </TouchableOpacity>

        </View>

        <View style={styles.box2}>
          <FlatList
            data={DATA}
            pagingEnabled
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Image
                source={item.image}
                style={styles.image}
              />
            )}
          />
        </View>
        <View style={styles.dots}>
          <View style={styles.dotAtivo}></View>
          <View style={styles.dot}></View>
          <View style={styles.dot}></View>
      </View>
       <Text style={styles.titulo}>
        Ofertas da semana
      </Text>

      <View style={styles.ofertasContainer}>

        <View style={styles.cardOferta}>
          <Image
            source={require("../../assets/images/imagem4.png")}
            style={styles.imagemOferta}
          />

          <Text style={styles.nomeProduto}>
            Areia Viva Verde - 3kg 
          </Text>

          <Text style={styles.preco}>
            R$ 59,90
          </Text>
        </View>

        <View style={styles.cardOferta}>
          <Image
            source={require("../../assets/images/imagem5.png")}
            style={styles.imagemOferta}
          />

          <Text style={styles.nomeProduto}>
            Casinha Pet
          </Text>

          <Text style={styles.preco}>
            R$ 129,90
          </Text>
        </View>

      </View>
      <View style={styles.barradeBaixo}>
        <TouchableOpacity
          text="🏪"
        />
        <TouchableOpacity
          text="💉"
        />
        <TouchableOpacity
          text="✂️"
        />
        <TouchableOpacity
          text="🏅"
        />
        <TouchableOpacity
          text="🛒"
        />
      </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  PaiDeTodos: {
    flex: 1,
    backgroundColor: "#f7fff9"
  },

  header: {
    justifyContent: "space-between",
    alignItems: "center",
  },
  topo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 15,
    marginTop: 20,
  },
  pesquisa: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    width: "90%",
  },

  logo: {
    width: 100,
    height: 100,
    fontWeight: "bold",
    color: "#d8a628",
  },

  heart: {
    fontSize: 28,
  },

 searchArea: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
    gap: 10,
  },

  input: {
    flex: 1,
    height: 45,
    backgroundColor: "#ebe7e2",
    borderRadius: 10,
    paddingHorizontal: 15,
  },

  btnBusca: {
    width: 45,
    height: 45,
    backgroundColor: "#ebe7e2",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    paddingHorizontal: 15,
    marginTop: 20,
  },

  containerCategorias: {
    gap: 10,
  },

  cardCategoria: {
    width: "31%",
    backgroundColor: "#a8ab35",
    borderRadius: 8,
    padding: 8,
    alignItems: "center",
    margin: 5,
  },

  cardCategoriaGrande: {
    width: "48%",
    backgroundColor: "#a8ab35",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
  },

  icon: {
    width: 40,
    height: 40,
  },

  textCategoria: {
    marginTop: 5,
    color: "#fff",
    fontWeight: "600",
  },

  box2: {
    marginTop: 25,
  },
  box1:{
    flexDirection:'row'
    
  },
  box1dois:{
    flexDirection:'row',
    justifyContent:'space-between',
    marginTop: 2,
  },
  image: {
    width: width - 40,
    height: 250,
    borderRadius: 8,
    resizeMode: "cover",
  },

  dots: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    gap: 8,
  },

  dotAtivo: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#c9b67d",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#ddd",
  },

  titulo: {
    marginTop: 35,
    fontSize: 24,
    fontWeight: "600",
    color: "#444",
  },

  ofertasContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 40,
  },

  cardOferta: {
    width: "46%",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ddd",},

  imagemOferta: {
    width: "100%",
    height: 120,
    resizeMode: "contain",
  },

  nomeProduto: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "500",
  },

  preco: {
    marginTop: 5,
    fontSize: 18,
    fontWeight: "bold",
    color: "#7c8b22",
  },

  barradeBaixo: {
    height: 60,
    backgroundColor: "#fbff79",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
});