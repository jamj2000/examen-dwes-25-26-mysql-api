import { Suspense } from "react";
import Link from "next/link";

import Fallback from "@/components/fallback";
import Libros from "@/components/db-libros";
import LibroNuevoDB from "@/components/db-libro-nuevo";



async function LibrosPage({ searchParams }) {
    let { query } = await searchParams
    query ??= ''

    console.log(query)

    return (
        <section className="min-h-screen max-w-[1024px] mx-auto px-10 py-10">
            <Link href="/" className="text-4xl p-2 bg-orange-300 rounded-full">🏠</Link>

            <h1 className='py-10 text-3xl text-blue-500 text-center border-b-4 border-b-blue-500'>
                (DB) Libros
            </h1>


            <LibroNuevoDB />


            <Suspense fallback={<Fallback>Obteniendo datos ... </Fallback>}>
                <Libros query={query} />
            </Suspense>
        </section>
    );
}

export default LibrosPage