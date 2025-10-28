import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    card: {
        padding: 10,
        borderWidth: 1,
        borderRadius: 20,
        flexDirection: "row",
        gap: 25,
        elevation: 5,
        marginVertical: 10,
        justifyContent: "space-between",
    },
    cardTextList: {
        color: "black",
    },
    cardIcons: {
        flexDirection: "row",
    },

});

export { styles };
