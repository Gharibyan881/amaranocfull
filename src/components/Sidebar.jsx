import { useState } from "react";

const users = [
  {
    id: 1,
    name: "Samvel",
    message: "Բարև 👋",
    time: "10:45",
    avatar: "https://i.pravatar.cc/150?img=1",
    online: true,
  },
  {
    id: 2,
    name: "Anna",
    message: "Voice Message 🎤",
    time: "09:20",
    avatar: "https://i.pravatar.cc/150?img=5",
    online: false,
  },
  {
    id: 3,
    name: "David",
    message: "Ինչպե՞ս ես",
    time: "Yesterday",
    avatar: "https://i.pravatar.cc/150?img=8",
    online: true,
  },
];

export default function Sidebar() {
  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-80 h-screen border-r bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold">Chats</h2>

        <input
          type="text"
          placeholder="Search..."
          className="mt-3 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Users */}
      <div className="flex-1 overflow-y-auto">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100 transition"
          >
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-14 h-14 rounded-full object-cover"
              />

              {user.online && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
              )}
            </div>

            <div className="flex-1">
              <div className="flex justify-between">
                <h3 className="font-semibold">{user.name}</h3>
                <span className="text-xs text-gray-500">{user.time}</span>
              </div>

              <p className="text-sm text-gray-500 truncate">
                {user.message}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}