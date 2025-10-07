import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Ninja List |  All Ninjas",
  description: "Learn more about the Ninja List project",
};

export default async function UsersPage() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <div className="px-20 py-5">
      <h1 className="text-2xl font-bold mb-6">All Ninjas</h1>
      {users.map((user) => (
        <div
          key={user.id}
          className="mb-4 p-4 border-l-4 border-transparent bg-white shadow-sm transition-all hover:border-orange-500 hover:shadow-md rounded"
        >
          <Link href={`/users/${user.id}`} className="cursor-pointer">
            <h2 className="text-lg font-semibold text-gray-800 hover:text-blue-600">
              {user.name}
            </h2>
            <p className="text-orange-600 font-bold">See more</p>
          </Link>
        </div>
      ))}
    </div>
  );
}
