import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Dimensions,
    Image,
    Modal,
    Pressable,
    StatusBar,
    StyleSheet,
    View,
} from "react-native";
import Toast, { BaseToast } from "react-native-toast-message";

const toastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: "green", backgroundColor: "#222" }}
      text1Style={{ color: "white", fontWeight: "bold" }}
      text2Style={{ color: "#ddd" }}
    />
  ),
  error: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: "red", backgroundColor: "#222" }}
      text1Style={{ color: "white", fontWeight: "bold" }}
      text2Style={{ color: "#ddd" }}
    />
  ),
};

const { width, height } = Dimensions.get("window");

const ImagePreviewModal = ({ visible, image, onClose }) => {
  const [liked, setLiked] = useState(false);
  if (!image) return null;

  const onLike = () => {
    // Handle like action
    setLiked((prev) => !prev);
    Toast.show({
      type: "success",
      text1: "Image liked",
    });
    console.log("Image liked");
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
      onRequestClose={onClose}
    >
      <StatusBar backgroundColor="rgba(0,0,0,0.9)" barStyle="light-content" />
      <View style={styles.overlay}>
        <Pressable style={styles.closeButton} onPress={onClose}>
          {/* <Text style={styles.closeIcon}>X</Text> */}
          <Ionicons name="close" size={28} color="#fff" />
        </Pressable>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: image.largeImageURL || image.webformatURL }}
            style={styles.image}
            resizeMode="contain"
            loadingIndicatorSource={{ uri: image.previewURL }}
          />
          <View style={styles.actionRow}>
            <Pressable style={styles.actionButton} onPress={null}>
              <Ionicons name="download-outline" size={28} color="#fff" />
            </Pressable>
            <Pressable style={styles.actionButton} onPress={onLike}>
              <Ionicons name={liked ? "heart" : "heart-outline"} size={28} color="#fff" />
            </Pressable>
            <Pressable style={styles.actionButton} onPress={null}>
              <Ionicons name="share-social-outline" size={28} color="#fff" />
            </Pressable>
          </View>
        </View>
        <Toast config={toastConfig} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(22, 21, 21, 0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    width: width * 0.95,
    height: height * 0.7,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    // resizeMode: "contain",
    borderRadius: 16,
  },
  closeButton: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 24,
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
    gap: 24,
  },
  actionButton: {
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 24,
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 12,
  },
});

export default ImagePreviewModal;
