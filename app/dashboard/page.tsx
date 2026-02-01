"use client";

import { useState, useEffect } from 'react';

interface WeatherData {
    name: string;
    main: { temp: number };
    weather: { description: string; icon: string }[];
}

export default function DashboardPage() {
    const [weatherResults, setWeatherResults] = useState<WeatherData[]>([]);
    const [newCity, setNewCity] = useState("");
    const [loading, setLoading] = useState(false);

    // 1. Función para llamar a NUESTRO backend (Next.js API Route)
    const fetchWeather = async (cityName: string) => {
        // IMPORTANTE: Al ser un Client Component, aquí la URL relativa SI funciona
        // porque el navegador sabe que es su propio dominio.
        const url = `/api/weather?city=${encodeURIComponent(cityName)}`;

        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error("Ciudad no encontrada");
            return await res.json();
        } catch (err) {
            console.error("Error en la API interna:", err);
            return null;
        }
    };

    // 2. Cargar ciudades por defecto (Donostia y Madrid por tus gatos Jonesy y Remache)
    useEffect(() => {
        const loadInitial = async () => {
            setLoading(true);
            const iniciales = ["Donostia", "Madrid"];
            const data = await Promise.all(iniciales.map(c => fetchWeather(c)));
            setWeatherResults(data.filter(r => r !== null));
            setLoading(false);
        };
        loadInitial();
    }, []);

    // 3. Función para añadir ciudad desde el input
    const addCity = async (e: React.FormEvent) => {
        e.preventDefault(); // Evita que la página se recargue
        if (!newCity.trim()) return;

        const data = await fetchWeather(newCity);
        if (data) {
            // Evitamos duplicados
            if (weatherResults.some(c => c.name.toLowerCase() === data.name.toLowerCase())) {
                alert("Esta ciudad ya está en tu dashboard");
            } else {
                setWeatherResults(prev => [...prev, data]);
            }
            setNewCity("");
        } else {
            alert("No se pudo encontrar la ciudad. Revisa el nombre.");
        }
    };

    // 4. Función para quitar ciudad
    const removeCity = (name: string) => {
        setWeatherResults(prev => prev.filter(c => c.name !== name));
    };

    return (
        <main className="p-10 max-w-6xl mx-auto">
            <header className="mb-10">
                <h1 className="text-3xl font-bold">Dashboard Meteorológico</h1>
                <p className="text-gray-500">Consulta el tiempo en tus ciudades favoritas</p>
            </header>

            {/* FORMULARIO DE BÚSQUEDA (Asegúrate de que este bloque aparezca) */}
            <form onSubmit={addCity} className="flex gap-2 mb-10">
                <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="Añadir ciudad (ej: Amsterdam, Eindhoven...)"
                    className="border p-3 rounded-xl flex-1 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-medium"
                >
                    Añadir
                </button>
            </form>

            {loading && <p className="text-center py-10 text-gray-400 italic">Cargando datos del cielo...</p>}

            {/* GRID DE CIUDADES */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {weatherResults.map((city) => (
                    <div key={city.name} className="p-6 border rounded-2xl bg-white shadow-sm hover:shadow-md transition relative group">
                        <button
                            onClick={() => removeCity(city.name)}
                            className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition"
                            title="Eliminar ciudad"
                        >
                            ✕
                        </button>

                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-800">{city.name}</h2>
                            <img
                                src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
                                alt={city.weather[0].description}
                                className="w-16 h-16"
                            />
                        </div>

                        <div className="flex items-baseline gap-2">
                            <span className="text-5xl font-black text-gray-900">{Math.round(city.main.temp)}°C</span>
                            <span className="text-gray-500 capitalize">{city.weather[0].description}</span>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}