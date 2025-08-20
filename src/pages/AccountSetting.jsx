import React from "react";

export default function AccountSettings() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <h2 className="text-lg font-semibold border-b pb-2 mb-4">
        Account Settings
      </h2>

      <div className="flex items-start space-x-4 bg-white p-4 rounded-md shadow-sm border">
        <div className="relative">
          <img
            src="https://via.placeholder.com/80"
            alt="profile"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="absolute bottom-0 right-0 bg-purple-600 text-white p-1 rounded-full text-xs">
            📷
          </div>
        </div>

        <div className="flex-1">
          <h3 className="font-semibold">Marry Doe</h3>
          <p className="text-sm text-gray-600">Marry@Gmail.Com</p>
          <p className="text-sm text-gray-600 mt-2">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
}
