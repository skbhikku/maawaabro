import { useEffect, useState } from "react";
import axios from 'axios';

export default function Dashboard() {
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filters, setFilters] = useState({
        name: "",
        email: "",
        city: "",
        company: ""
    });

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [filters, data]);

    async function fetchData() {
        try {
            setLoading(true);
            const response = await axios.get("https://jsonplaceholder.typicode.com/users");
            setData(response.data);
            setFilteredData(response.data);
            setError("");
        } catch (error) {
            setError("Failed to fetch data");
        } finally {
            setLoading(false);
        }
    }

    function applyFilters() {
        let result = [...data];

        if (filters.name) {
            result = result.filter(user => 
                user.name.toLowerCase().includes(filters.name.toLowerCase())
            );
        }

        if (filters.email) {
            result = result.filter(user => 
                user.email.toLowerCase().includes(filters.email.toLowerCase())
            );
        }

        if (filters.city) {
            result = result.filter(user => 
                user.address.city.toLowerCase().includes(filters.city.toLowerCase())
            );
        }

        if (filters.company) {
            result = result.filter(user => 
                user.company.name.toLowerCase().includes(filters.company.toLowerCase())
            );
        }

        setFilteredData(result);
    }

    function handleFilterChange(e) {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function clearFilters() {
        setFilters({
            name: "",
            email: "",
            city: "",
            company: ""
        });
    }

    function handleDeleteUser(id) {
        setData(prev => prev.filter(user => user.id !== id));
        setFilteredData(prev => prev.filter(user => user.id !== id));
    }

    function handleRefresh() {
        fetchData();
    }

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center h-screen">
                <p className="text-red-500 mb-4">{error}</p>
                <button 
                    onClick={fetchData}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="p-4 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6 p-4 bg-white rounded-lg shadow">
                <h1 className="text-2xl font-bold">User Dashboard</h1>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={handleRefresh}
                        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                    >
                        Refresh Data
                    </button>
                    <div className="text-gray-600">
                        Showing {filteredData.length} of {data.length} users
                    </div>
                </div>
            </div>

            <div className="mb-6 p-4 bg-white rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Filters</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div>
                        <input
                            type="text"
                            name="name"
                            value={filters.name}
                            onChange={handleFilterChange}
                            placeholder="Filter by name"
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    </div>
                    
                    <div>
                        <input
                            type="text"
                            name="email"
                            value={filters.email}
                            onChange={handleFilterChange}
                            placeholder="Filter by email"
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    </div>
                    
                    <div>
                        <input
                            type="text"
                            name="city"
                            value={filters.city}
                            onChange={handleFilterChange}
                            placeholder="Filter by city"
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    </div>
                    
                    <div>
                        <input
                            type="text"
                            name="company"
                            value={filters.company}
                            onChange={handleFilterChange}
                            placeholder="Filter by company"
                            className="w-full p-2 border border-gray-300 rounded"
                        />
                    </div>
                </div>
                
                <button 
                    onClick={clearFilters}
                    className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
                >
                    Clear All Filters
                </button>
            </div>

            {filteredData.length === 0 ? (
                <div className="mb-6 p-8 bg-white rounded-lg shadow text-center">
                    <p className="text-gray-600 mb-4">No users found</p>
                    <button 
                        onClick={clearFilters}
                        className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
                    >
                        Clear Filters
                    </button>
                </div>
            ) : (
                <div className="mb-6 bg-white rounded-lg shadow overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-green-500 text-white">
                                <tr>
                                    <th className="p-3 text-left">ID</th>
                                    <th className="p-3 text-left">Name</th>
                                    <th className="p-3 text-left">Username</th>
                                    <th className="p-3 text-left">Email</th>
                                    <th className="p-3 text-left">Phone</th>
                                    <th className="p-3 text-left">City</th>
                                    <th className="p-3 text-left">Company</th>
                                    <th className="p-3 text-left">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map(user => (
                                    <tr key={user.id} className="border-b hover:bg-gray-50">
                                        <td className="p-3">{user.id}</td>
                                        <td className="p-3">{user.name}</td>
                                        <td className="p-3">{user.username}</td>
                                        <td className="p-3">
                                            <a 
                                                href={`mailto:${user.email}`}
                                                className="text-blue-500 hover:underline"
                                            >
                                                {user.email}
                                            </a>
                                        </td>
                                        <td className="p-3">{user.phone}</td>
                                        <td className="p-3">{user.address.city}</td>
                                        <td className="p-3">{user.company.name}</td>
                                        <td className="p-3">
                                            <button 
                                                onClick={() => handleDeleteUser(user.id)}
                                                className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <div className="p-4 bg-white rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Summary</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 p-4 rounded text-center">
                        <h3 className="font-medium mb-2">Total Users</h3>
                        <p className="text-2xl font-bold text-green-500">{data.length}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded text-center">
                        <h3 className="font-medium mb-2">Filtered Users</h3>
                        <p className="text-2xl font-bold text-blue-500">{filteredData.length}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded text-center">
                        <h3 className="font-medium mb-2">Cities</h3>
                        <p className="text-2xl font-bold text-purple-500">
                            {[...new Set(data.map(user => user.address.city))].length}
                        </p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded text-center">
                        <h3 className="font-medium mb-2">Companies</h3>
                        <p className="text-2xl font-bold text-orange-500">
                            {[...new Set(data.map(user => user.company.name))].length}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}