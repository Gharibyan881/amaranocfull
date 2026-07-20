import { useEffect, useState } from "react";
import {
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import {
  collection,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore";

import { auth, provider, db } from "../firebase";
export default function Sidebar({
  selectedUser,
  setSelectedUser,
}) {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setCurrentUser(null);
        return;
      }

      setCurrentUser(user);

      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
        },
        { merge: true }
      );

      loadUsers(user.uid);
    });

    return () => unsub();
  }, []);

  const loadUsers = async (uid) => {
    const snap = await getDocs(collection(db, "users"));

    const arr = [];

    snap.forEach((d) => {
      const data = d.data();

      if (data.uid !== uid) {
        arr.push(data);
      }
    });

    setUsers(arr);
  };

  const login = async () => {
    await signInWithPopup(auth, provider);
  };

  if (!currentUser) {
    return (
      <div className="h-full flex items-center justify-center p-5">
        <button
          onClick={login}
          className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
        >
          Sign in with Google
        </button>
      </div>
    );
  }

  return (
    <div className="w-72 h-full border-r bg-white flex flex-col">

      {/* My profile */}
      <div className="p-4 border-b flex items-center gap-3">

        <img
          src={currentUser.photoURL}
          alt=""
          className="w-12 h-12 rounded-full"
        />

        <div className="flex-1">

          <h2 className="font-bold">
            {currentUser.displayName}
          </h2>

          <p className="text-xs text-green-500">
            🟢 Online
          </p>

        </div>

        <button
          onClick={() => signOut(auth)}
          className="text-red-500 font-semibold"
        >
          Logout
        </button>

      </div>

      {/* Users */}
      <div className="flex-1 overflow-y-auto">

        {users.length === 0 && (
          <div className="text-center text-gray-500 mt-10">
            Օգտատերեր չկան
          </div>
        )}

        {users.map((user) => (

          <button
            key={user.uid}
            onClick={() => setSelectedUser(user)}
            className={`w-full flex items-center gap-3 p-3 hover:bg-gray-100 transition ${
              selectedUser?.uid === user.uid
                ? "bg-blue-100"
                : ""
            }`}
          >

            <img
              src={user.photoURL}
              alt=""
              className="w-12 h-12 rounded-full"
            />

            <div className="text-left">

              <h2 className="font-semibold">
                {user.displayName}
              </h2>

              <p className="text-xs text-green-500">
                🟢 Online
              </p>

            </div>

          </button>

        ))}

      </div>

    </div>
  );
}