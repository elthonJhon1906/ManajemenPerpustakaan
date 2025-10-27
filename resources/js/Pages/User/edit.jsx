import React from "react";
import { useForm, Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Edit({ auth, user }) {
    const { data, setData, patch, processing, errors } = useForm({
        username: user.username || "",
        name: user.name || "",
        email: user.email || "",
        citizen_id: user.citizen_id || "",
        phone_number: user.phone_number || "",
        password: "", // Kosongkan password
        role: user.role || "MEMBER",
    });

    const handleChange = (e) => setData(e.target.name, e.target.value);

    const handleSubmit = (e) => {
        e.preventDefault();
        patch(route("users.update", user.id), {
            preserveScroll: true,
            onSuccess: () => {
                // Optional: reset password field setelah sukses
                setData('password', '');
            }
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="text-xl font-semibold text-gray-800">Edit User</h2>}
        >
            <div className="py-12">
                <div className="max-w-3xl p-8 mx-auto bg-white shadow-sm sm:rounded-lg">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Username */}
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Username
                            </label>
                            <input
                                type="text"
                                name="username"
                                value={data.username}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                    errors.username ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                }`}
                            />
                            {errors.username && (
                                <p className="mt-1 text-sm text-red-600">{errors.username}</p>
                            )}
                        </div>

                        {/* Name */}
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={data.name}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                    errors.name ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                }`}
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                    errors.email ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                }`}
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                            )}
                        </div>

                        {/* Citizen ID */}
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Citizen ID
                            </label>
                            <input
                                type="text"
                                name="citizen_id"
                                value={data.citizen_id}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                    errors.citizen_id ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                }`}
                            />
                            {errors.citizen_id && (
                                <p className="mt-1 text-sm text-red-600">{errors.citizen_id}</p>
                            )}
                        </div>

                        {/* Phone Number */}
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Phone Number
                            </label>
                            <input
                                type="text"
                                name="phone_number"
                                value={data.phone_number}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                    errors.phone_number ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                }`}
                            />
                            {errors.phone_number && (
                                <p className="mt-1 text-sm text-red-600">{errors.phone_number}</p>
                            )}
                        </div>

                        {/* Password (Optional) */}
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">
                                Password
                            </label>
                            <input
                                type="password"
                                name="password"
                                value={data.password}
                                onChange={handleChange}
                                placeholder="Kosongkan field ini jika tidak ingin mengganti password"
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                    errors.password ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                }`}
                            />
                            <p className="mt-1 text-xs text-gray-500">
                                Kosongkan field ini jika tidak ingin mengganti password
                            </p>
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                            )}
                        </div>

                        {/* Role */}
                        <div>
                            <label className="block mb-1 text-sm font-medium text-gray-700">Role</label>
                            <select
                                name="role"
                                value={data.role}
                                onChange={handleChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-gray-400 ${
                                    errors.role ? "border-red-500 focus:ring-red-400" : "border-gray-300"
                                }`}
                            >
                                <option value="ADMIN">ADMIN</option>
                                <option value="MEMBER">MEMBER</option>
                            </select>
                            {errors.role && (
                                <p className="mt-1 text-sm text-red-600">{errors.role}</p>
                            )}
                        </div>

                        {/* Buttons */}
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
                                    processing ? "bg-gray-400 cursor-not-allowed" : "bg-gray-700 hover:bg-gray-800"
                                }`}
                            >
                                {processing ? "Updating..." : "Update User"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
