import React, { useState } from "react";
import { useForm, Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Create({ auth, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        title: "",
        author: "",
        publisher: "",
        year_publish: "",
        stock: "",
        img: null,
        categories: [], // ✅ pastikan ini array
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleSubmit = (e) => {
    e.preventDefault();

    post(route("books.store"), {
        forceFormData: true, // wajib jika ada file upload
        onError: (errs) => console.log("Validation errors:", errs),
        onSuccess: () => {
            router.visit(route("books.index")); // sekarang aman
        },
    });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData("img", file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) {
            setData("img", file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const toggleCategory = (id) => {
        if (!Array.isArray(data.categories)) {
            setData("categories", []);
        }

        if (data.categories.includes(id)) {
            setData(
                "categories",
                data.categories.filter((catId) => catId !== id)
            );
        } else {
            setData("categories", [...data.categories, id]);
        }
    };

    const selectedCategories =
        Array.isArray(data.categories) && data.categories.length > 0
            ? categories
                  .filter((c) => data.categories.includes(c.id))
                  .map((c) => c.name)
                  .join(", ")
            : "Pilih kategori";

    return (
        <AuthenticatedLayout user={auth.user}>
            <div className="max-w-4xl p-8 mx-auto mt-10 bg-white shadow rounded-xl">
                <h2 className="mb-6 text-2xl font-bold">Tambah Buku Baru</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Judul */}
                    <div>
                        <label className="block mb-1 font-medium">Judul Buku</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={data.title}
                            onChange={(e) => setData("title", e.target.value)}
                            required
                        />
                        {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
                    </div>

                    {/* Penulis */}
                    <div>
                        <label className="block mb-1 font-medium">Penulis</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={data.author}
                            onChange={(e) => setData("author", e.target.value)}
                            required
                        />
                        {errors.author && <p className="text-sm text-red-500">{errors.author}</p>}
                    </div>

                    {/* Penerbit */}
                    <div>
                        <label className="block mb-1 font-medium">Penerbit</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={data.publisher}
                            onChange={(e) => setData("publisher", e.target.value)}
                            required
                        />
                        {errors.publisher && <p className="text-sm text-red-500">{errors.publisher}</p>}
                    </div>

                    {/* Tahun */}
                    <div>
                        <label className="block mb-1 font-medium">Tahun Terbit</label>
                        <input
                            type="number"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={data.year_publish}
                            onChange={(e) => setData("year_publish", e.target.value)}
                            required
                        />
                        {errors.year_publish && (
                            <p className="text-sm text-red-500">{errors.year_publish}</p>
                        )}
                    </div>

                    {/* Stok */}
                    <div>
                        <label className="block mb-1 font-medium">Stok</label>
                        <input
                            type="number"
                            className="w-full px-4 py-2 border rounded-lg"
                            value={data.stock}
                            onChange={(e) => setData("stock", e.target.value)}
                            required
                        />
                        {errors.stock && <p className="text-sm text-red-500">{errors.stock}</p>}
                    </div>

                    {/* Gambar */}
                    <div>
                        <label className="block mb-1 font-medium">Gambar Buku</label>
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
                                isDragging ? "border-gray-400 bg-gray-50" : "border-gray-300"
                            }`}
                        >
                            {imagePreview ? (
                                <div className="space-y-3">
                                    <img
                                        src={imagePreview}
                                        alt="Preview"
                                        className="object-cover w-32 h-32 mx-auto rounded-lg"
                                    />
                                    <label className="font-medium text-blue-600 cursor-pointer">
                                        Ganti Gambar
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                        />
                                    </label>
                                </div>
                            ) : (
                                <label className="block cursor-pointer">
                                    <p className="mb-2 text-gray-500">
                                        {isDragging
                                            ? "Lepaskan gambar di sini"
                                            : "Klik atau seret gambar ke sini"}
                                    </p>
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                </label>
                            )}
                        </div>
                        {errors.img && <p className="text-sm text-red-500">{errors.img}</p>}
                    </div>

                    {/* Kategori */}
                    <div className="relative">
                        <label className="block mb-1 font-medium">Kategori</label>
                        <button
                            type="button"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="flex items-center justify-between w-full px-4 py-2 text-left border rounded-lg"
                        >
                            <span>{selectedCategories}</span>
                            <svg
                                className={`w-5 h-5 transition-transform ${
                                    dropdownOpen ? "rotate-180" : ""
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>

                        {dropdownOpen && (
                            <div className="absolute z-10 w-full mt-1 overflow-y-auto bg-white border rounded-lg shadow-lg max-h-48">
                                {categories.map((cat) => (
                                    <div
                                        key={cat.id}
                                        onClick={() => toggleCategory(cat.id)}
                                        className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                                            data.categories.includes(cat.id)
                                                ? "bg-gray-200 font-medium"
                                                : ""
                                        }`}
                                    >
                                        {cat.name}
                                    </div>
                                ))}
                            </div>
                        )}
                        {errors.categories && (
                            <p className="text-sm text-red-500">{errors.categories}</p>
                        )}
                    </div>

                    <div className="flex justify-end space-x-3">
                        <Link
                            href={route("books.index")}
                            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                        >
                            Batal
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                        >
                            Simpan
                        </button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
