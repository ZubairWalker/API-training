import React from "react";

export default async function UserDetailsPage({ params }) {
  const { userId } = params; // this matches the [userId] folder name

  // fetch user data
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

  // handle fetch fail
  if (!res.ok) {
    return <div className="px-20 py-5 text-red-500">❌ Failed to load user</div>;
  }

  const ninja = await res.json();

  // guard against undefined fields
  if (!ninja || !ninja.id) {
    return <div className="px-20 py-5 text-red-500">User not found 😭</div>;
  }

  return (
    <div className="px-20 py-10">
      <h1 className="text-3xl font-bold mb-3">{ninja.name}</h1>
      <p className="text-whtie text-lg">📧 {ninja.email}</p>
      <p className="text-whtie text-lg">🌐 {ninja.website}</p>
      <p className="text-whtie text-lg">🏙️ {ninja.address?.city}</p>
    </div>
  );
}