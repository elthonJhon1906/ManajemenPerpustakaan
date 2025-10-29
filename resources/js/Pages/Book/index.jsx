import React, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

const Index = ({ auth, payload }) => {
    const [searchTerm, setSearchTerm] = useState("");

    // 🔍 Filter berdasarkan judul, penulis, penerbit, atau tahun
    const filteredBooks =
        payload?.data?.filter((book) =>
            (book.title ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (book.author ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (book.publisher ?? "").toLowerCase().includes(searchTerm.toLowerCase()) ||
            (book.year_publish ?? "").toString().includes(searchTerm)
        ) || [];

    const handleDelete = (id) => {
        if (confirm("Are you sure you want to delete this book?")) {
            router.delete(`/books/${id}`);
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Book Management
                </h2>
            }
        >
            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    {/* 🔍 Search & ➕ Add Button */}
                    <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1 max-w-md">
                            <input
                                type="text"
                                placeholder="Search title, author..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 pl-10 text-gray-700 shadow-sm focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-400"
                            />
                            <svg
                                className="absolute w-5 h-5 text-gray-400 left-3 top-3"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>

                        <Link
                            href={route("books.create")}
                            className="inline-flex items-center gap-2 rounded-lg bg-gray-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 4v16m8-8H4"
                                />
                            </svg>
                            Add Book
                        </Link>
                    </div>

                    {/* 📚 Table */}
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                                            Title
                                        </th>
                                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                                            Author
                                        </th>
                                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                                            Publisher
                                        </th>
                                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                                            Year
                                        </th>
                                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                                            Stock
                                        </th>
                                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                                            Categories
                                        </th>
                                        <th className="px-6 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredBooks.length > 0 ? (
                                        filteredBooks.map((book) => (
                                            <tr key={book.id} className="transition-colors hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {book.title}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {book.author}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {book.publisher}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {book.year_publish}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {book.stock}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-700">
                                                    {book.categories?.map((c) => c.name).join(", ")}
                                                </td>
                                                <td className="px-6 py-4 text-sm font-medium text-right whitespace-nowrap">
                                                    {/* 👁️ Show */}
                                                    <Link
                                                        href={route("books.show", book.id)}
                                                        className="mr-3 text-gray-600 hover:text-gray-900"
                                                        title="View Book"
                                                    >
                                                        <svg
                                                            className="inline w-5 h-5"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                                            />
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                                                            />
                                                        </svg>
                                                    </Link>

                                                    {/* ✏️ Edit */}
                                                    <Link
                                                        href={route("books.edit", book.id)}
                                                        className="mr-3 text-gray-600 hover:text-gray-900"
                                                        title="Edit Book"
                                                    >
                                                        <svg
                                                            className="inline w-5 h-5"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                                            />
                                                        </svg>
                                                    </Link>

                                                    {/* 🗑️ Delete */}
                                                    <button
                                                        onClick={() => handleDelete(book.id)}
                                                        className="text-red-600 hover:text-red-900"
                                                        title="Delete Book"
                                                    >
                                                        <svg
                                                            className="inline w-5 h-5"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                                            />
                                                        </svg>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="7"
                                                className="px-6 py-8 text-sm text-center text-gray-500"
                                            >
                                                No books found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
};

export default Index;
