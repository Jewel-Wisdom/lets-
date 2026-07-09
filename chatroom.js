const firebaseConfig = {
    apiKey: "AIzaSyAKIqVQK6YNvq9i44oe8md_QgoCC6zGkpw",
    authDomain: "lets-chat-e08f1.firebaseapp.com",
    databaseURL: "https://lets-chat-e08f1-default-rtdb.firebaseio.com",
    projectId: "lets-chat-e08f1",
    storageBucket: "lets-chat-e08f1.firebasestorage.app",
    messagingSenderId: "628194541335",
    appId: "1:628194541335:web:76a18c9b1ff43d88bf4152",
    measurementId: "G-VG7W9ZSGZR"
};

firebase.initializeApp(firebaseConfig);

user_name = localStorage.getItem("user_name");
document.getElementbyID(user_name).innerHTML = "Welcome" + user_name + "!"

function addRoom() {
    room_name = document.getElementbyID("room_name").value;


    firebase.database().ref("/").child(room_name).update({
        purpose: "adding room name"

    });
    localStorage.setItem("room_name", room_name);

    window.location = "chatpage.html";
}

function getData() {
    firebase.database().ref("/").on('value', function (snapshot) {
        document.getElementbyId("output").innerHTML = "";
        snapshot.forEach(function (childSnapshot) {
            childKey = childSnapshot.key;
            Room_names = childKey;
            console.log(Room_names);
            row = "<div class=room_name id=" + Room_names + "onclick='redirectToRoomName(this.id)'>#" +
                Room_names + "</div> <hr>"
            document.getElementBYId("output").innerHTML += row
        });
    });
}
getData();

function redirectToRoomName(name) {
    console.log(name);

    localStorage.setItem("room_name", name);

    window.location = "chatpage.html";
}

function logout() {
    localStorage.removeItem("user_name")
    localStorage.removeItem("room_name")
    window.location = "index.html";
}
