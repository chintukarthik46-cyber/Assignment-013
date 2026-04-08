import { useEffect, useState } from "react";

type geo = {
  lat: string;
  lng: string;
};

type address = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
};

type company = {
  name: string;
  catchPhrase: string;
  bs: string;
};

type ApiResponse = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: address;
  geo: geo;
  phone: string;
  website: string;
  company: company;
};

export default function ApiIntegration() {
  const [users, setUsers] = useState<ApiResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>("");

  async function allUsers() {
    setLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");

      if (res.status === 200) {
        const data = await res.json();
        setUsers(data);
      } else {
        throw new Error("Not Found");
      }
    } catch (error) {
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    allUsers();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <p className="text-lg font-semibold text-blue-400 animate-pulse">
          Loading please wait...
        </p>
      </div>
    );

  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <p className="text-lg font-semibold text-red-400">
          Failed to fetch data...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <h3 className="text-4xl font-bold text-center text-white mb-10">
        Users Directory
      </h3>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-gray-800 text-white rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300"
          >
            {/* Header */}
            <div className="mb-4">
              <h4 className="text-xl font-bold">{user.name}</h4>
              <p className="text-gray-400">@{user.username}</p>
            </div>

            {/* Email */}
            <p className="text-sm text-gray-300 mb-2">
              📧 {user.email}
            </p>

            {/* Phone */}
            <p className="text-sm text-gray-300 mb-2">
              📞 {user.phone}
            </p>

            {/* Website */}
            <p className="text-sm text-blue-400 mb-3">
              🌐 {user.website}
            </p>

            {/* Address */}
            <div className="text-sm text-gray-400 mb-3">
              📍 {user.address.street}, {user.address.city}
            </div>

            {/* Company Section */}
            <div className="border-t border-gray-700 pt-3 mt-3">
              <p className="text-sm font-semibold text-blue-400">
                {user.company.name}
              </p>
              <p className="text-xs text-gray-400 italic">
                {user.company.catchPhrase}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}