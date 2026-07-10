export default function Sidebar({
  users = [],
  currentUser = null,
  selectedUser = null,
  setSelectedUser,
}) {
  return (
    <div className="w-80 h-screen bg-white border-r border-gray-200 flex flex-col">

      {/* Current User */}
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-2xl font-bold mb-5">
          Chats
        </h2>

        <div className="flex items-center gap-3">
          <img
            src={
              currentUser?.photoURL ||
              "https://ui-avatars.com/api/?name=User"
            }
            alt="avatar"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h3 className="font-semibold">
              {currentUser?.displayName || "User"}
            </h3>

            <p className="text-green-500 text-sm">
              🟢 Online
            </p>
          </div>
        </div>
      </div>

      {/* Users */}
      <div className="flex-1 overflow-y-auto">

        {users.filter(
          (u) => currentUser && u.uid !== currentUser.uid
        ).length === 0 ? (

          <div className="text-center text-gray-500 mt-10">
            Օգտատերեր չկան
          </div>

        ) : (

          users
            .filter(
              (u) => currentUser && u.uid !== currentUser.uid
            )
            .map((user) => (
              <div
                key={user.uid}
                onClick={() => setSelectedUser(user)}
                className={`flex items-center gap-4 p-4 cursor-pointer transition hover:bg-gray-100 ${
                  selectedUser?.uid === user.uid
                    ? "bg-blue-100"
                    : ""
                }`}
              >

                <img
                  src={
                    user.photoURL ||
                    "https://ui-avatars.com/api/?name=User"
                  }
                  alt={user.displayName}
                  className="w-14 h-14 rounded-full object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-semibold">
                    {user.displayName || "User"}
                  </h3>

                  <p className="text-green-500 text-sm">
                    🟢 Online
                  </p>
                </div>

              </div>
            ))

        )}

      </div>

    </div>
  );
}