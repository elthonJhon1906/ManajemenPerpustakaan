import React from "react";
import { Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Show({ auth, payload }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-gray-800">User Details</h2>}
        >
            {/* Tambah margin top agar tidak terlalu menempel ke header */}
            <div className="max-w-2xl p-6 mx-auto mt-10 space-y-4 bg-white rounded-lg shadow-sm">
                {Object.entries(payload).map(([key, value]) => (
                    <div key={key}>
                        <p className="text-sm text-gray-500 capitalize">
                            {key.replace("_", " ")}
                        </p>
                        <p className="text-base text-gray-800">{value || "-"}</p>
                    </div>
                ))}

                <div className="flex justify-end mt-6">
                    <Link
                        href={route("users.index")}
                        className="px-4 py-2 text-sm text-gray-600 border rounded-lg hover:bg-gray-50"
                    >
                        Back
                    </Link>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
