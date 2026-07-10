import { useEffect, useState } from "react";

import {
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  setDoc,
  doc,
  getDocs,
  deleteDoc,
} from "firebase/firestore";

import { auth, provider, db } from "../firebase";

import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import Call from "../components/Call";
import VideoCall from "../components/VideoCall";


export default function Chat() {

  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);

  const [selectedUser, setSelectedUser] = useState(null);

  const [callingUser, setCallingUser] = useState(null);
  const [videoCallingUser, setVideoCallingUser] = useState(null);



  // Login
  const login = async () => {
    try {

      const result = await signInWithPopup(
        auth,
        provider
      );

      const user = result.user;


      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
        }
      );


    } catch (err) {
      console.log(err);
    }
  };



  // Logout
  const logout = async () => {
    await signOut(auth);
  };



  // Current user
  useEffect(() => {

    const unsub = onAuthStateChanged(
      auth,
      (user) => {
        setCurrentUser(user || null);
      }
    );


    return () => unsub();

  }, []);




  // Users
  useEffect(() => {

    const loadUsers = async () => {

      const snap = await getDocs(
        collection(db, "users")
      );


      const arr = [];


      snap.forEach((item)=> {
        arr.push(item.data());
      });


      setUsers(arr);

    };


    if(currentUser){
      loadUsers();
    }


  }, [currentUser]);





  // Messages
  useEffect(() => {


    const q = query(
      collection(db,"messages"),
      orderBy("createdAt","asc")
    );


    const unsub = onSnapshot(
      q,
      (snapshot)=>{


        const arr = [];


        snapshot.forEach((item)=>{

          arr.push({
            id:item.id,
            ...item.data()
          });

        });


        setMessages(arr);

      }
    );


    return ()=>unsub();


  }, []);






  // Send Message
  const sendMessage = async (user,text)=>{


    if(!text.trim()) return;


    await addDoc(
      collection(db,"messages"),
      {

        senderId:currentUser.uid,

        receiverId:user.uid,

        text,

        time:new Date()
          .toLocaleTimeString(),

        createdAt:new Date()

      }
    );


  };






  // Delete Message
  const deleteMessage = async (id)=>{

    try{

      await deleteDoc(
        doc(db,"messages",id)
      );


    }catch(err){

      console.log(err);

    }

  };






  // Call
  const startCall = (user)=>{
    setCallingUser(user);
  };


  const endCall = ()=>{
    setCallingUser(null);
  };





  // Video Call
  const startVideoCall = (user)=>{
    setVideoCallingUser(user);
  };


  const endVideoCall = ()=>{
    setVideoCallingUser(null);
  };







  if(!currentUser){

    return (

      <div className="h-screen flex items-center justify-center bg-gray-100">

        <button
          onClick={login}
          className="px-8 py-4 bg-blue-600 text-white rounded-xl text-xl hover:bg-blue-700"
        >
          Sign in with Google
        </button>

      </div>

    );

  }







  return (

    <>


      <div className="flex h-screen bg-gray-100">


        <Sidebar

          users={users}

          currentUser={currentUser}

          selectedUser={selectedUser}

          setSelectedUser={setSelectedUser}

        />




        <div className="flex flex-col flex-1">



          <div className="h-16 bg-white border-b flex items-center justify-between px-6">


            <div className="flex items-center gap-3">


              <img

                src={currentUser.photoURL}

                alt=""

                className="w-10 h-10 rounded-full"

              />


              <div>

                <h2 className="font-bold">
                  {currentUser.displayName}
                </h2>


                <p className="text-xs text-gray-500">
                  {currentUser.email}
                </p>


              </div>


            </div>




            <button

              onClick={logout}

              className="px-5 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"

            >

              Logout

            </button>



          </div>





          <ChatWindow

            selectedUser={selectedUser}

            currentUser={currentUser}

            messages={messages}

            sendMessage={sendMessage}

            deleteMessage={deleteMessage}

            startCall={startCall}

            startVideoCall={startVideoCall}

          />



        </div>



      </div>





      {callingUser && (

        <Call

          selectedUser={callingUser}

          endCall={endCall}

        />

      )}





      {videoCallingUser && (

        <VideoCall

          selectedUser={videoCallingUser}

          endVideoCall={endVideoCall}

        />

      )}



    </>

  );

}