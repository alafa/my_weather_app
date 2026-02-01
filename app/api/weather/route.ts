import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    // 1. Extraemos la ciudad de la URL (ej: /api/weather?city=Donostia)
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');

    // 2. Leemos la clave de forma SEGURA del servidor
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!city) {
        return NextResponse.json({ error: 'Ciudad no proporcionada' }, { status: 400 });
    }

    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`
        );

        if (!res.ok) {
            return NextResponse.json({ error: 'Error en la API externa' }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data); // Enviamos los datos al front
    } catch (error) {
        return NextResponse.json({ error: 'Error de servidor' }, { status: 500 });
    }
}