import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image, Alert, Modal, Pressable } from 'react-native';

// doc modal https://reactnative.dev/docs/modal

const App = () => {
  const [followers, setFollowers] = useState(41);
  const [views, setViews] = useState(40);
  const [isSeen, setIsSeen] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const handleFollow = () => {
    // f para usar el ultimo valor
    if (isFollowing) {
      setFollowers(f => f - 1);
    } else {
      setFollowers(f => f + 1);
    }
    setIsFollowing(prev => !prev);
  };

  const openModal = () => {
    setModalVisible(true);
    Alert.alert("Modal abierto", "Se abrió la historia");

    // solo se aumenta una vez
    // por ser el mismo "usuario"
    if (!isSeen) {
      setViews(v => v + 1);
      setIsSeen(true);
    }
  };

  const closeModal = () => {
    setModalVisible(false);
    Alert.alert("Modal cerrado", "Se cerró la historia");
  };

  return (
    <View style={styles.container}>
      {/* Username */}
      <Text style={styles.username}>karenki__</Text>

      {/* Parte superior */}
      <View style={styles.topSection}>
        <Modal
          animationType="fade"
          transparent={false}
          visible={modalVisible}
          onRequestClose={closeModal}
        >
          <View style={styles.modalContainer}>
            <Image
              source={require('./assets/images/post1.jpg')}
              style={styles.fullscreenImage}
            />
            <Pressable
              style={styles.closeButton}
              onPress={closeModal}
            >
              <Text style={styles.closeText}>✕</Text>
            </Pressable>
            <Text style={styles.viewsOverlay}>{views} views</Text>
          </View>
        </Modal>
        <Pressable
          style={[
            styles.button,
            styles.buttonOpen,
            { backgroundColor: isSeen ? 'gray' : '#FF2BFC' },
          ]}
          onPress={openModal}>
          <Image
            source={require('./assets/images/porfilePicture.jpg')}
            style={styles.profilePic}
          />
        </Pressable>

        <View style={styles.rightSection}>
          <Text style={styles.name}>Karen Cervantes</Text>

          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>35</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Bio */}
      <Text style={styles.bio}>karen's memories</Text>

      {/* Botones */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[
            styles.followButton,
            { backgroundColor: isFollowing ? '#eee' : '#0095f6' }
          ]}
          onPress={handleFollow}
        >
          <Text
            style={[
              styles.followText,
              { color: isFollowing ? 'black' : 'white' }
            ]}
          >
            {isFollowing ? 'Unfollow' : 'Follow'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.messageButton}>
          <Text style={styles.messageText}>Message</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.postsContainer}>
          <Image source={require('./assets/images/post1.jpg')} style={styles.postImage} />
          <Image source={require('./assets/images/post2.jpg')} style={styles.postImage} />
          <Image source={require('./assets/images/post3.jpg')} style={styles.postImage} />
          <Image source={require('./assets/images/post4.jpg')} style={styles.postImage} />
          <Image source={require('./assets/images/post5.jpg')} style={styles.postImage} />
          <Image source={require('./assets/images/post6.jpg')} style={styles.postImage} />
        </View>
      </View>
    </View>
  );
}

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingTop: 50,
  },
  username: {
    fontSize: 22,
    fontWeight: 'bold',
    // marginBottom: 20,
    marginVertical: 20,
  },
  topSection: {
    // backgroundColor: 'green',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  profilePic: {
    width: 90,
    height: 90,
    borderRadius: 50,
  },
  rightSection: {
    width: '60%',
  },
  statsContainer: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'space-around',
    // backgroundColor: 'red',
  },
  statNumber: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  statLabel: {
    fontSize: 12,
    color: 'gray',
  },
  name: {
    fontWeight: 'bold',
    marginTop: 15,
    marginHorizontal: 15,
  },
  bio: {
    marginTop: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 15,
  },
  followButton: {
    flex: 1,
    // backgroundColor: '#0095f6',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginRight: 5,
  },
  messageButton: {
    flex: 1,
    backgroundColor: '#eee',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginLeft: 5,
  },
  followText: {
    // color: 'white',
    fontWeight: 'bold',
  },
  messageText: {
    fontWeight: 'bold',
  },
  postsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 20,
  },
  postImage: {
    width: '32%',
    aspectRatio: 1,
    margin: 1
  },

  // para el modal
  button: {
    borderRadius: 50,
    padding: 3,
    elevation: 2,
  },
  // buttonOpen: {
  //   backgroundColor: 'gray',
  // },
  modalContainer: {
    flex: 1,
    backgroundColor: 'black',
  },
  fullscreenImage: {
    flex: 1,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 20,
  },
  closeText: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
  },
  viewsOverlay: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});