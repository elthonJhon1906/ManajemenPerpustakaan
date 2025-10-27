import React from "react";
import { useForm, Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        username: "",
        name: "",
        email: "",
        citizen_id: "",
        phone_number: "",
        password: "",
        role: "MEMBER",
    });

    const handleChange = (e) => {
        setData(e.target.name, e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("users.store"));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-gray-800">Add User</h2>}
        >
            <div className="py-12">
                <div className="max-w-3xl p-8 mx-auto bg-white shadow-sm sm:rounded-lg">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {[
                            "username",
                            "name",
                            "email",
                            "citizen_id",
                            "phone_number",
                            "password",
                        ].map((field) => (
                            <div key={field}>
                                <label className="block mb-1 text-sm font-medium text-gray-700 capitalize">
                                    {field.replace("_", " ")}
                                </label>
                                <input
                                    type={field === "password" ? "password" : "text"}
                                    name={field}
                                    value={data[field]}
                                    onChange={handleChange}
                                    required
                                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                        errors[field]
                                            ? "border-red-500 focus:ring-red-400"
                                            : "border-gray-300"
                                    }`}
                                />
                                {errors[field] && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors[field]}
                                    </p>
                                )}
                            </div>
                        ))}

                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Role
                            </label>
                            <select
                                name="role"
                                value={data.role}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-400"
                            >
                                <option value="ADMIN">ADMIN</option>
                                <option value="MEMBER">MEMBER</option>
                            </select>
                        </div>

                        {errors.error && (
                            <p className="p-2 text-sm text-red-700 bg-red-100 rounded-md">
                                {errors.error}
                            </p>
                        )}

                        <div className="flex justify-end gap-3 pt-4">
                            <Link
                                href={route("users.index")}
                                className="px-4 py-2 text-sm bg-gray-100 rounded-lg hover:bg-gray-200"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className={`px-4 py-2 text-sm text-white rounded-lg ${
                                    processing
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-gray-700 hover:bg-gray-800"
                                }`}
                            >
                                {processing ? "Saving..." : "Create"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
